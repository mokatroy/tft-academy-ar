import { renderToString } from 'react-dom/server';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { Layout } from '../src/components/Layout';
import { Home } from '../src/pages/Home';
import { CompDetail } from '../src/pages/CompDetail';
import { Champions } from '../src/pages/Champions';
import { Items } from '../src/pages/Items';
import { Traits } from '../src/pages/Traits';
import { Builder } from '../src/pages/Builder';
import { Patch } from '../src/pages/Patch';
import { Play } from '../src/pages/Play';
import { Set19 } from '../src/pages/Set19';
import { Updates } from '../src/pages/Updates';
import { Learn } from '../src/pages/Learn';
import { LearnLesson } from '../src/pages/LearnLesson';
import { augments, champions, comps, items, meta, traits } from '../src/lib/data';
import { set19ChampionMap } from '../src/lib/set19';
import { cdragonMeta } from '../src/lib/generated';
import { siteFacts } from '../src/data/meta';
import { learnLessons } from '../src/data/learn';
import { I18nProvider } from '../src/lib/i18n';
import type { Locale } from '../src/lib/types';

function render(path: string, locale: Locale) {
  return renderToString(
    <MemoryRouter initialEntries={[path]}>
      <I18nProvider locale={locale}>
        <Routes>
          <Route element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="comp/:slug" element={<CompDetail />} />
            <Route path="champions" element={<Champions />} />
            <Route path="items" element={<Items />} />
            <Route path="traits" element={<Traits />} />
            <Route path="builder" element={<Builder />} />
            <Route path="patch" element={<Patch />} />
            <Route path="play" element={<Play />} />
            <Route path="set-19" element={<Set19 />} />
            <Route path="updates" element={<Updates />} />
            <Route path="learn" element={<Learn />} />
            <Route path="learn/:slug" element={<LearnLesson />} />
          </Route>
        </Routes>
      </I18nProvider>
    </MemoryRouter>,
  );
}

const sampleComp = comps[0]!;
const paths: [string, (locale: Locale) => string][] = [
  ['/', (locale) => sampleComp.name[locale]],
  ['/set-19', (locale) => (locale === 'ar' ? 'جولة الألماس' : locale === 'en' ? 'Prismatic Tour' : 'プリズマティック')],
  ['/champions', (locale) => (locale === 'ar' ? '' : locale === 'en' ? 'Champions' : 'チャンピオン')],
  ['/items', (locale) => (locale === 'ar' ? '' : locale === 'en' ? 'Items' : 'アイテム')],
  ['/traits', (locale) => (locale === 'ar' ? '' : locale === 'en' ? 'Traits' : '特性')],
  ['/builder', (locale) => (locale === 'ar' ? 'منشئ الفريق' : locale === 'en' ? 'Team Builder' : 'チームビルダー')],
  ['/patch', () => meta.patch],
  ['/play', () => ''],
  ['/updates', (locale) => (locale === 'ar' ? 'التحديثات' : locale === 'en' ? 'Updates' : 'アップデート')],
  ['/learn', (locale) => (locale === 'ar' ? 'تعلّم TFT' : locale === 'en' ? 'Learn TFT' : 'TFTを学ぶ')],
  ...learnLessons.map((lesson) => [`/learn/${lesson.slug}`, (locale) => lesson.title[locale]] as [string, (locale: Locale) => string]),
  [`/comp/${sampleComp.slug}`, (locale) => sampleComp.name[locale]],
];

let failed = 0;
for (const locale of ['ar', 'en', 'ja'] as Locale[]) {
  for (const [path, expected] of paths) {
    try {
      const html = render(path, locale);
      const problems: string[] = [];
      if (html.length < 400) problems.push('too short');
      const needle = expected(locale);
      if (needle && !html.includes(needle)) problems.push(`missing "${needle}"`);
      if (/undefined|NaN/.test(html)) problems.push('contains undefined/NaN');
      if (problems.length) {
        failed += 1;
        console.error(`FAIL [${locale}] ${path} — ${problems.join(', ')}`);
      } else {
        console.log(`PASS [${locale}] ${path} (${html.length} chars)`);
      }
    } catch (error) {
      failed += 1;
      console.error(`FAIL [${locale}] ${path}`, error);
    }
  }
}

/** The generated merge layer must always be loadable offline (no network). */
function checkGeneratedData() {
  const counts = { champions: champions.length, traits: traits.length, items: items.length, augments: augments.length };
  const problems: string[] = [];
  if (!counts.champions || !counts.traits || !counts.items || !comps.length) problems.push(`counts ${JSON.stringify(counts)}`);
  if (!cdragonMeta.matched && !siteFacts.dataSet) problems.push('missing feed facts');
  if (siteFacts.patch !== meta.patch) problems.push(`patch mismatch ${siteFacts.patch} vs ${meta.patch}`);
  // Patch 19.2 ability numbers must be the ones the pages read (Katarina 240/360/610, 8 seconds).
  const katarina = set19ChampionMap.get('DA_Katarina19');
  if (!katarina?.ability.desc.en.includes('240/360/610') || !katarina.ability.desc.en.includes('8 seconds')) {
    problems.push('stale Set 19 ability numbers');
  }
  if (problems.length) {
    failed += 1;
    console.error(`FAIL data layer — ${problems.join(', ')}`);
    return;
  }
  console.log(
    `PASS data layer — ${counts.champions} champions, ${counts.traits} traits, ${counts.items} items, ${counts.augments} augments · ` +
      `site patch ${siteFacts.patch} · set data fetched ${siteFacts.setDataFetchedAt} · ` +
      `CDragon set ${cdragonMeta.setNumber} / patch ${cdragonMeta.patch ?? '?'} (matched ${cdragonMeta.matched})`,
  );
}

checkGeneratedData();

if (failed > 0) {
  console.error(`${failed} route(s) failed`);
  process.exit(1);
}
console.log('smoke ok — all locales render');
