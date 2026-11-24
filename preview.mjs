import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('./', import.meta.url));
const apps = [[3189, 'site'], ...['strop', 'ace-barbers', 'scissor', 'silenus', 'atelier-barbers']
  .map((slug, i) => [3195 + i, `templates/${slug}/de`])];
const arg = process.argv[2];
if (![undefined, 'install', 'build'].includes(arg) || Number(process.versions.node.split('.')[0]) < 24) {
  console.error('Node.js 24+ required. Usage: node preview.mjs [install|build]');
  process.exit(1);
}
const active = new Set();
let stopping = false;
function stop(code) {
  if (stopping) return;
  stopping = true;
  process.exitCode = code;
  for (const child of active) child.kill();
}
process.on('SIGINT', () => stop(0));
process.on('SIGTERM', () => stop(0));
function run(dir, command, args) {
  return new Promise((resolve, reject) => {
    console.log(`[${dir}] ${args.join(' ')}`);
    const child = spawn(command, args, {
      cwd: join(root, dir), stdio: 'inherit', env: { ...process.env, NEXT_TELEMETRY_DISABLED: '1' },
      shell: arg === 'install' && process.platform === 'win32',
    });
    active.add(child);
    child.once('error', error => { active.delete(child); reject(error); });
    child.once('exit', code => { active.delete(child); resolve(code ?? 1); });
  });
}
const cli = 'node_modules/next/dist/bin/next';
try {
  if (arg) {
    for (const [, dir] of apps) {
      if (stopping) break;
      const code = arg === 'install'
        ? await run(dir, process.platform === 'win32' ? 'npm.cmd' : 'npm', ['ci', '--ignore-scripts'])
        : await run(dir, process.execPath, [cli, 'build', '--webpack']);
      if (code && !stopping) throw new Error(`${dir}: ${arg} failed (${code})`);
    }
  } else {
    for (const [, dir] of apps) {
      if (!existsSync(join(root, dir, '.next/BUILD_ID'))) throw new Error(`${dir}: run node preview.mjs build first`);
    }
    console.log('MySalonify: http://localhost:3189/ (Ctrl+C to stop)');
    await Promise.all(apps.map(async ([port, dir]) => {
      const code = await run(dir, process.execPath, [cli, 'start', '--hostname', '127.0.0.1', '--port', String(port)]);
      if (!stopping) { console.error(`${dir}: preview stopped (${code})`); stop(code || 1); }
    }));
  }
} catch (error) {
  console.error(error.message);
  stop(1);
}
