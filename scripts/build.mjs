/** The type check runs beside the builds. The two Vite builds stay in sequence: Vite locks a project to one build at a time. */
import { spawn } from 'node:child_process';
const run = (label, args) => new Promise((resolve, reject) => {
  let out = '';
  const child = spawn(process.execPath, args, { env: process.env });
  child.stdout.on('data', (d) => (out += d)); child.stderr.on('data', (d) => (out += d));
  child.on('close', (code) => (code ? reject(new Error(`${label} failed\n${out}`)) : resolve(console.log(`${label} done`))));
});
try {
  await Promise.all([
    run('Type check', ['node_modules/typescript/bin/tsc', '--noEmit']),
    run('Browser build', ['node_modules/vite/bin/vite.js', 'build'])
      .then(() => run('Server build', ['node_modules/vite/bin/vite.js', 'build', '--ssr', 'src/entry-server.tsx', '--outDir', '.ssr'])),
  ]);
  await run('Prerender', ['scripts/prerender.mjs']);
} catch (e) { console.error(e.message); process.exitCode = 1; }
