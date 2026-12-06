import type { Comp } from '../../lib/types';

export const draven_viego_trickshot: Comp = {
    slug: 'draven-viego-trickshot',
    name: { ar: 'درايفن فييغو', en: 'Draven Viego', ja: 'ドレイブン ヴィエゴ' },
    subtitle: { ar: 'ريرول تريكشوت', en: 'Trickshot reroll', ja: 'トリックショット リロール' },
    tier: 'A',
    difficulty: 2,
    playstyle: { ar: 'ريرول', en: 'Reroll', ja: 'リロール' },
    level: { ar: 'المستوى 7–8', en: 'Level 7–8', ja: 'レベル7–8' },
    summary: {
      ar: 'درايفن وفييغو مع خط تريكشوت. سيوف أولوية.',
      en: 'Draven and Viego on Trickshot. Swords priority.',
      ja: 'ドレイブンとヴィエゴ。剣優先のトリックショット。',
    },
    units: [
      { champion: 'DA_Draven19', items: ['DA_InfinityEdge', 'DA_LastWhisper', 'DA_Bloodthirster'], star: 2, row: 0, col: 3, itemPriority: true },
      { champion: 'DA_Viego19', items: ['DA_Bloodthirster', 'DA_TitansResolve', 'DA_HandOfJustice'], star: 2, row: 2, col: 2, itemPriority: true },
      { champion: 'DA_Gnar19', items: [], star: 2, row: 0, col: 1 },
      { champion: 'DA_Tristana19', items: [], star: 2, row: 0, col: 5 },
      { champion: 'DA_Braum19', items: ['DA_GargoyleStoneplate', 'DA_WarmogsArmor'], star: 2, row: 3, col: 3 },
      { champion: 'DA_Amumu19', items: [], star: 2, row: 3, col: 1 },
      { champion: 'DA_Briar19', items: [], star: 2, row: 2, col: 5 },
      { champion: 'DA_TwistedFate19', items: [], star: 1, row: 1, col: 3 },
    ],
    augments: [
      { id: 'DA_RollingForDays', tier: 'silver', why: { ar: 'Extra rolls to hit 3-stars.', en: 'Extra rolls to hit 3-stars.', ja: 'Extra rolls to hit 3-stars.' } },
      { id: 'DA_EpicRolldown', tier: 'gold', why: { ar: 'Big roll window for finishing 3-stars.', en: 'Big roll window for finishing 3-stars.', ja: 'Big roll window for finishing 3-stars.' } },
      { id: 'DA_ThreeFourTime', tier: 'silver', why: { ar: 'Early gold and free rolls.', en: 'Early gold and free rolls.', ja: 'Early gold and free rolls.' } },
      { id: 'DA_CelestialBlessingII', tier: 'gold', why: { ar: 'Omnivamp keeps 3-star boards online.', en: 'Omnivamp keeps 3-star boards online.', ja: 'Omnivamp keeps 3-star boards online.' } },
      { id: 'DA_PandorasItemsIIPlus', tier: 'gold', why: { ar: 'Item fish when components are awkward.', en: 'Item fish when components are awkward.', ja: 'Item fish when components are awkward.' } },
    ],
    leveling: [
      { stage: { ar: 'المرحلة 3–4', en: 'Stage 3–4', ja: 'ステージ3–4' }, text: { ar: 'Slow roll لفييغو ودرايفن 2 ثم 3.', en: 'Slow roll for Viego and Draven 2 then 3.', ja: 'ヴィエゴとドレイブンの2→3を狙う。' } },
    ],
    tips: [
      { ar: 'وازِن AD/HP حسب الميكانيك.', en: 'Balance AD/HP if set mechanics apply.', ja: 'セットメカニクスに応じてAD/HPを調整。' },
    ],
    alternatives: [],
    augmentTypes: [
      { ar: 'قتال', en: 'Combat', ja: '戦闘' },
      { ar: 'عناصر', en: 'Items', ja: 'アイテム' },
    ],
    early: [
      { champion: 'DA_Gnar19', items: [], star: 2 },
      { champion: 'DA_Tristana19', items: [], star: 2 },
      { champion: 'DA_Olaf19', items: [], star: 2 },
    ],
  };
