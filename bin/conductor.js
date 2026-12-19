#!/usr/bin/env node

// Keep command behaviour in the existing Python adapter; never invoke a shell.
const { spawnSync } = require('node:child_process');
const { constants } = require('node:os');

const result = spawnSync('conductor-gemini', process.argv.slice(2), { stdio: 'inherit' });
if (result.error) {
    console.error(`Cannot run conductor-gemini: ${result.error.message}. Install the conductor-gemini Python package and ensure it is on PATH.`);
    process.exitCode = result.error.code === 'ENOENT' ? 127 : 1;
} else if (result.signal) {
    process.exitCode = 128 + (constants.signals[result.signal] || 1);
} else {
    process.exitCode = result.status === null ? 1 : result.status;
}
