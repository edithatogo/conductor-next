const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const { test } = require('node:test');

test('declared launcher forwards literal arguments, terminal streams and failure status', () => {
    const manifest = require('../package.json');
    const source = fs.readFileSync(path.join(__dirname, '..', manifest.bin.conductor), 'utf8');
    const args = ['new-track', '--', 'quoted "track"; $(literal)'];
    for (const [result, expected] of [
        [{ status: 0 }, 0],
        [{ status: 7 }, 7],
        [{ signal: 'SIGTERM' }, 143],
        [{ error: Object.assign(new Error('not found'), { code: 'ENOENT' }) }, 127],
    ]) {
        const calls = [];
        const messages = [];
        const process = { argv: ['node', 'conductor', ...args], exitCode: undefined };
        vm.runInNewContext(source, {
            process,
            console: { error: message => messages.push(message) },
            require(name) {
                if (name === 'node:os') return { constants: { signals: { SIGTERM: 15 } } };
                if (name !== 'node:child_process') throw new Error(name);
                return { spawnSync(command, forwarded, options) {
                    calls.push({ command, args: Array.from(forwarded), stdio: options.stdio, shell: options.shell });
                    return result;
                } };
            },
        });
        assert.deepEqual(calls, [{ command: 'conductor-gemini', args, stdio: 'inherit', shell: undefined }]);
        assert.equal(process.exitCode, expected);
        if (result.error) assert.match(messages.join('\n'), /Install.*PATH/);
    }
});
