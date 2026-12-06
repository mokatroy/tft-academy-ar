import type { Comp } from '../../lib/types';

export const encore_ezreal_lucian: Comp = {
    slug: 'encore-ezreal-lucian',
    name: { ar: 'إنكور إزريال', en: 'Encore Ezreal', ja: 'アンコール エズリアル' },
    subtitle: { ar: 'ريرول 2 تكلفة', en: '2-cost reroll', ja: '2コストリロール' },
    tier: 'A',
    difficulty: 2,
    playstyle: { ar: 'ريرول', en: 'Reroll', ja: 'リロール' },
    level: { ar: 'المستوى 6–7', en: 'Level 6–7', ja: 'レベル6–7' },
    summary: {
      ar: 'إزريال 3 + لوسيان 3 + ناسوس. ريرول مستقر.',
      en: 'Ezreal 3 + Lucian 3 + Nasus. Stable reroll.',
      ja: 'エズリアル3＋ルシアン3＋ナサス。安定リロール。',
    },
    units: [
      { champion: 'DA_Ezreal19', items: ['DA_GuinsoosRageblade', 'DA_InfinityEdge', 'DA_LastWhisper'], star: 3, row: 0, col: 3, itemPriority: true },
      { champion: 'DA_Lucian19', items: ['DA_GuinsoosRageblade', 'DA_GiantSlayer', 'DA_InfinityEdge'], star: 3, row: 0, col: 5, itemPriority: true },
      { champion: 'DA_Nasus19', items: ['DA_GargoyleStoneplate', 'DA_WarmogsArmor', 'DA_SunfireCape'], star: 3, row: 3, col: 3, itemPriority: true },
      { champion: 'DA_Bard19', items: [], star: 2, row: 0, col: 1 },
      { champion: 'DA_Jax19', items: [], star: 2, row: 3, col: 1 },
      { champion: 'DA_Illaoi19', items: [], star: 2, row: 3, col: 5 },
      { champion: 'DA_Gnar19', items: [], star: 2, row: 2, col: 2 },
      { champion: 'DA_Swain19', items: [], star: 2, row: 3, col: 4 },
    ],
    augments: [
      { id: 'DA_RollingForDays', tier: 'silver', why: { ar: 'Extra rolls to hit 3-stars.', en: 'Extra rolls to hit 3-stars.', ja: 'Extra rolls to hit 3-stars.' } },
      { id: 'DA_EpicRolldown', tier: 'gold', why: { ar: 'Big roll window for finishing 3-stars.', en: 'Big roll window for finishing 3-stars.', ja: 'Big roll window for finishing 3-stars.' } },
      { id: 'DA_ThreeFourTime', tier: 'silver', why: { ar: 'Early gold and free rolls.', en: 'Early gold and free rolls.', ja: 'Early gold and free rolls.' } },
      { id: 'DA_CelestialBlessingII', tier: 'gold', why: { ar: 'Omnivamp keeps 3-star boards online.', en: 'Omnivamp keeps 3-star boards online.', ja: 'Omnivamp keeps 3-star boards online.' } },
      { id: 'DA_PandorasItemsIIPlus', tier: 'gold', why: { ar: 'Item fish when components are awkward.', en: 'Item fish when components are awkward.', ja: 'Item fish when components are awkward.' } },
    ],
    leveling: [
      { stage: { ar: 'المرحلة 3', en: 'Stage 3', ja: 'ステージ3' }, text: { ar: 'Slow roll 6–7 لإزريال ولوسيان 3.', en: 'Slow roll 6–7 for Ezreal and Lucian 3.', ja: '6–7でエズとルシアンの3。' } },
    ],
    tips: [
      { ar: 'الاتنين كاري يحتاجوا AD — وزّع بعد ما تخلّص واحد.', en: 'Both carries want AD — finish one fully first.', ja: '両方AD。1体を完成させてから分散。' },
    ],
    alternatives: [],
    augmentTypes: [
      { ar: 'قتال', en: 'Combat', ja: '戦闘' },
      { ar: 'عناصر', en: 'Items', ja: 'アイテム' },
    ],
    early: [
      { champion: 'DA_Ezreal19', items: [], star: 2 },
      { champion: 'DA_Lucian19', items: [], star: 2 },
      { champion: 'DA_Nasus19', items: [], star: 2 },
    ],
  };
