import type { Localized } from '../../lib/types';

/**
 * Lesson titles only. Kept separate from the lesson bodies so the SEO
 * component can read them without pulling every lesson into the main bundle.
 * The lessons themselves reference these entries (single source for titles).
 */
export const LESSON_TITLES = {
  economy: { ar: 'الاقتصاد: الإنترست والستريك', en: 'Economy: interest and streaks', ja: '経済：利息と連勝・連敗' },
  rolling: { ar: 'الرول: إمتى تعمل رول داون وإمتى سلو رول', en: 'Rolling: roll-downs vs slow rolls', ja: 'リロール：ロールダウンとスローロール' },
  leveling: { ar: 'الليفلنج ومنحنى الخبرة', en: 'Levelling and the XP curve', ja: 'レベリングとXPカーブ' },
  items: { ar: 'الأيتمات: المكوّنات وتفكير الـBIS', en: 'Items: components and BIS thinking', ja: 'アイテム：コンポーネントとBISの考え方' },
  positioning: { ar: 'البوزيشننج: الركن والفرونت لاين', en: 'Positioning: corners and the frontline', ja: 'ポジショニング：隅と前線' },
  augments: { ar: 'الأوجمنتس: إزاي تختار', en: 'Augments: how to choose', ja: 'オーグメントの選び方' },
} satisfies Record<string, Localized>;
