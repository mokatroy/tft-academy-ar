import type { Comp } from '../../lib/types';

export const bodyguard_renata_jax: Comp = {
    slug: 'bodyguard-renata-jax',
    name: { ar: 'بودي جارد ريناتا', en: 'Bodyguard Renata', ja: 'ボディガード レナータ' },
    subtitle: { ar: 'ريرول 2–3 تكلفة', en: '2–3 cost reroll', ja: '2–3コストリロール' },
    tier: 'A',
    difficulty: 2,
    playstyle: { ar: 'ريرول', en: 'Reroll', ja: 'リロール' },
    level: { ar: 'المستوى 6–7', en: 'Level 6–7', ja: 'レベル6–7' },
    summary: {
      ar: 'ريناتا وجاكس مع ناسوس. بودي جارد مستقر.',
      en: 'Renata and Jax with Nasus. Stable Bodyguard.',
      ja: 'レナータとジャックス＋ナサス。安定ボディガード。',
    },
    units: [
      { champion: 'DA_RenataGlasc19', items: ['DA_SpearOfShojin', 'DA_ArchangelsStaff', 'DA_JeweledGauntlet'], star: 3, row: 0, col: 3, itemPriority: true },
      { champion: 'DA_Jax19', items: ['DA_TitansResolve', 'DA_Bloodthirster', 'DA_SteraksGage'], star: 3, row: 2, col: 3, itemPriority: true },
      { champion: 'DA_Nasus19', items: ['DA_GargoyleStoneplate', 'DA_WarmogsArmor', 'DA_SunfireCape'], star: 3, row: 3, col: 3, itemPriority: true },
      { champion: 'DA_Kennen19', items: [], star: 2, row: 3, col: 1 },
      { champion: 'DA_Illaoi19', items: [], star: 2, row: 3, col: 5 },
      { champion: 'DA_Lillia19', items: [], star: 2, row: 0, col: 1 },
      { champion: 'DA_Camille19', items: [], star: 2, row: 2, col: 1 },
      { champion: 'DA_Braum19', items: [], star: 2, row: 3, col: 4 },
    ],
    augments: [
      { id: 'DA_RollingForDays', tier: 'silver', why: { ar: 'Extra rolls to hit 3-stars.', en: 'Extra rolls to hit 3-stars.', ja: 'Extra rolls to hit 3-stars.' } },
      { id: 'DA_EpicRolldown', tier: 'gold', why: { ar: 'Big roll window for finishing 3-stars.', en: 'Big roll window for finishing 3-stars.', ja: 'Big roll window for finishing 3-stars.' } },
      { id: 'DA_ThreeFourTime', tier: 'silver', why: { ar: 'Early gold and free rolls.', en: 'Early gold and free rolls.', ja: 'Early gold and free rolls.' } },
      { id: 'DA_CelestialBlessingII', tier: 'gold', why: { ar: 'Omnivamp keeps 3-star boards online.', en: 'Omnivamp keeps 3-star boards online.', ja: 'Omnivamp keeps 3-star boards online.' } },
      { id: 'DA_PandorasItemsIIPlus', tier: 'gold', why: { ar: 'Item fish when components are awkward.', en: 'Item fish when components are awkward.', ja: 'Item fish when components are awkward.' } },
    ],
    leveling: [
      { stage: { ar: 'المرحلة 3', en: 'Stage 3', ja: 'ステージ3' }, text: { ar: 'Slow roll 6–7 لريناتا/جاكس/ناسوس 3.', en: 'Slow roll 6–7 for Renata/Jax/Nasus 3.', ja: '6–7でレナータ/ジャックス/ナサス3。' } },
    ],
    tips: [
      { ar: 'جاكس يبغى AD fighter؛ ريناتا AP.', en: 'Jax wants AD fighter items; Renata wants AP.', ja: 'ジャックスはAD、レナータはAP。' },
    ],
    alternatives: [],
    augmentTypes: [
      { ar: 'قتال', en: 'Combat', ja: '戦闘' },
      { ar: 'عناصر', en: 'Items', ja: 'アイテム' },
    ],
    early: [
      { champion: 'DA_Jax19', items: [], star: 2 },
      { champion: 'DA_Nasus19', items: [], star: 2 },
      { champion: 'DA_Kennen19', items: [], star: 2 },
    ],
  };
