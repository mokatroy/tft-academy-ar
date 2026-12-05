import type { Comp } from '../../lib/types';

export const jazz_jinx_fast8: Comp = {
    slug: 'jazz-jinx-fast8',
    name: { ar: 'جاز جينكس', en: 'Jazz Jinx', ja: 'ジャズ ジンクス' },
    subtitle: { ar: 'فاست 8 — كاري جينكس', en: 'Fast 8 — Jinx carry', ja: 'Fast 8 — ジンクスキャリー' },
    tier: 'S',
    difficulty: 2,
    playstyle: { ar: 'فاست 8', en: 'Fast 8', ja: 'Fast 8' },
    level: { ar: 'المستوى 8', en: 'Level 8', ja: 'レベル8' },
    summary: {
      ar: 'جينكس كاري مع شيفانا تانك وخط جاز. ركّز Rageblade و Infinity Edge.',
      en: 'Jinx carry with Shyvana tank on a Jazz shell. Slam Rageblade and Infinity Edge.',
      ja: 'ジンクスキャリー＋シヴァナタンク。レイジブレードとIEを優先。',
    },
    units: [
      { champion: 'DA_Jinx19', items: ['DA_GuinsoosRageblade', 'DA_InfinityEdge', 'DA_LastWhisper'], star: 2, row: 0, col: 3, itemPriority: true },
      { champion: 'DA_Shyvana19', items: ['DA_TitansResolve', 'DA_WarmogsArmor', 'DA_DragonsClaw'], star: 2, row: 3, col: 3, itemPriority: true },
      { champion: 'DA_Bard19', items: [], star: 2, row: 0, col: 1 },
      { champion: 'DA_Ezreal19', items: [], star: 2, row: 0, col: 5 },
      { champion: 'DA_Lucian19', items: [], star: 2, row: 1, col: 2 },
      { champion: 'DA_Swain19', items: [], star: 2, row: 3, col: 1 },
      { champion: 'DA_Galio19', items: [], star: 2, row: 3, col: 5 },
      { champion: 'DA_Leona19', items: [], star: 2, row: 3, col: 4 },
    ],
    augments: [
      { id: 'DA_FourFourTime', tier: 'silver', why: { ar: 'Gold + HP + rerolls and a delayed 4-cost — perfect for Fast 8.', en: 'Gold + HP + rerolls and a delayed 4-cost — perfect for Fast 8.', ja: 'Gold + HP + rerolls and a delayed 4-cost — perfect for Fast 8.' } },
      { id: 'DA_ThreeFourTime', tier: 'silver', why: { ar: 'Early gold/HP/rerolls with a free 3-cost later.', en: 'Early gold/HP/rerolls with a free 3-cost later.', ja: 'Early gold/HP/rerolls with a free 3-cost later.' } },
      { id: 'DA_PatientStudy', tier: 'gold', why: { ar: 'Steady XP without spending interest.', en: 'Steady XP without spending interest.', ja: 'Steady XP without spending interest.' } },
      { id: 'DA_CelestialBlessingII', tier: 'gold', why: { ar: 'Team omnivamp and shields.', en: 'Team omnivamp and shields.', ja: 'Team omnivamp and shields.' } },
      { id: 'DA_CelestialBlessingIII', tier: 'prism', why: { ar: 'Max omnivamp + huge overheal shield.', en: 'Max omnivamp + huge overheal shield.', ja: 'Max omnivamp + huge overheal shield.' } },
    ],
    leveling: [
      { stage: { ar: 'المرحلة 2', en: 'Stage 2', ja: 'ステージ2' }, text: { ar: 'افتتاح جاز واسلَم أيتمز على حامل مؤقت.', en: 'Jazz opener; slam items on a temporary holder.', ja: 'Jazzオープナー。一時ホルダーにアイテム。' } },
      { stage: { ar: 'المرحلة 4', en: 'Stage 4', ja: 'ステージ4' }, text: { ar: 'رول 8 لجينكس 2 وشيفانا 2.', en: 'Roll 8 for Jinx 2 and Shyvana 2.', ja: '8でジンクス2とシヴァナ2。' } },
    ],
    tips: [
      { ar: 'Rageblade على جينكس ضروري بدري.', en: 'Rageblade on Jinx is mandatory early.', ja: 'ジンクスのレイジブレードは早めに。' },
    ],
    alternatives: [],
    augmentTypes: [
      { ar: 'اقتصاد', en: 'Economy', ja: '経済' },
      { ar: 'عناصر', en: 'Items', ja: 'アイテム' },
      { ar: 'قتال', en: 'Combat', ja: '戦闘' },
    ],
    early: [
      { champion: 'DA_Ezreal19', items: [], star: 2 },
      { champion: 'DA_Lucian19', items: [], star: 2 },
      { champion: 'DA_Gnar19', items: [], star: 2 },
    ],
  };
