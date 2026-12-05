import type { Comp } from '../../lib/types';

export const slayer_viego_reroll: Comp = {
    slug: 'slayer-viego-reroll',
    name: { ar: 'سلاير فييغو', en: 'Slayer Viego', ja: 'スレイヤー ヴィエゴ' },
    subtitle: { ar: 'ريرول 3 تكلفة', en: '3-cost reroll', ja: '3コストリロール' },
    tier: 'S',
    difficulty: 2,
    playstyle: { ar: 'ريرول', en: 'Reroll', ja: 'リロール' },
    level: { ar: 'المستوى 7–8', en: 'Level 7–8', ja: 'レベル7–8' },
    summary: {
      ar: 'فييغو 3 مع بريار وأمومو. أيتمز fighter على فييغو.',
      en: 'Viego 3 with Briar and Amumu. Fighter items on Viego.',
      ja: 'ヴィエゴ3＋ブライアー・アムム。ファイターアイテム。',
    },
    units: [
      { champion: 'DA_Viego19', items: ['DA_Bloodthirster', 'DA_TitansResolve', 'DA_HandOfJustice'], star: 3, row: 2, col: 3, itemPriority: true },
      { champion: 'DA_Briar19', items: ['DA_Bloodthirster', 'DA_EdgeOfNight', 'DA_InfinityEdge'], star: 3, row: 2, col: 1 },
      { champion: 'DA_Amumu19', items: ['DA_GargoyleStoneplate', 'DA_WarmogsArmor', 'DA_SunfireCape'], star: 3, row: 3, col: 3, itemPriority: true },
      { champion: 'DA_Katarina19', items: [], star: 2, row: 1, col: 5 },
      { champion: 'DA_Kayn19', items: [], star: 2, row: 1, col: 1 },
      { champion: 'DA_Braum19', items: [], star: 2, row: 3, col: 1 },
      { champion: 'DA_Draven19', items: [], star: 2, row: 0, col: 3 },
      { champion: 'DA_KSante19', items: [], star: 2, row: 3, col: 5 },
    ],
    augments: [
      { id: 'DA_RollingForDays', tier: 'silver', why: { ar: 'Extra rolls to hit 3-stars.', en: 'Extra rolls to hit 3-stars.', ja: 'Extra rolls to hit 3-stars.' } },
      { id: 'DA_EpicRolldown', tier: 'gold', why: { ar: 'Big roll window for finishing 3-stars.', en: 'Big roll window for finishing 3-stars.', ja: 'Big roll window for finishing 3-stars.' } },
      { id: 'DA_ThreeFourTime', tier: 'silver', why: { ar: 'Early gold and free rolls.', en: 'Early gold and free rolls.', ja: 'Early gold and free rolls.' } },
      { id: 'DA_CelestialBlessingII', tier: 'gold', why: { ar: 'Omnivamp keeps 3-star boards online.', en: 'Omnivamp keeps 3-star boards online.', ja: 'Omnivamp keeps 3-star boards online.' } },
      { id: 'DA_PandorasItemsIIPlus', tier: 'gold', why: { ar: 'Item fish when components are awkward.', en: 'Item fish when components are awkward.', ja: 'Item fish when components are awkward.' } },
    ],
    leveling: [
      { stage: { ar: 'المرحلة 3', en: 'Stage 3', ja: 'ステージ3' }, text: { ar: 'Slow roll 7 لفييغو/بريار 3.', en: 'Slow roll 7 for Viego/Briar 3.', ja: '7でヴィエゴ/ブライアー3。' } },
    ],
    tips: [
      { ar: 'سيوف (BF) كتير — خدها من الكاروسيل.', en: 'Sword-heavy — take BF from carousels.', ja: '剣多め。カルーセルでBFを取る。' },
    ],
    alternatives: [],
    augmentTypes: [
      { ar: 'قتال', en: 'Combat', ja: '戦闘' },
      { ar: 'عناصر', en: 'Items', ja: 'アイテム' },
    ],
    early: [
      { champion: 'DA_Katarina19', items: [], star: 2 },
      { champion: 'DA_Kayn19', items: [], star: 2 },
      { champion: 'DA_Olaf19', items: [], star: 2 },
    ],
  };
