import type { Comp } from '../../lib/types';

export const hyperpop_kobuko_reroll: Comp = {
    slug: 'hyperpop-kobuko-reroll',
    name: { ar: 'هايبربوب كوبوكو', en: 'Hyperpop Kobuko', ja: 'ハイパーポップ コブコ' },
    subtitle: { ar: 'ريرول 1 تكلفة', en: '1-cost reroll', ja: '1コストリロール' },
    tier: 'A',
    difficulty: 1,
    playstyle: { ar: 'ريرول', en: 'Reroll', ja: 'リロール' },
    level: { ar: 'المستوى 5–6', en: 'Level 5–6', ja: 'レベル5–6' },
    summary: {
      ar: 'ريرول رخيص: زيغز وكوبوكو وسيرافين. سهل ولعب مبكّر قوي.',
      en: 'Cheap reroll: Ziggs, Kobuko, Seraphine. Easy and strong early.',
      ja: '安価リロール：ジグス・コブコ・セラフィーン。',
    },
    units: [
      { champion: 'DA_Ziggs19', items: ['DA_SpearOfShojin', 'DA_JeweledGauntlet', 'DA_RabadonsDeathcap'], star: 3, row: 0, col: 3, itemPriority: true },
      { champion: 'DA_Kobuko19', items: ['DA_GargoyleStoneplate', 'DA_WarmogsArmor', 'DA_DragonsClaw'], star: 3, row: 3, col: 3, itemPriority: true },
      { champion: 'DA_Seraphine19_Indie', items: ['DA_BlueBuff', 'DA_ArchangelsStaff', 'DA_SpearOfShojin'], star: 3, row: 0, col: 5 },
      { champion: 'DA_Neeko19', items: [], star: 2, row: 3, col: 1 },
      { champion: 'DA_Lillia19', items: [], star: 2, row: 3, col: 5 },
      { champion: 'DA_Annie19', items: [], star: 2, row: 3, col: 4 },
      { champion: 'DA_Zoe19', items: [], star: 2, row: 0, col: 1 },
      { champion: 'DA_Taric19', items: [], star: 2, row: 2, col: 2 },
    ],
    augments: [
      { id: 'DA_RollingForDays', tier: 'silver', why: { ar: 'Extra rolls to hit 3-stars.', en: 'Extra rolls to hit 3-stars.', ja: 'Extra rolls to hit 3-stars.' } },
      { id: 'DA_EpicRolldown', tier: 'gold', why: { ar: 'Big roll window for finishing 3-stars.', en: 'Big roll window for finishing 3-stars.', ja: 'Big roll window for finishing 3-stars.' } },
      { id: 'DA_ThreeFourTime', tier: 'silver', why: { ar: 'Early gold and free rolls.', en: 'Early gold and free rolls.', ja: 'Early gold and free rolls.' } },
      { id: 'DA_CelestialBlessingII', tier: 'gold', why: { ar: 'Omnivamp keeps 3-star boards online.', en: 'Omnivamp keeps 3-star boards online.', ja: 'Omnivamp keeps 3-star boards online.' } },
      { id: 'DA_PandorasItemsIIPlus', tier: 'gold', why: { ar: 'Item fish when components are awkward.', en: 'Item fish when components are awkward.', ja: 'Item fish when components are awkward.' } },
    ],
    leveling: [
      { stage: { ar: 'المرحلة 2–3', en: 'Stage 2–3', ja: 'ステージ2–3' }, text: { ar: 'رول بقوة على 5–6 للثلاث نجوم.', en: 'Roll hard on 5–6 for 3-stars.', ja: '5–6で3つ星を狙ってロール。' } },
    ],
    tips: [
      { ar: 'مناسب لو فتحت نسخ كتير من 1-cost بدري.', en: 'Best when you hit many 1-costs early.', ja: '序盤に1コストが集まった時に強い。' },
    ],
    alternatives: [],
    augmentTypes: [
      { ar: 'قتال', en: 'Combat', ja: '戦闘' },
      { ar: 'عناصر', en: 'Items', ja: 'アイテム' },
      { ar: 'إعادة رمي', en: 'Reroll', ja: 'リロール' },
    ],
    early: [
      { champion: 'DA_Ziggs19', items: [], star: 2 },
      { champion: 'DA_Kobuko19', items: [], star: 2 },
      { champion: 'DA_Zoe19', items: [], star: 2 },
    ],
  };
