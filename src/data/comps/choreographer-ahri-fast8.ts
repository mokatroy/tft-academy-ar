import type { Comp } from '../../lib/types';

export const choreographer_ahri_fast8: Comp = {
    slug: 'choreographer-ahri-fast8',
    name: { ar: 'كوريوغرافر أهري', en: 'Choreographer Ahri', ja: 'コレオグラファー アーリ' },
    subtitle: { ar: 'فاست 8 — كاري أهري', en: 'Fast 8 — Ahri carry', ja: 'Fast 8 — アーリキャリー' },
    tier: 'S',
    difficulty: 2,
    playstyle: { ar: 'فاست 8', en: 'Fast 8', ja: 'Fast 8' },
    level: { ar: 'المستوى 8', en: 'Level 8', ja: 'レベル8' },
    summary: {
      ar: 'أهري AP كاري مع ليونا تانك و K/DA. Blue Buff + Archangel أولوية.',
      en: 'Ahri AP carry with Leona tank on K/DA. Blue Buff + Archangel priority.',
      ja: 'アーリAPキャリー＋レオナタンク。ブルーバフと大天使優先。',
    },
    units: [
      { champion: 'DA_19_Ahri', items: ['DA_BlueBuff', 'DA_ArchangelsStaff', 'DA_JeweledGauntlet'], star: 2, row: 0, col: 3, itemPriority: true },
      { champion: 'DA_Leona19', items: ['DA_GargoyleStoneplate', 'DA_SunfireCape', 'DA_WarmogsArmor'], star: 2, row: 3, col: 3, itemPriority: true },
      { champion: 'DA_AkaliKDA19', items: ['DA_HandOfJustice', 'DA_Bloodthirster', 'DA_EdgeOfNight'], star: 1, row: 2, col: 1 },
      { champion: 'DA_Kaisa19', items: [], star: 2, row: 0, col: 5 },
      { champion: 'DA_Evelynn19', items: [], star: 2, row: 1, col: 1 },
      { champion: 'DA_Neeko19', items: [], star: 2, row: 3, col: 1 },
      { champion: 'DA_Lillia19', items: [], star: 2, row: 3, col: 5 },
      { champion: 'DA_Ekko19', items: [], star: 2, row: 2, col: 5 },
    ],
    augments: [
      { id: 'DA_FourFourTime', tier: 'silver', why: { ar: 'Gold + HP + rerolls and a delayed 4-cost — perfect for Fast 8.', en: 'Gold + HP + rerolls and a delayed 4-cost — perfect for Fast 8.', ja: 'Gold + HP + rerolls and a delayed 4-cost — perfect for Fast 8.' } },
      { id: 'DA_ThreeFourTime', tier: 'silver', why: { ar: 'Early gold/HP/rerolls with a free 3-cost later.', en: 'Early gold/HP/rerolls with a free 3-cost later.', ja: 'Early gold/HP/rerolls with a free 3-cost later.' } },
      { id: 'DA_PatientStudy', tier: 'gold', why: { ar: 'Steady XP without spending interest.', en: 'Steady XP without spending interest.', ja: 'Steady XP without spending interest.' } },
      { id: 'DA_JeweledLotus_II', tier: 'gold', why: { ar: 'Crit for Ahri ability damage.', en: 'Crit for Ahri ability damage.', ja: 'Crit for Ahri ability damage.' } },
      { id: 'DA_CelestialBlessingII', tier: 'gold', why: { ar: 'Team omnivamp and shields.', en: 'Team omnivamp and shields.', ja: 'Team omnivamp and shields.' } },
    ],
    leveling: [
      { stage: { ar: 'المرحلة 2', en: 'Stage 2', ja: 'ステージ2' }, text: { ar: 'افتح K/DA واسلَم AP على حامل لأهري.', en: 'Open K/DA and slam AP on an Ahri holder.', ja: 'K/DAで開始し、アーリ用APを仮置き。' } },
      { stage: { ar: 'المرحلة 4', en: 'Stage 4', ja: 'ステージ4' }, text: { ar: 'رول 8 لأهري 2 وليونا 2.', en: 'Roll 8 for Ahri 2 and Leona 2.', ja: '8でアーリ2・レオナ2。' } },
    ],
    tips: [
      { ar: 'Blue Buff على أهري أهم أيتم.', en: 'Blue Buff is Ahri most important item.', ja: 'アーリはブルーバフが最重要。' },
    ],
    alternatives: [
      { champion: 'DA_Mel19', note: { ar: 'بديل AP كاري.', en: 'AP carry flex.', ja: 'APキャリーの代替。' } },
    ],
    augmentTypes: [
      { ar: 'اقتصاد', en: 'Economy', ja: '経済' },
      { ar: 'عناصر', en: 'Items', ja: 'アイテム' },
      { ar: 'قتال', en: 'Combat', ja: '戦闘' },
    ],
    early: [
      { champion: 'DA_Neeko19', items: [], star: 2 },
      { champion: 'DA_Lillia19', items: [], star: 2 },
      { champion: 'DA_Seraphine19_Indie', items: [], star: 2 },
    ],
  };
