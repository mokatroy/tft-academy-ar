import type { Comp } from '../../lib/types';

export const ionic_spark_jinx_gwen: Comp = {
    slug: 'ionic-spark-jinx-gwen',
    name: { ar: 'أيونيك سبارك جينكس', en: 'Ionic Spark Jinx', ja: 'イオニック ジンクス' },
    subtitle: { ar: 'فاست 8 — جينكس / غوين', en: 'Fast 8 — Jinx / Gwen', ja: 'Fast 8 — ジンクス / グウェン' },
    tier: 'A',
    difficulty: 2,
    playstyle: { ar: 'فاست 8', en: 'Fast 8', ja: 'Fast 8' },
    level: { ar: 'المستوى 8', en: 'Level 8', ja: 'レベル8' },
    summary: {
      ar: 'جينكس مع غوين وشيفانا. أيونيك سبارك سينرجي قوية.',
      en: 'Jinx with Gwen and Shyvana. Strong Ionic Spark synergy.',
      ja: 'ジンクス＋グウェン＋シヴァナ。イオニックシナジー。',
    },
    units: [
      { champion: 'DA_Jinx19', items: ['DA_GuinsoosRageblade', 'DA_InfinityEdge', 'DA_GiantSlayer'], star: 2, row: 0, col: 3, itemPriority: true },
      { champion: 'DA_Gwen19', items: ['DA_SpearOfShojin', 'DA_JeweledGauntlet', 'DA_ArchangelsStaff'], star: 2, row: 0, col: 5, itemPriority: true },
      { champion: 'DA_Shyvana19', items: ['DA_TitansResolve', 'DA_WarmogsArmor', 'DA_DragonsClaw'], star: 2, row: 3, col: 3, itemPriority: true },
      { champion: 'DA_Annie19', items: [], star: 2, row: 3, col: 1 },
      { champion: 'DA_Yunara19', items: [], star: 2, row: 0, col: 1 },
      { champion: 'DA_Aurora19', items: [], star: 2, row: 1, col: 2 },
      { champion: 'DA_Leona19', items: [], star: 2, row: 3, col: 5 },
      { champion: 'DA_MissFortune19', items: [], star: 1, row: 1, col: 5 },
    ],
    augments: [
      { id: 'DA_FourFourTime', tier: 'silver', why: { ar: 'Gold + HP + rerolls and a delayed 4-cost — perfect for Fast 8.', en: 'Gold + HP + rerolls and a delayed 4-cost — perfect for Fast 8.', ja: 'Gold + HP + rerolls and a delayed 4-cost — perfect for Fast 8.' } },
      { id: 'DA_ThreeFourTime', tier: 'silver', why: { ar: 'Early gold/HP/rerolls with a free 3-cost later.', en: 'Early gold/HP/rerolls with a free 3-cost later.', ja: 'Early gold/HP/rerolls with a free 3-cost later.' } },
      { id: 'DA_PatientStudy', tier: 'gold', why: { ar: 'Steady XP without spending interest.', en: 'Steady XP without spending interest.', ja: 'Steady XP without spending interest.' } },
      { id: 'DA_CelestialBlessingII', tier: 'gold', why: { ar: 'Team omnivamp and shields.', en: 'Team omnivamp and shields.', ja: 'Team omnivamp and shields.' } },
      { id: 'DA_CelestialBlessingIII', tier: 'prism', why: { ar: 'Max omnivamp + huge overheal shield.', en: 'Max omnivamp + huge overheal shield.', ja: 'Max omnivamp + huge overheal shield.' } },
    ],
    leveling: [
      { stage: { ar: 'المرحلة 4', en: 'Stage 4', ja: 'ステージ4' }, text: { ar: 'رول 8 لجينكس 2 وشيفانا 2؛ غوين لما يتفتح.', en: 'Roll 8 for Jinx 2 and Shyvana 2; unlock Gwen when available.', ja: '8でジンクス2・シヴァナ2。グウェン解禁後に投入。' } },
    ],
    tips: [
      { ar: 'يونارا تحمل أيتمز جينكس بدري.', en: 'Yunara holds Jinx items early.', ja: '序盤はユナラがジンクス用アイテムを持つ。' },
    ],
    alternatives: [],
    augmentTypes: [
      { ar: 'اقتصاد', en: 'Economy', ja: '経済' },
      { ar: 'عناصر', en: 'Items', ja: 'アイテム' },
      { ar: 'قتال', en: 'Combat', ja: '戦闘' },
    ],
    early: [
      { champion: 'DA_Yunara19', items: [], star: 2 },
      { champion: 'DA_Annie19', items: [], star: 2 },
      { champion: 'DA_Elise19', items: [], star: 2 },
    ],
  };
