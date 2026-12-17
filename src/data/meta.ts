import type { Locale, Localized } from '../lib/types';
import cdragonMetaJson from './generated/meta.json';
import curatedMetaJson from './set19.meta.json';

/** Facts written by `npm run sync:data` (Community Dragon, no key needed). */
const cdragonMeta = cdragonMetaJson as {
  patch: string | null;
  setNumber: number;
  siteSet: number;
  matched: boolean;
  fetchedAt: string;
};
const curatedMeta = curatedMetaJson as { set: number; patch: string; fetched: string };

/** The feed only replaces the patch when it is serving the same set the site curates. */
const feedDrivesSite = cdragonMeta.matched && cdragonMeta.setNumber === cdragonMeta.siteSet;

/**
 * Single source of truth for every date the site shows.
 *
 * `set`/`patch` come from src/data/generated/meta.json (written by the sync
 * script), with the curated set19.meta.json as the fallback while Community
 * Dragon is still on a different set. Set 19 numbers are refreshed from the
 * public TFT Academy asset API (scripts/fetch_set19.mjs) on each patch.
 */
export const siteFacts = {
  set: cdragonMeta.siteSet || curatedMeta.set,
  patch: feedDrivesSite && cdragonMeta.patch ? cdragonMeta.patch : curatedMeta.patch,
  /** Live feed facts, shown on /updates and used for the data freshness tag. */
  dataSet: cdragonMeta.setNumber,
  dataPatch: cdragonMeta.patch ?? curatedMeta.patch,
  dataFetchedAt: cdragonMeta.fetchedAt.slice(0, 10),
  dataSetMatched: feedDrivesSite,
  /** Date the set-19 dataset was pulled from the public TFT Academy asset API. */
  setDataFetchedAt: curatedMeta.fetched,
  /** Date the patch 19.2 notes went live. */
  patchDate: '2026-12-15',
  /** Set 19 comps + guides. */
  compsUpdated: '2026-12-17',
  learnUpdated: '2026-12-06',
  /** Items, augments, champions and traits. */
  itemsUpdated: curatedMeta.fetched,
  /** Site pages / tools. */
  siteUpdated: '2026-12-17',
} as const;

export type UpdateTag = 'comps' | 'items' | 'augments' | 'learn' | 'tool' | 'site';

export interface UpdateEntry {
  /** ISO date, YYYY-MM-DD. */
  date: string;
  tag: UpdateTag;
  title: Localized;
  body: Localized;
}

/**
 * Changelog shown on /updates — newest first (the page sorts by date, so order
 * inside the same date is what you write here). Only real, shipped changes.
 */
export const updates: UpdateEntry[] = [
  {
    date: '2026-12-17',
    tag: 'items',
    title: {
      ar: 'بيانات أبطال وعناصر وخواص سِت 19 اتحدّثت لباتش 19.2',
      en: 'Set 19 champion, item and trait data refreshed for patch 19.2',
      ja: 'セット19のチャンピオン・アイテム・特性データをパッチ19.2に更新',
    },
    body: {
      ar: 'أرقام القدرات التفصيلية اتحدّثت لـ 77 بطل، و10 أبطال اتغيرت إحصاءاتهم الأساسية، و4 مانا، واسمى قدرتين. الخواص اتحدّثت لـ 29 خاصية (منها 11 وصف)، والعناصر لـ 25 عنصر + عنصر جديد، و7 أوغمنتس من المعروضين. المصدر: واجهة أصول TFT Academy العامة (بدون مفتاح) لأن Community Dragon لسه مفيهوش سِت 19 — آخر حاجة عنده سِت 18 على باتش 16.24. العربي والياباني والتسميات التحريرية والكومبوهات زي ما هي.',
      en: 'Detailed ability numbers were refreshed for 77 champions, base stats for 10, mana for 4 and two ability names. Traits were refreshed for 29 (11 descriptions), items for 25 plus one new item, and 7 of the featured augments. Source: the public TFT Academy asset API (no key), because Community Dragon does not serve Set 19 yet — its latest feed is Set 18 on patch 16.24. Arabic, Japanese, editorial names and comps are unchanged.',
      ja: '77チャンピオンのアビリティ数値、10体の基本ステータス、4体のマナ、2つのアビリティ名を更新。特性は29件（説明11件）、アイテムは25件と新規1件、注目オーグメントは7件を更新しました。出典はTFT Academyの公開アセットAPI（キー不要）。Community Dragonはまだセット19を配信しておらず、最新フィードはセット18・パッチ16.24です。アラビア語・日本語・編集名・構成はそのままです。',
    },
  },
  {
    date: '2026-12-17',
    tag: 'comps',
    title: {
      ar: 'الموقع على باتش 19.2',
      en: 'Site on patch 19.2',
      ja: 'サイトをパッチ19.2に更新',
    },
    body: {
      ar: 'أول باتش توازن كبير لسيت 19: تقوية Arcanist / Heartsteel / Hitmaker / Jazz / True Damage، تخفيف Classical 4، نيرف Ziggs وJax وAshe وGraves وAurora، أوجمنت جديد لـ Kai\'Sa + Evelynn، وتعديلات Double Up.',
      en: 'First major Set 19 balance patch: buffs to Arcanist, Heartsteel, Hitmaker, Jazz and True Damage; Classical 4 heal cut; nerfs to Ziggs, Jax, Ashe, Graves and Aurora; new Kai\'Sa + Evelynn augment; Double Up loot trims.',
      ja: 'セット19初の大型バランス。Arcanist・Heartsteel・Hitmaker・Jazz・True Damage強化、Classical4回復低下、Ziggs・Jax・Ashe・Graves・Aurora弱体、Kai\'Sa+Evelynn新オーグメント、Double Up報酬調整。',
    },
  },
  {
    date: '2026-12-06',
    tag: 'learn',
    title: {
      ar: 'قسم «تعلّم» جديد: 6 دروس بالعربي',
      en: 'New Learn section: six lessons',
      ja: '「学ぶ」セクション新設：6つのレッスン',
    },
    body: {
      ar: 'ست دروس في الاقتصاد والستريك، الرول والسلو-رول، الليفلنج، العناصر وBIS، البوزيشننج، والأوجمنتس — كل درس بأقسام وأمثلة من أرقام اللعبة و«أخطاء شائعة»، بالتلات لغات، من /learn.',
      en: 'Six lessons on economy and streaks, roll-downs and slow rolls, levelling, items and BIS, positioning, and augments — each with sections, examples from the game’s own numbers and a “common mistakes” block, in all three languages, at /learn.',
      ja: '経済と連勝・連敗、ロールダウンとスローロール、レベリング、アイテムとBIS、ポジショニング、オーグメントの6レッスン。各レッスンにセクション、ゲーム本来の数値の例、「よくある間違い」を3言語で用意。/learn から。',
    },
  },
  {
    date: '2026-12-06',
    tag: 'site',
    title: {
      ar: 'شريط «باتش + آخر تحديث» في كل الصفحات وصفحة التحديثات',
      en: 'Patch / last-updated strip on every page and a new Updates page',
      ja: '全ページにパッチ・最終更新バー、アップデートページを追加',
    },
    body: {
      ar: 'كل صفحة بقت تعرض الباتش الحالي وتاريخ آخر تحديث، وصفحة /updates بتتغذّى من ملف واحد للحقائق الزمنية.',
      en: 'Every page shows the live patch with its last-updated date, and /updates is fed by the same single facts file.',
      ja: '各ページに現在のパッチと最終更新日を表示。/updatesは同じファクトファイルから生成。',
    },
  },
  {
    date: '2026-12-06',
    tag: 'site',
    title: {
      ar: 'تحسينات الوصول: skip link وfocus-visible وتباين أفضل',
      en: 'Accessibility: skip link, focus-visible and better contrast',
      ja: 'アクセシビリティ改善：スキップリンク、focus-visible、コントラスト',
    },
    body: {
      ar: 'رابط تخطي للمحتوى، إطار تركيز ذهبي واضح، رفع تباين النصوص الثانوية، وإزالة السكرول الأفقي على 375px.',
      en: 'A skip-to-content link, a visible gold focus ring, higher contrast for secondary text, and no horizontal scroll at 375px.',
      ja: '本文へスキップするリンク、金色のフォーカスリング、補助テキストのコントラスト向上、375pxでの横スクロール解消。',
    },
  },
  {
    date: '2026-12-06',
    tag: 'items',
    title: {
      ar: 'أيقونات محلية للأبطال والخواص والعناصر والأوجمنتس',
      en: 'Self-hosted icons for champions, traits, items and augments',
      ja: 'チャンピオン・特性・アイテム・オーグメントのアイコンを自前ホスト化',
    },
    body: {
      ar: 'كل الأيقونات بقت جوّه الموقع بدل الـCDN، مع بديل «؟» لأي صورة مش موجودة.',
      en: 'Every icon is now served from the site instead of the CDN, with a “?” placeholder for any missing image.',
      ja: '全アイコンをCDNからサイト内配信に変更。欠損時は「？」のプレースホルダー。',
    },
  },
  {
    date: '2026-12-06',
    tag: 'site',
    title: {
      ar: 'تفعيل صفحة المجموعة 19 /set-19',
      en: 'Set 19 page enabled at /set-19',
      ja: '/set-19 のセット19ページを有効化',
    },
    body: {
      ar: 'صفحة المجموعة 19 بقت مفتوحة في التلات لغات ولها لينك في المنيو.',
      en: 'The Set 19 reference page is live in all three languages with a menu link.',
      ja: 'セット19リファレンスを3言語で公開し、メニューからも開けるように。',
    },
  },
  {
    date: '2026-12-02',
    tag: 'items',
    title: {
      ar: 'تحديث بيانات باتش 19.1',
      en: 'Patch 19.1 data refresh',
      ja: 'パッチ19.1データ更新',
    },
    body: {
      ar: 'بيانات المجموعة 19 من Riot/CommunityDragon: خواص، أبطال، عناصر، وأوجمنتس الإطلاق.',
      en: 'Set 19 data from Riot/CommunityDragon: traits, champions, items, and launch augments.',
      ja: 'Riot/CommunityDragonのセット19データ：特性、チャンピオン、アイテム、ローンチオーグメント。',
    },
  },
];

const DATE_LOCALES: Record<Locale, string> = {
  ar: 'ar-EG-u-nu-latn',
  en: 'en-US',
  ja: 'ja-JP',
};

/** Format an ISO date (YYYY-MM-DD) as “6 ديسمبر 2026” / “December 6, 2026” / “2026年12月6日”. */
export function formatFactDate(iso: string, locale: Locale): string {
  const [year, month, day] = iso.split('-').map((value) => Number(value));
  const date = new Date(Date.UTC(year, (month ?? 1) - 1, day ?? 1));
  return new Intl.DateTimeFormat(DATE_LOCALES[locale], {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'UTC',
  }).format(date);
}
