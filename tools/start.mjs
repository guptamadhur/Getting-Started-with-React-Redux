import { execFileSync, fork } from 'node:child_process';
import { createServer } from 'vite';

// Run the two servers directly so no nested npm process inherits npm's config.
execFileSync(process.execPath, ['tools/createMockDb.js'], { stdio: 'inherit' });
const server = await createServer();
await server.listen();
server.printUrls();
const api = fork('tools/apiServer.js');
const stop = () => api.kill();
process.once('SIGTERM', stop);
process.once('SIGINT', stop);
api.once('exit', async code => {
  await server.close();
  process.exitCode = code ?? 0;
});
