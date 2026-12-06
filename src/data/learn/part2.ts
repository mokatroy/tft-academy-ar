import type { LearnLesson } from '../../lib/types';
import { LESSON_TITLES } from './meta';

export const items: LearnLesson = {
  slug: 'items',
  title: LESSON_TITLES.items,
  subtitle: {
    ar: 'المكوّنات بتحسب أكتر من الأيتم النهائي في نص الجيم.',
    en: 'Components matter more than the finished item mid-game.',
    ja: '中盤は完成品よりコンポーネントが大事。',
  },
  intro: {
    ar: 'الأيتمات مش بس «حط أقوى حاجة». الدرس بيشرح إزاي تفكّر في المكوّنات، الـBIS، والبدائل.',
    en: 'Items are not just “slam the strongest thing”. This lesson covers components, BIS thinking, and alternatives.',
    ja: 'アイテムは「最強を押せ」ではない。コンポーネント、BIS、代替を整理する。',
  },
  sections: [
    {
      title: { ar: 'مكوّنات قبل الـBIS', en: 'Components before BIS', ja: 'BISより先にコンポーネント' },
      body: [
        {
          ar: 'بدري، سيوف وقفازات وعصي بتحدد مسار الكاري. متلزقش أيتم غلط بس عشان الكاروسيل.',
          en: 'Early on, swords, gloves and rods set the carry path. Do not slam a wrong item just because of carousel.',
          ja: '序盤の剣・グローブ・ロッドがキャリーの道を決める。カルーセルだからと誤った完成品を作らない。',
        },
      ],
    },
  ],
  mistakes: [
    { ar: 'عمل أيتم تانك على كاري بدري.', en: 'Building tank items on the carry early.', ja: '序盤にキャリーへタンクアイテム。' },
  ],
  related: ['positioning', 'augments', 'economy'],
};

export const positioning: LearnLesson = {
  slug: 'positioning',
  title: LESSON_TITLES.positioning,
  subtitle: {
    ar: 'الركن والفرونت لاين بيفرقوا أكتر من ما الناس فاكرة.',
    en: 'Corners and the frontline matter more than most players think.',
    ja: '隅と前線は思っている以上に効く。',
  },
  intro: {
    ar: 'البوزيشننج بيحمي الكاري وبيوجّه التارجت. الدرس بيلخّص قواعد عملية.',
    en: 'Positioning protects carries and steers targeting. This lesson summarizes practical rules.',
    ja: '配置はキャリーを守り、ターゲットを誘導する。実務ルールをまとめる。',
  },
  sections: [
    {
      title: { ar: 'الركن للكاري', en: 'Corners for carries', ja: 'キャリーは隅へ' },
      body: [
        {
          ar: 'حط الكاري في الركن البعيد عن أكبر تهديد، والفرونت لاين قدامه. راقب بورد الخصم كل راوند.',
          en: 'Place carries in the far corner from the biggest threat, with the frontline in front. Scout the enemy board every round.',
          ja: '最大の脅威から遠い隅にキャリー、手前に前線。毎ラウンド相手の盤面を見る。',
        },
      ],
    },
  ],
  mistakes: [
    { ar: 'نفس البوزيشن كل فايت من غير سكاوت.', en: 'Same board every fight with no scouting.', ja: '偵察なしで毎試合同じ配置。' },
  ],
  related: ['items', 'rolling', 'augments'],
};

export const augments: LearnLesson = {
  slug: 'augments',
  title: LESSON_TITLES.augments,
  subtitle: {
    ar: 'اختار الأوجمنت اللي يكمّل خطتك، مش اللي شكله قوي لوحده.',
    en: 'Pick the augment that completes your plan, not the one that looks strong alone.',
    ja: '単体で強そうなものより、自分のプランを完成させるオーグメントを選ぶ。',
  },
  intro: {
    ar: 'الأوجمنتس بتتقسم اقتصاد / قتال / أيتمات / ريرول. الدرس بيشرح إزاي تختار حسب مرحلتك.',
    en: 'Augments split into economy, combat, items and reroll. This lesson covers how to choose by stage of the game.',
    ja: 'オーグメントは経済・戦闘・アイテム・リロールに分かれる。局面ごとの選び方を説明する。',
  },
  sections: [
    {
      title: { ar: 'حسب الخطة مش حسب التيار', en: 'By plan, not by hype', ja: '流行よりプラン' },
      body: [
        {
          ar: 'لو بتلعب ريرول، فضّل رول وأيتمات. لو فاست 8، فضّل اقتصاد وXP. متاخدش أوجمنت قتال لو هتموت من الجوع.',
          en: 'On reroll, prefer rolls and items. On fast 8, prefer economy and XP. Do not take a combat augment if you are starving on gold.',
          ja: 'リロールならロールとアイテム、Fast 8なら経済とXP。ゴールド不足なのに戦闘オーグメントを取らない。',
        },
      ],
    },
  ],
  mistakes: [
    { ar: 'أوجمنت قتال وانت محتاج اقتصاد.', en: 'Combat augment when you need economy.', ja: '経済が必要なのに戦闘オーグメント。' },
  ],
  related: ['economy', 'rolling', 'items'],
};
