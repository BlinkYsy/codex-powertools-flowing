import { parseArgs } from 'node:util';
import { runDaemon } from './daemon.mjs';

// This fork is updated manually from GitHub Releases, never from the upstream updater.
export async function start({ health }) {
  const { values } = parseArgs({ options: {
    app: { type: 'string' }, home: { type: 'string' }, port: { type: 'string' }
  } });
  await runDaemon({ ...values, health });
}
