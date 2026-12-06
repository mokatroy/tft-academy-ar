import type { Comp } from '../../lib/types';

export const jazz_zeri_vlad: Comp = {
    slug: 'jazz-zeri-vlad',
    name: { ar: 'جاز زيري / فلاد', en: 'Jazz Zeri / Vlad', ja: 'ジャズ ゼリ / ブラド' },
    subtitle: { ar: 'فاست 9', en: 'Fast 9', ja: 'Fast 9' },
    tier: 'A',
    difficulty: 3,
    playstyle: { ar: 'فاست 9', en: 'Fast 9', ja: 'Fast 9' },
    level: { ar: 'المستوى 9', en: 'Level 9', ja: 'レベル9' },
    summary: {
      ar: 'كاب على زيري وفلادimir مع سميتش. صعب ويحتاج موارد.',
      en: 'Cap on Zeri and Vladimir with Smeech. Hard, resource-heavy.',
      ja: 'ゼリとブラド＋スミーチ。高難度のリソース型。',
    },
    units: [
      { champion: 'DA_Zeri19', items: ['DA_GuinsoosRageblade', 'DA_InfinityEdge', 'DA_LastWhisper'], star: 2, row: 0, col: 3, itemPriority: true },
      { champion: 'DA_Vladimir19', items: ['DA_SpearOfShojin', 'DA_ArchangelsStaff', 'DA_JeweledGauntlet'], star: 2, row: 0, col: 5, itemPriority: true },
      { champion: 'DA_Smeech19', items: [], star: 1, row: 2, col: 3 },
      { champion: 'DA_Rell19', items: ['DA_GargoyleStoneplate', 'DA_WarmogsArmor', 'DA_SunfireCape'], star: 2, row: 3, col: 3, itemPriority: true },
      { champion: 'DA_Bard19', items: [], star: 2, row: 0, col: 1 },
      { champion: 'DA_Ezreal19', items: [], star: 2, row: 1, col: 2 },
      { champion: 'DA_Lucian19', items: [], star: 2, row: 1, col: 4 },
      { champion: 'DA_Thresh19', items: [], star: 2, row: 3, col: 1 },
      { champion: 'DA_Mel19', items: [], star: 2, row: 3, col: 5 },
    ],
    augments: [
      { id: 'DA_PatientStudy', tier: 'gold', why: { ar: 'XP without breaking econ — key for Fast 9.', en: 'XP without breaking econ — key for Fast 9.', ja: 'XP without breaking econ — key for Fast 9.' } },
      { id: 'DA_SoloLeveling', tier: 'gold', why: { ar: 'Accelerates the path to 9.', en: 'Accelerates the path to 9.', ja: 'Accelerates the path to 9.' } },
      { id: 'DA_FourFourTime', tier: 'silver', why: { ar: 'Early resources to stay healthy while greeding.', en: 'Early resources to stay healthy while greeding.', ja: 'Early resources to stay healthy while greeding.' } },
      { id: 'DA_CapitalGainsII', tier: 'gold', why: { ar: 'Deep gold for the 9 rolldown.', en: 'Deep gold for the 9 rolldown.', ja: 'Deep gold for the 9 rolldown.' } },
      { id: 'DA_TimeSkip', tier: 'gold', why: { ar: 'Level curve help.', en: 'Level curve help.', ja: 'Level curve help.' } },
    ],
    leveling: [
      { stage: { ar: 'المرحلة 4', en: 'Stage 4', ja: 'ステージ4' }, text: { ar: 'افتح فلاد على 8 وانقل AP؛ ادفع 9 لو هيلث يسمح.', en: 'Unlock Vlad on 8, transfer AP; push 9 if healthy.', ja: '8でブラド解禁しAP移管。余裕なら9へ。' } },
    ],
    tips: [
      { ar: 'سميتش يحتاج ترايتس كتير للفتح.', en: 'Smeech often needs many traits to unlock.', ja: 'スミーチ解禁には特性数が必要。' },
    ],
    alternatives: [],
    augmentTypes: [
      { ar: 'اقتصاد', en: 'Economy', ja: '経済' },
      { ar: 'خبرة', en: 'XP', ja: '経験値' },
      { ar: 'قتال', en: 'Combat', ja: '戦闘' },
    ],
    early: [
      { champion: 'DA_Ezreal19', items: [], star: 2 },
      { champion: 'DA_Lucian19', items: [], star: 2 },
      { champion: 'DA_Bard19', items: [], star: 2 },
    ],
  };
