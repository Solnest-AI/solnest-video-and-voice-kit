#!/usr/bin/env node
// Installs Google's Nano Banana MCP server (gemini-cli-extensions/nanobanana, pinned to a
// release tag and commit) into this kit's vendor/ folder. Needs git and npm.
// Safe to run again: it skips work that is already done.
import fs from 'node:fs';
import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { KIT, IS_WIN, serverProgram } from './lib.mjs';

const REPO = 'https://github.com/gemini-cli-extensions/nanobanana.git';
const TAG = 'v1.0.12';
// The commit the v1.0.12 tag points to (the tag itself is an annotated tag object, 6202018a).
const COMMIT = '5badc5aafea8751fe059a054b629cf2d989bceb1';
const DEST = path.join(KIT, 'vendor', 'nanobanana');
const ENTRY = serverProgram('nanobanana').needs;

function sh(cmd, args, cwd) {
  const r = spawnSync(cmd, args, { cwd, stdio: 'inherit', shell: IS_WIN });
  if (r.status !== 0) { console.error(`FAILED: ${cmd} ${args.join(' ')}`); process.exit(1); }
}
for (const tool of ['git', 'npm']) {
  const r = spawnSync(tool, ['--version'], { encoding: 'utf8', shell: IS_WIN });
  if (r.status !== 0) { console.error(`MISSING_TOOL: ${tool}`); process.exit(2); }
}
if (!fs.existsSync(path.join(DEST, '.git'))) {
  fs.mkdirSync(path.dirname(DEST), { recursive: true });
  sh('git', ['clone', '--depth', '1', '--branch', TAG, REPO, DEST]);
}
const head = spawnSync('git', ['rev-parse', 'HEAD'], { cwd: DEST, encoding: 'utf8', shell: IS_WIN }).stdout.trim();
if (head !== COMMIT) {
  console.error(`COMMIT_MISMATCH: expected ${COMMIT}, got ${head}. Not installing. Delete vendor/nanobanana and run again.`);
  process.exit(3);
}
// npm install in mcp-server runs its "prepare" script, which compiles dist/index.js.
sh('npm', ['install', '--no-audit', '--no-fund'], path.join(DEST, 'mcp-server'));
if (!fs.existsSync(ENTRY)) sh('npm', ['run', 'build'], path.join(DEST, 'mcp-server'));
console.log(fs.existsSync(ENTRY) ? 'INSTALLED nanobanana' : 'FAILED nanobanana build');
process.exit(fs.existsSync(ENTRY) ? 0 : 1);
