import type { Comp } from '../../lib/types';

export const kda_neeko_hyperroll: Comp = {
    slug: 'kda-neeko-hyperroll',
    name: { ar: 'K/DA نيكو', en: 'K/DA Neeko', ja: 'K/DA ニーコ' },
    subtitle: { ar: 'هايبر رول 1 تكلفة', en: 'Hyper roll 1-cost', ja: 'ハイパーロール 1コスト' },
    tier: 'A',
    difficulty: 1,
    playstyle: { ar: 'ريرول', en: 'Reroll', ja: 'リロール' },
    level: { ar: 'المستوى 5–6', en: 'Level 5–6', ja: 'レベル5–6' },
    summary: {
      ar: 'نيكو 3 + ليليا 3 + غراغاس. هايبر رول كلاسيك.',
      en: 'Neeko 3 + Lillia 3 + Gragas. Classic hyper roll.',
      ja: 'ニーコ3＋リリア3＋グラガス。定番ハイパーロール。',
    },
    units: [
      { champion: 'DA_Neeko19', items: ['DA_GargoyleStoneplate', 'DA_WarmogsArmor', 'DA_SunfireCape'], star: 3, row: 3, col: 3, itemPriority: true },
      { champion: 'DA_Lillia19', items: ['DA_ArchangelsStaff', 'DA_SpearOfShojin', 'DA_JeweledGauntlet'], star: 3, row: 0, col: 3, itemPriority: true },
      { champion: 'DA_Gragas19', items: [], star: 3, row: 3, col: 1 },
      { champion: 'DA_Seraphine19_Indie', items: [], star: 2, row: 0, col: 5 },
      { champion: 'DA_Evelynn19', items: [], star: 2, row: 2, col: 1 },
      { champion: 'DA_Ekko19', items: [], star: 2, row: 2, col: 5 },
      { champion: 'DA_Kaisa19', items: [], star: 2, row: 0, col: 1 },
      { champion: 'DA_19_Ahri', items: [], star: 1, row: 1, col: 3 },
    ],
    augments: [
      { id: 'DA_RollingForDays', tier: 'silver', why: { ar: 'Extra rolls to hit 3-stars.', en: 'Extra rolls to hit 3-stars.', ja: 'Extra rolls to hit 3-stars.' } },
      { id: 'DA_EpicRolldown', tier: 'gold', why: { ar: 'Big roll window for finishing 3-stars.', en: 'Big roll window for finishing 3-stars.', ja: 'Big roll window for finishing 3-stars.' } },
      { id: 'DA_ThreeFourTime', tier: 'silver', why: { ar: 'Early gold and free rolls.', en: 'Early gold and free rolls.', ja: 'Early gold and free rolls.' } },
      { id: 'DA_CelestialBlessingII', tier: 'gold', why: { ar: 'Omnivamp keeps 3-star boards online.', en: 'Omnivamp keeps 3-star boards online.', ja: 'Omnivamp keeps 3-star boards online.' } },
      { id: 'DA_PandorasItemsIIPlus', tier: 'gold', why: { ar: 'Item fish when components are awkward.', en: 'Item fish when components are awkward.', ja: 'Item fish when components are awkward.' } },
    ],
    leveling: [
      { stage: { ar: 'المرحلة 2', en: 'Stage 2', ja: 'ステージ2' }, text: { ar: 'هايبر رول بدري لنيكو/ليليا 3.', en: 'Hyper roll early for Neeko/Lillia 3.', ja: '序盤からニーコ/リリア3を狙う。' } },
    ],
    tips: [
      { ar: 'نيكو تانك رئيسي؛ ليليا AP.', en: 'Neeko is main tank; Lillia is AP.', ja: 'ニーコがメインタンク、リリアがAP。' },
    ],
    alternatives: [],
    augmentTypes: [
      { ar: 'قتال', en: 'Combat', ja: '戦闘' },
      { ar: 'عناصر', en: 'Items', ja: 'アイテム' },
      { ar: 'إعادة رمي', en: 'Reroll', ja: 'リロール' },
    ],
    early: [
      { champion: 'DA_Neeko19', items: [], star: 2 },
      { champion: 'DA_Lillia19', items: [], star: 2 },
      { champion: 'DA_Gragas19', items: [], star: 2 },
    ],
  };
