import type { Comp } from '../lib/types';

/** Set 19 Prismatic Tour comps — patch 19.1 starter meta. */
export const comps: Comp[] = [
  {
    slug: 'classical-jhin-thresh',
    name: { ar: 'كلاسيكال جيهين', en: 'Classical Jhin', ja: 'クラシカル ジン' },
    subtitle: { ar: 'فاست 8 — كاري جيهين', en: 'Fast 8 — Jhin carry', ja: 'Fast 8 — ジンキャリー' },
    tier: 'S',
    difficulty: 2,
    playstyle: { ar: 'فاست 8', en: 'Fast 8', ja: 'Fast 8' },
    level: { ar: 'المستوى 8', en: 'Level 8', ja: 'レベル8' },
    summary: {
      ar: 'كاري جيهين مع تانك ثريش وخط أمامي قوي. اطلع 8 بسرعة وركّز أيتمز جيهين.',
      en: 'Jhin carry with Thresh tank and a strong frontline. Hit 8 fast and slam Jhin items.',
      ja: 'ジンキャリー＋スレッシュタンク。レベル8を急ぎ、ジンのアイテムを優先。',
    },
    units: [
      { champion: 'DA_Jhin19', items: ['DA_InfinityEdge', 'DA_LastWhisper', 'DA_GiantSlayer'], star: 2, row: 0, col: 3, itemPriority: true },
      { champion: 'DA_Thresh19', items: ['DA_GargoyleStoneplate', 'DA_WarmogsArmor', 'DA_SunfireCape'], star: 2, row: 3, col: 3, itemPriority: true },
      { champion: 'DA_Mel19', items: ['DA_SpearOfShojin', 'DA_ArchangelsStaff', 'DA_JeweledGauntlet'], star: 2, row: 0, col: 5 },
      { champion: 'DA_Vladimir19', items: [], star: 1, row: 0, col: 1 },
      { champion: 'DA_Katarina19', items: [], star: 2, row: 2, col: 1 },
      { champion: 'DA_Braum19', items: [], star: 2, row: 3, col: 1 },
      { champion: 'DA_Swain19', items: [], star: 2, row: 3, col: 5 },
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
      { stage: { ar: 'المرحلة 2', en: 'Stage 2', ja: 'ステージ2' }, text: { ar: 'افتتاح قوي وابقَ على ستريك إن أمكن.', en: 'Strong opener, hold win streak if possible.', ja: '強いオープナーで連勝を維持。' } },
      { stage: { ar: 'المرحلة 3', en: 'Stage 3', ja: 'ステージ3' }, text: { ar: 'وفّر ذهب للمستوى 8.', en: 'Bank gold for level 8.', ja: 'レベル8に向けてゴールドを貯める。' } },
      { stage: { ar: 'المرحلة 4', en: 'Stage 4', ja: 'ステージ4' }, text: { ar: 'رول على 8 لجيهين 2 وثريش 2.', en: 'Roll on 8 for Jhin 2 and Thresh 2.', ja: '8でジン2とスレッシュ2を探す。' } },
    ],
    tips: [
      { ar: 'أيتمز جيهين أولوية قصوى (IE / LW / GS).', en: 'Jhin items are top priority (IE / LW / GS).', ja: 'ジンのアイテム最優先（IE/LW/GS）。' },
      { ar: 'ثريش يحمل الدفاعي؛ لا تبعثر الأيتمز.', en: 'Thresh holds the tank items — do not scatter them.', ja: 'タンクアイテムはスレッシュに集中。' },
    ],
    alternatives: [
      { champion: 'DA_Vayne19', note: { ar: 'بديل AD لو مفيش جيهين.', en: 'AD flex if no Jhin.', ja: 'ジンがいない時のADフレックス。' } },
    ],
    augmentTypes: [
      { ar: 'اقتصاد', en: 'Economy', ja: '経済' },
      { ar: 'عناصر', en: 'Items', ja: 'アイテム' },
      { ar: 'قتال', en: 'Combat', ja: '戦闘' },
    ],
    early: [
      { champion: 'DA_Katarina19', items: [], star: 2 },
      { champion: 'DA_Olaf19', items: [], star: 2 },
      { champion: 'DA_Annie19', items: [], star: 2 },
    ],
  },
];

export const tierOrder: Array<'S' | 'A' | 'B' | 'C' | 'X'> = ['S', 'A', 'B', 'C', 'X'];
