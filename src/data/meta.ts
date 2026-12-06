import type { Locale, Localized } from '../lib/types';

/**
 * Single source of truth for every date the site shows.
 *
 * When comps / items / augments change, edit the date here only — the header
 * strip, the pages and /updates all read from this file.
 */
export const siteFacts = {
  set: 19,
  patch: '19.1',
  /** Date the patch 19.1 dataset was pulled (see src/data/set19.meta.json "fetched"). */
  patchDate: '2026-12-02',
  /** Set 19 comps + guides. */
  compsUpdated: '2026-12-06',
  learnUpdated: '2026-12-06',
  /** Items, augments, champions and traits (same CommunityDragon pull). */
  itemsUpdated: '2026-12-02',
  /** Site pages / tools. */
  siteUpdated: '2026-12-06',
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
      ar: 'كل صفحة بقت تعرض الباتش الحالي (19.1) وتاريخ آخر تحديث، وصفحة /updates دي بتتغذّى من ملف واحد للحقائق الزمنية.',
      en: 'Every page now shows the live patch (19.1) with its last-updated date, and this /updates page is fed by the same single facts file.',
      ja: '各ページに現在のパッチ（19.1）と最終更新日を表示。この/updatesは同じファクトファイルから生成。',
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
      ar: 'صفحة المجموعة 19 بقت مفتوحة في التلات لغات ولها لينك في المنيو، بدل ما كانت متعطلة.',
      en: 'The Set 19 reference page is live in all three languages with a menu link instead of being disabled.',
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
      ar: 'بيانات المجموعة 19 من Riot/CommunityDragon: 50 خاصية، 94 بطل، 161 عنصر، وأوجمنتس الباتش 19.1.',
      en: 'Set 19 data from Riot/CommunityDragon: 50 traits, 94 champions, 161 items, and the patch 19.1 augments.',
      ja: 'Riot/CommunityDragonのセット19データ：50特性、94チャンピオン、161アイテム、パッチ19.1オーグメント。',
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
