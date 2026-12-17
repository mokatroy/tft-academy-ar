// Regenerates public/sitemap.xml from the comp data so the sitemap never drifts
// from the site. Usage: node scripts/gen-sitemap.mjs  (or: npm run gen:sitemap)
import { build } from 'esbuild';
import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';

const ORIGIN = 'https://tftsite-v3.mokatroymonk.workers.dev';
const LOCALES = ['ar', 'en', 'ja'];
const PAGES = [
  '/',
  '/set-19',
  '/learn',
  '/champions',
  '/items',
  '/traits',
  '/builder',
  '/patch',
  '/play',
  '/updates',
  '/player',
  '/leaderboard',
];

const root = process.cwd();
const bundled = await build({
  stdin: {
    contents: "export { comps } from './src/data/comps.ts';\nexport { learnLessons } from './src/data/learn.ts';",
    resolveDir: root,
    sourcefile: 'sitemap-entry.ts',
    loader: 'ts',
  },
  bundle: true,
  format: 'esm',
  write: false,
  platform: 'neutral',
});
const { comps, learnLessons } = await import(
  `data:text/javascript;base64,${Buffer.from(bundled.outputFiles[0].text).toString('base64')}`
);

const paths = [
  ...PAGES,
  ...learnLessons.map((lesson) => `/learn/${lesson.slug}`),
  ...comps.map((comp) => `/comp/${comp.slug}`),
];

const url = (locale, rest) => {
  const prefix = locale === 'ar' ? '' : `/${locale}`;
  if (rest === '/') return `${ORIGIN}${prefix}/`;
  return `${ORIGIN}${prefix}${rest}`;
};

const rows = [];
for (const rest of paths) {
  const alternates = LOCALES.map(
    (locale) => `    <xhtml:link rel="alternate" hreflang="${locale}" href="${url(locale, rest)}"/>`,
  ).join('\n');
  for (const locale of LOCALES) {
    rows.push(
      [
        '  <url>',
        `    <loc>${url(locale, rest)}</loc>`,
        `    <changefreq>weekly</changefreq>`,
        `    <priority>${rest === '/' ? '1.0' : rest.startsWith('/comp/') ? '0.7' : '0.8'}</priority>`,
        alternates,
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${url('ar', rest)}"/>`,
        '  </url>',
      ].join('\n'),
    );
  }
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${rows.join('\n')}
</urlset>
`;

await writeFile(path.join(root, 'public', 'sitemap.xml'), xml);

const manifestPath = path.join(root, 'public', 'site.webmanifest');
const manifest = JSON.parse(await readFile(manifestPath, 'utf8'));
manifest.start_url = '/';
await writeFile(manifestPath, `${JSON.stringify(manifest, null, 2)}\n`);

console.log(`sitemap: ${paths.length} paths x ${LOCALES.length} locales = ${rows.length} urls`);
