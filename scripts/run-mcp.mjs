#!/usr/bin/env node
// Launcher for key-based local (stdio) servers: Kie and Nano Banana.
// Claude Code starts this; it reads the kit's .env and starts the real server with the
// key in that server's environment only. Never prints the key.
//   node scripts/run-mcp.mjs <tool>
import fs from 'node:fs';
import { spawn } from 'node:child_process';
import { TOOLS, loadEnv, missingKeys, serverProgram } from './lib.mjs';

const name = process.argv[2];
const t = TOOLS[name];
if (!t || t.kind !== 'stdio-key') {
  console.error(`run-mcp: unknown local server "${name}"`);
  process.exit(2);
}
const env = loadEnv();
const missing = missingKeys(name, env);
if (missing.length) {
  console.error(`run-mcp: ${missing.join(', ')} empty in the kit's .env`);
  process.exit(1);
}
const prog = serverProgram(name);
if (!fs.existsSync(prog.needs)) {
  console.error(`run-mcp: ${name} is not installed yet. Run: node scripts/${t.installer}`);
  process.exit(1);
}
const childEnv = { ...process.env };
for (const [k, from] of Object.entries(t.run.env || {})) {
  if (env[from]) childEnv[k] = env[from];
}
const child = spawn(prog.command, prog.args, { stdio: 'inherit', env: childEnv });
child.on('error', (e) => { console.error(`run-mcp: could not start ${name} (${e.code || e.message})`); process.exit(1); });
for (const sig of ['SIGINT', 'SIGTERM']) process.on(sig, () => child.kill(sig));
child.on('exit', (code, signal) => process.exit(signal ? 1 : code ?? 0));
