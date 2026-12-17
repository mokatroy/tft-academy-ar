// Bundles scripts/smoke.tsx with esbuild and runs it in Node.
// Usage: npm run smoke
import { build } from 'esbuild';
import { mkdir } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';
import path from 'node:path';

const outfile = path.join(process.cwd(), 'scripts', '.cache', 'smoke.mjs');
await mkdir(path.dirname(outfile), { recursive: true });

await build({
  entryPoints: ['scripts/smoke.tsx'],
  bundle: true,
  platform: 'node',
  format: 'esm',
  target: 'node20',
  jsx: 'automatic',
  outfile,
  logLevel: 'warning',
  loader: { '.css': 'empty' },
  external: ['react', 'react-dom', 'react-dom/server', 'react-router-dom', 'lucide-react'],
});

await import(pathToFileURL(outfile).href);
