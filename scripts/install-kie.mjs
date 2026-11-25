#!/usr/bin/env node
// Builds the Python environment for the bundled Kie.ai server (servers/kie) with uv.
// Needs uv (https://docs.astral.sh/uv). Safe to run again. Prints no keys (it reads none).
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { KIT, IS_WIN, venvPython } from './lib.mjs';

const DIR = path.join(KIT, 'servers', 'kie');
const uv = spawnSync('uv', ['--version'], { encoding: 'utf8', shell: IS_WIN });
if (uv.status !== 0) { console.error('MISSING_TOOL: uv. Install it (see connectors/kie.md), restart Claude Code, run this again.'); process.exit(2); }
const run = (args) => {
  const r = spawnSync('uv', args, { cwd: DIR, stdio: 'inherit', shell: IS_WIN });
  if (r.status !== 0) { console.error(`FAILED: uv ${args.join(' ')}`); process.exit(1); }
};
if (!fs.existsSync(path.join(DIR, '.venv'))) run(['venv', '--quiet', '--python', '3.13', '.venv']);
run(['pip', 'install', '--quiet', '--compile-bytecode', '-r', 'requirements.txt', '--python', '.venv']);
const py = venvPython('servers/kie');
console.log(fs.existsSync(py) ? 'INSTALLED kie' : 'FAILED kie (no python in servers/kie/.venv)');
process.exit(fs.existsSync(py) ? 0 : 1);
