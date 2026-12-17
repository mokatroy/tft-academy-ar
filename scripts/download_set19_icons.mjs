// Mirrors every Set 19 icon the site uses (champions, traits, items, augments)
// into public/set19/ so the site no longer depends on the TFT Academy CDN.
// Usage: node scripts/download_set19_icons.mjs
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const CDN = 'https://assets.tftacademy.com';
const root = process.cwd();
const PUBLIC = path.join(root, 'public', 'set19');

const readJson = async (file) => JSON.parse(await readFile(path.join(root, 'src', 'data', file), 'utf8'));

const [champions, traits, items, augments] = await Promise.all([
  readJson('set19.champions.json'),
  readJson('set19.traits.json'),
  readJson('set19.items.json'),
  readJson('augments.json'),
]);

const targets = [
  ...champions.map((entry) => ({ kind: 'champions', id: entry.id, url: `${CDN}/champions/champion_icons/${entry.id}.webp` })),
  ...traits.map((entry) => ({ kind: 'traits', id: entry.id, url: `${CDN}/traits/${entry.id}.webp` })),
  ...items
    .filter((entry) => entry.type === 'components' || entry.type === 'craftables')
    .map((entry) => ({ kind: 'items', id: entry.id, url: `${CDN}/items/${entry.id}.webp` })),
  ...augments.map((entry) => ({
    kind: 'augments',
    id: entry.id,
    url: entry.icon?.startsWith('http') ? entry.icon : `${CDN}/augments/${entry.id}.webp`,
  })),
];

const seen = new Set();
const missing = [];
let bytes = 0;

for (const target of targets) {
  const key = `${target.kind}/${target.id}`;
  if (seen.has(key)) continue;
  seen.add(key);
  const file = path.join(PUBLIC, target.kind, `${target.id}.webp`);
  try {
    const response = await fetch(target.url);
    if (!response.ok) {
      missing.push(`${key} (HTTP ${response.status})`);
      continue;
    }
    const buffer = Buffer.from(await response.arrayBuffer());
    bufDecode(buffer);
    await mkdir(path.dirname(file), { recursive: true });
    await writeFile(file, buffer);
    bytes += buffer.length;
  } catch (error) {
    missing.push(`${key} (${error.message})`);
  }
}

function bufDecode(buffer) {
  // RIFF....WEBP magic: refuse HTML error pages saved as .webp
  if (buffer.subarray(0, 4).toString('ascii') !== 'RIFF') throw new Error('not a webp');
}

console.log(`icons: ${seen.size - missing.length}/${seen.size} saved, ${(bytes / 1024 / 1024).toFixed(2)} MB`);
if (missing.length) {
  console.log(`missing (${missing.length}):`);
  for (const entry of missing) console.log('  -', entry);
}
