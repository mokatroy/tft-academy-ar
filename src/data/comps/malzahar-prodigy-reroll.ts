import type { Comp } from '../../lib/types';

export const malzahar_prodigy_reroll: Comp = {
    slug: 'malzahar-prodigy-reroll',
    name: { ar: 'مالزاهار ريرول', en: 'Malzahar Reroll', ja: 'マルザハール リロール' },
    subtitle: { ar: 'ريرول 3 تكلفة', en: '3-cost reroll', ja: '3コストリロール' },
    tier: 'S',
    difficulty: 2,
    playstyle: { ar: 'ريرول', en: 'Reroll', ja: 'リロール' },
    level: { ar: 'المستوى 7–8', en: 'Level 7–8', ja: 'レベル7–8' },
    summary: {
      ar: 'ريرول مالزاهار 3 مع إيكو وبراوم. Slow roll على 7.',
      en: 'Malzahar 3-star reroll with Ekko and Braum. Slow roll on 7.',
      ja: 'マルザハール3リロール＋エコー・ブラウム。7でスローロール。',
    },
    units: [
      { champion: 'DA_Malzahar19', items: ['DA_SpearOfShojin', 'DA_JeweledGauntlet', 'DA_RabadonsDeathcap'], star: 3, row: 0, col: 3, itemPriority: true },
      { champion: 'DA_Ekko19', items: ['DA_HandOfJustice', 'DA_TitansResolve', 'DA_Bloodthirster'], star: 3, row: 2, col: 2 },
      { champion: 'DA_Braum19', items: ['DA_GargoyleStoneplate', 'DA_WarmogsArmor', 'DA_DragonsClaw'], star: 3, row: 3, col: 3, itemPriority: true },
      { champion: 'DA_Amumu19', items: [], star: 2, row: 3, col: 1 },
      { champion: 'DA_Senna19', items: [], star: 2, row: 0, col: 5 },
      { champion: 'DA_Annie19', items: [], star: 2, row: 3, col: 5 },
      { champion: 'DA_Lux19', items: [], star: 2, row: 0, col: 1 },
      { champion: 'DA_Galio19', items: [], star: 2, row: 3, col: 4 },
    ],
    augments: [
      { id: 'DA_RollingForDays', tier: 'silver', why: { ar: 'Extra rolls to hit 3-stars.', en: 'Extra rolls to hit 3-stars.', ja: 'Extra rolls to hit 3-stars.' } },
      { id: 'DA_EpicRolldown', tier: 'gold', why: { ar: 'Big roll window for finishing 3-stars.', en: 'Big roll window for finishing 3-stars.', ja: 'Big roll window for finishing 3-stars.' } },
      { id: 'DA_ThreeFourTime', tier: 'silver', why: { ar: 'Early gold and free rolls.', en: 'Early gold and free rolls.', ja: 'Early gold and free rolls.' } },
      { id: 'DA_CelestialBlessingII', tier: 'gold', why: { ar: 'Omnivamp keeps 3-star boards online.', en: 'Omnivamp keeps 3-star boards online.', ja: 'Omnivamp keeps 3-star boards online.' } },
      { id: 'DA_PandorasItemsIIPlus', tier: 'gold', why: { ar: 'Item fish when components are awkward.', en: 'Item fish when components are awkward.', ja: 'Item fish when components are awkward.' } },
    ],
    leveling: [
      { stage: { ar: 'المرحلة 3', en: 'Stage 3', ja: 'ステージ3' }, text: { ar: 'Slow roll على 7 لمالزاهار/إيكو/براوم 3.', en: 'Slow roll on 7 for Malzahar/Ekko/Braum 3.', ja: '7でマルザ・エコー・ブラウムの3を狙う。' } },
    ],
    tips: [
      { ar: 'ماتخلّيش الأيتمز تتوزع — كاري واحد الأول.', en: 'Do not split items — finish one carry first.', ja: 'アイテムを分散させず、1体を先に完成。' },
    ],
    alternatives: [],
    augmentTypes: [
      { ar: 'قتال', en: 'Combat', ja: '戦闘' },
      { ar: 'عناصر', en: 'Items', ja: 'アイテム' },
    ],
    early: [
      { champion: 'DA_Annie19', items: [], star: 2 },
      { champion: 'DA_Lux19', items: [], star: 2 },
      { champion: 'DA_Ziggs19', items: [], star: 2 },
    ],
  };
