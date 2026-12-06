import type { Locale } from './types';

/** Canonical origin of the published site (Cloudflare Workers). */
export const SITE_ORIGIN = 'https://tftsite-v3.mokatroymonk.workers.dev';

export interface SeoEntry {
  title: string;
  description: string;
  /** Locale-agnostic path, e.g. "/champions" or "/comp/jazz-jinx-fast8". */
  path: string;
  noindex?: boolean;
}

type Copy = { title: string; description: string };

const HOME: Record<Locale, Copy> = {
  ar: {
    title: 'MokaTroy | أفضل الكومبوهات والميتا بالعربية',
    description:
      'أكاديمية TFT بالعربية — المجموعة 19 (باتش 19.1): أفضل الكومبوهات والتشكيلات، أبطال، عناصر، خواص وأوغمنتس مع خطة لعب لكل مرحلة.',
  },
  en: {
    title: 'MokaTroy | TFT comps, tier list & meta',
    description:
      'TFT Academy in English — Set 19 (patch 19.1): the best comps, champions, items, traits and augments with a stage-by-stage game plan.',
  },
  ja: {
    title: 'MokaTroy | TFT構成・ティアリスト・メタ',
    description:
      'TFT攻略 — セット19（パッチ19.1）：最強構成、チャンピオン、アイテム、特性、オーグメントとステージ別の立ち回り。',
  },
};

const PAGES: Record<string, Record<Locale, Copy>> = {
  '/champions': {
    ar: { title: 'الأبطال | أكاديمية TFT', description: 'كل أبطال المجموعة 19 بالعربية: التكلفة، الخواص، القدرة والإحصاءات والعناصر المقترحة.' },
    en: { title: 'Champions | MokaTroy TFT', description: 'Every Set 19 champion: cost, traits, ability, stats and recommended items.' },
    ja: { title: 'チャンピオン | MokaTroy TFT', description: 'セット19の全チャンピオン：コスト、特性、スキル、ステータス、おすすめアイテム。' },
  },
  '/items': {
    ar: { title: 'العناصر | أكاديمية TFT', description: 'كل عناصر المجموعة 19: المكوّنات، العناصر المكتملة، طرق التركيب والإحصاءات بالعربية.' },
    en: { title: 'Items | MokaTroy TFT', description: 'Every Set 19 item: components, completed items, recipes and stats.' },
    ja: { title: 'アイテム | MokaTroy TFT', description: 'セット19の全アイテム：コンポーネント、完成アイテム、レシピ、ステータス。' },
  },
  '/traits': {
    ar: { title: 'الخواص | أكاديمية TFT', description: 'كل خواص المجموعة 19 مع عتبات التفعيل والأبطال المنتمين لكل خاصية.' },
    en: { title: 'Traits | MokaTroy TFT', description: 'Every Set 19 trait with its breakpoints and the champions that share it.' },
    ja: { title: '特性 | MokaTroy TFT', description: 'セット19の全特性と発動しきい値、所属チャンピオン一覧。' },
  },
  '/builder': {
    ar: { title: 'منشئ التشكيلات | أكاديمية TFT', description: 'ابنِ تشكيلتك على اللوح: اختر الأبطال، العناصر والخواص وشوف العتبات المفعّلة.' },
    en: { title: 'Team Builder | MokaTroy TFT', description: 'Build your own board: pick champions, items and traits and see active breakpoints.' },
    ja: { title: 'チームビルダー | MokaTroy TFT', description: '盤面を組む：チャンピオン・アイテム・特性を選んで発動しきい値を確認。' },
  },
  '/patch': {
    ar: { title: 'ملاحظات الباتش | أكاديمية TFT', description: 'ملخص باتش 19.1 للمجموعة 19: التغييرات على الأبطال والعناصر والخواص.' },
    en: { title: 'Patch notes | MokaTroy TFT', description: 'Patch 19.1 summary for Set 19: changes to champions, items and traits.' },
    ja: { title: 'パッチノート | MokaTroy TFT', description: 'セット19のパッチ19.1概要：チャンピオン・アイテム・特性の変更点。' },
  },
  '/play': {
    ar: { title: 'أسلوب اللعب | أكاديمية TFT', description: 'دليل اللعب حسب المرحلة: البيك، توقيت الرول، وكيف تثبت البورد.' },
    en: { title: 'Play guides | MokaTroy TFT', description: 'Stage-by-stage play guides: picks, roll timing and how to stabilise.' },
    ja: { title: 'プレイモード | MokaTroy TFT', description: 'ステージごとの立ち回りガイド：ピック、ロールのタイミング、盤面の安定。' },
  },
  '/set-19': {
    ar: { title: 'المجموعة 19: جولة الألماس | أكاديمية TFT', description: 'دليل المجموعة 19 كامل: 50 خاصية بعتباتها، 94 بطل بقدراتهم، العناصر والأوغمنتس.' },
    en: { title: 'Set 19: Prismatic Tour | MokaTroy TFT', description: 'The full Set 19 reference: 50 traits with breakpoints, 94 champions with abilities, items and augments.' },
    ja: { title: 'セット19：プリズマティック・ツアー | MokaTroy TFT', description: 'セット19の完全リファレンス：50特性の発動しきい値、94チャンピオンのスキル、アイテム、オーグメント。' },
  },
};

const NOT_FOUND: Record<Locale, Copy> = {
  ar: { title: 'الصفحة غير موجودة (404) | أكاديمية TFT', description: 'الصفحة التي تبحث عنها غير موجودة على أكاديمية TFT.' },
  en: { title: 'Page not found (404) | MokaTroy TFT', description: 'The page you are looking for does not exist on MokaTroy TFT.' },
  ja: { title: 'ページが見つかりません (404) | MokaTroy TFT', description: 'お探しのページは存在しません。' },
};

export function localeHomePath(locale: Locale): string {
  return locale === 'ar' ? '/' : `/${locale}`;
}

/** Absolute URL for a locale-agnostic path. */
export function absoluteUrl(locale: Locale, path: string): string {
  if (path === '/') return `${SITE_ORIGIN}${locale === 'ar' ? '/' : `/${locale}`}`;
  return `${SITE_ORIGIN}${locale === 'ar' ? '' : `/${locale}`}${path}`;
}

export function buildSeo(locale: Locale, rest: string, compName?: string): SeoEntry {
  const clean = rest === '/' ? '/' : rest.replace(/\/+$/, '');
  if (clean.startsWith('/comp/')) {
    const slug = clean.slice('/comp/'.length);
    const name = compName ?? slug;
    const copy: Record<Locale, Copy> = {
      ar: {
        title: `${name} — كومب TFT | أكاديمية TFT`,
        description: `دليل كومب ${name}: اللوح، العناصر، الخواص المفعّلة، الأوغمنتس وخطة الترقيم للمجموعة 19 (باتش 19.1).`,
      },
      en: {
        title: `${name} — TFT comp | MokaTroy TFT`,
        description: `${name} comp guide: board, items, active traits, augments and leveling plan for Set 19 (patch 19.1).`,
      },
      ja: {
        title: `${name} — TFT構成 | MokaTroy TFT`,
        description: `${name}の構成ガイド：盤面、アイテム、発動特性、オーグメント、レベルプラン（セット19／パッチ19.1）。`,
      },
    };
    return { ...copy[locale], path: clean };
  }
  const page = PAGES[clean];
  if (page) return { ...page[locale], path: clean };
  if (clean === '/') return { ...HOME[locale], path: '/' };
  return { ...NOT_FOUND[locale], path: clean, noindex: true };
}
