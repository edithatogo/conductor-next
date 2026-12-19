const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

function loadExtension({ inputs = [], missingCli = false, failure = null } = {}) {
    const commands = new Map();
    const calls = [];
    const messages = [];
    let chat;
    const vscode = {
        window: {
            createOutputChannel: () => ({ appendLine: text => messages.push(text), show() {} }),
            showInputBox: async () => inputs.shift(),
            showErrorMessage: text => messages.push(text),
        },
        workspace: { workspaceFolders: [{ uri: { fsPath: '/workspace/a project' } }] },
        commands: {
            registerCommand(id, fn) { commands.set(id, fn); return {}; },
            executeCommand(id) { return commands.get(id)(); },
        },
        chat: { createChatParticipant(id, fn) { chat = fn; return {}; } },
        Uri: { joinPath: (...parts) => parts.join('/') },
    };
    const childProcess = {
        exec(command, callback) { callback(null, missingCli ? '' : '/bin/conductor-gemini'); },
        execFile(command, args, options, callback) {
            calls.push({ command, args: Array.from(args), options });
            callback(failure, failure ? '' : 'CLI result', failure ? 'CLI failed' : '');
        },
    };
    const module = { exports: {} };
    const source = fs.readFileSync(path.join(__dirname, '../out/extension.js'), 'utf8');
    vm.runInNewContext(source, {
        module, exports: module.exports, process,
        require(name) {
            if (name === 'vscode') return vscode;
            if (name === 'child_process') return childProcess;
            if (name === './skills') return require('../out/skills');
            throw new Error(`Unexpected import: ${name}`);
        },
    });
    module.exports.activate({ subscriptions: [], extensionPath: path.join(__dirname, '..'), extensionUri: '/extension' });
    return { commands, calls, messages, chat: (...args) => chat(...args) };
}

test('every advertised command is registered and executable through the CLI', async () => {
    const manifest = require('../package.json');
    const cases = {
        'conductor.conductor': [[], ['status']],
        'conductor.status': [[], ['status']],
        'conductor.setup': [['a goal; $(literal)'], ['setup', '--goal', 'a goal; $(literal)']],
        'conductor.newTrack': [['a quoted "track"'], ['new-track', '--', 'a quoted "track"']],
        'conductor.new_track': [['alias track'], ['new-track', '--', 'alias track']],
        'conductor.implement': [['selected track'], ['implement', '--', 'selected track']],
        'conductor.revert': [['track_id', 'a task; $(literal)'], ['revert', '--', 'track_id', 'a task; $(literal)']],
    };
    assert.deepEqual(manifest.contributes.commands.map(x => x.command).sort(), Object.keys(cases).sort());
    for (const [id, [inputs, expected]] of Object.entries(cases)) {
        const instance = loadExtension({ inputs: [...inputs] });
        assert.ok(instance.commands.has(id), id);
        await instance.commands.get(id)();
        assert.equal(instance.calls.length, 1, id);
        assert.equal(instance.calls[0].command, 'conductor-gemini');
        assert.deepEqual(instance.calls[0].args, expected, id);
        assert.equal(instance.calls[0].options.cwd, '/workspace/a project');
        assert.equal(instance.calls[0].options.shell, undefined);
    }
});

test('chat preserves the selected track and separates revert arguments without a shell', async () => {
    for (const [command, prompt, expected] of [
        ['implement', 'selected track', ['implement', '--', 'selected track']],
        ['revert', 'track_id a task with "quotes"; $(literal)', ['revert', '--', 'track_id', 'a task with "quotes"; $(literal)']],
    ]) {
        const instance = loadExtension();
        await instance.chat({ command, prompt }, {}, { progress() {}, markdown() {} }, {});
        assert.deepEqual(instance.calls[0].args, expected);
    }
});

test('GUI text beginning with an option is passed as a literal positional value', async () => {
    for (const [id, inputs, expected] of [
        ['conductor.newTrack', ['--help'], ['new-track', '--', '--help']],
        ['conductor.implement', ['--help'], ['implement', '--', '--help']],
        ['conductor.revert', ['--track', '--help'], ['revert', '--', '--track', '--help']],
    ]) {
        const instance = loadExtension({ inputs: [...inputs] });
        await instance.commands.get(id)();
        assert.deepEqual(instance.calls[0].args, expected);
    }
    for (const [command, prompt, expected] of [
        ['newtrack', '--help', ['new-track', '--', '--help']],
        ['implement', '--help', ['implement', '--', '--help']],
        ['revert', '--track --help', ['revert', '--', '--track', '--help']],
    ]) {
        const instance = loadExtension();
        await instance.chat({ command, prompt }, {}, { progress() {}, markdown() {} }, {});
        assert.deepEqual(instance.calls[0].args, expected);
    }
});

test('invalid revert and cancelled command-palette inputs do not execute', async () => {
    const invalid = loadExtension();
    const responses = [];
    await invalid.chat({ command: 'revert', prompt: 'only_track' }, {}, {
        progress() {}, markdown: value => responses.push(value),
    }, {});
    assert.equal(invalid.calls.length, 0);
    assert.match(responses.join('\n'), /track.*task/i);
    for (const id of ['conductor.setup', 'conductor.newTrack', 'conductor.implement', 'conductor.revert']) {
        const instance = loadExtension();
        await instance.commands.get(id)();
        assert.equal(instance.calls.length, 0, id);
    }
});

test('CLI failure reaches the GUI and missing CLI retains explicit skill fallback', async () => {
    const failed = loadExtension({ failure: new Error('failed') });
    await failed.commands.get('conductor.status')();
    assert.match(failed.messages.join('\n'), /CLI failed/);
    const fallback = loadExtension({ missingCli: true });
    await fallback.commands.get('conductor.status')();
    assert.equal(fallback.calls.length, 0);
    assert.match(fallback.messages.join('\n'), /skills mode/);
});
