import {spawn} from 'node:child_process';
import path from 'node:path';

const rawArgs = process.argv.slice(2);
const mode = rawArgs[0] === 'start' ? 'start' : 'dev';

let port = process.env.PORT || '3000';
let hostname = '0.0.0.0';

for (let i = 1; i < rawArgs.length; i++) {
  const arg = rawArgs[i];
  if (arg === '-p' || arg === '--port') {
    if (rawArgs[i + 1]) port = rawArgs[++i];
  } else if (arg.startsWith('--port=')) {
    port = arg.slice('--port='.length);
  } else if (arg === '-H' || arg === '--hostname' || arg === '--host') {
    if (rawArgs[i + 1]) hostname = rawArgs[++i];
  } else if (arg.startsWith('--hostname=')) {
    hostname = arg.slice('--hostname='.length);
  } else if (arg.startsWith('--host=')) {
    hostname = arg.slice('--host='.length);
  }
  // Ignore any extra flags injected by external process runners
}

const nextBin = path.resolve(process.cwd(), 'node_modules', '.bin', 'next');
const child = spawn(nextBin, [mode, '-p', port, '-H', hostname], {
  stdio: 'inherit',
  env: {
    ...process.env,
    PORT: port,
    HOSTNAME: hostname,
  },
});

for (const signal of ['SIGINT', 'SIGTERM']) {
  process.on(signal, () => {
    if (!child.killed) {
      child.kill(signal);
    }
  });
}

child.on('exit', (code, signal) => {
  if (signal) {
    process.kill(process.pid, signal);
    return;
  }
  process.exit(code ?? 0);
});
