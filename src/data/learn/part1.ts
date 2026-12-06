import type { LearnLesson } from '../../lib/types';
import { LESSON_TITLES } from './meta';

export const economy: LearnLesson = {
  slug: 'economy',
  title: LESSON_TITLES.economy,
  subtitle: {
    ar: 'الإنترست والستريك هما اللي بيبنوا جولدك — مش الحظ.',
    en: 'Interest and streaks build your gold — not luck.',
    ja: 'ゴールドは利息と連勝・連敗で作る。運ではない。',
  },
  intro: {
    ar: 'الاقتصاد في TFT مش معقّد، بس أغلب الناس بتتجاهله لحد ما تموت. القاعدة الأساسية: كل 10 دهب فوق 0 بتديك 1 إنترست في نهاية الجولة (حد أقصى 5). الستريك (فوز أو خسارة متتالية) بيضيف جولد كمان. الدرس ده بيشرح الأرقام من اللعبة نفسها.',
    en: 'TFT economy is simple, but most players ignore it until they die. The core rule: every 10 gold above 0 gives 1 interest at round end (cap 5). Streaks (win or loss) add more gold. This lesson uses the game’s own numbers.',
    ja: 'TFTの経済は単純だが、多くの人が死ぬまで無視する。基本：所持金が10増えるごとにラウンド終了時に利息1（上限5）。連勝・連敗でも追加ゴールド。ゲーム本来の数値で説明する。',
  },
  sections: [
    {
      title: { ar: 'الإنترست: 10 دهب = 1', en: 'Interest: 10 gold = 1', ja: '利息：10ゴールド＝1' },
      body: [
        {
          ar: 'في نهاية كل جولة، بتاخد 1 دهب إنترست لكل 10 دهب معاك، بحد أقصى 5 (يعني من 50 دهب فوق). ده مش بونص اختياري — ده أساس كل جيم مستقر.',
          en: 'At the end of every round you get 1 gold interest per 10 gold you hold, capped at 5 (from 50 gold up). This is not optional bonus — it is the base of every stable game.',
          ja: '毎ラウンド終了時、所持10ゴールドごとに利息1（上限5＝50以上）。任意のボーナスではなく、安定したゲームの土台。',
        },
      ],
      bullets: [
        { ar: '50 دهب = 5 إنترست كل جولة.', en: '50 gold = 5 interest every round.', ja: '50ゴールド＝毎ラウンド利息5。' },
        { ar: 'لو نزلت تحت 50، الإنترست بينقص فورًا.', en: 'Drop under 50 and interest falls immediately.', ja: '50を切ると利息はすぐ減る。' },
      ],
    },
    {
      title: { ar: 'الستريك: فوز أو خسارة', en: 'Streaks: win or loss', ja: '連勝・連敗' },
      body: [
        {
          ar: 'ستريك الفوز والخسارة بيدوا نفس جدول الجولد تقريبًا. 2 ستريك = +1، 3 = +1، 4 = +2، 5+ = +3. المهم متكسرش الستريك عشان 2 دهب زيادة في جولة وحيدة.',
          en: 'Win and loss streaks use roughly the same gold table. 2 streak = +1, 3 = +1, 4 = +2, 5+ = +3. Do not break a streak for two extra gold in one round.',
          ja: '連勝と連敗はほぼ同じゴールド表。2＝+1、3＝+1、4＝+2、5以上＝+3。1ラウンドの+2のためにストリークを切らない。',
        },
      ],
    },
  ],
  mistakes: [
    { ar: 'صرف كل الجولد بدري من غير ما توصل 50.', en: 'Spending all gold early before hitting 50.', ja: '50に届く前に全部使う。' },
    { ar: 'كسر ستريك قوي عشان وحدة مش ضرورية.', en: 'Breaking a strong streak for a unit you do not need.', ja: '不要なユニットのために強いストリークを切る。' },
  ],
  related: ['rolling', 'leveling', 'augments'],
};

export const rolling: LearnLesson = {
  slug: 'rolling',
  title: LESSON_TITLES.rolling,
  subtitle: {
    ar: 'رول داون قوي ولا سلو رول — حسب الكومب والمستوى.',
    en: 'Hard roll-down or slow roll — it depends on the comp and level.',
    ja: 'ハードロールかスローロールか。構成とレベル次第。',
  },
  intro: {
    ar: 'الرول مش عشوائي: كل مستوى ليه نسب ظهور مختلفة للتكاليف. الدرس بيلخص إمتى تعمل رول داون كامل وإمتى تفضل سلو رول.',
    en: 'Rolling is not random noise: each level has different cost odds. This lesson summarizes when to full roll-down and when to slow roll.',
    ja: 'リロールは無秩序ではない。レベルごとにコスト出現率が違う。フルロールとスローロールの使い分けを整理する。',
  },
  sections: [
    {
      title: { ar: 'رول داون vs سلو رول', en: 'Roll-down vs slow roll', ja: 'ロールダウンとスローロール' },
      body: [
        {
          ar: 'الرول داون: تنزل لجولد منخفض وترول لحد ما تلم وحداتك. مناسب للكومب اللي محتاجة 2★ أو 3★ بدري. السلو رول: تفضل فوق 50 وترول زيادة الجولد بس — مناسب لـ2-cost و3-cost ريرول.',
          en: 'Roll-down: drop low on gold and roll until you hit your units. Fits comps that need early 2★ or 3★. Slow roll: stay above 50 and only roll excess gold — fits 2-cost and 3-cost rerolls.',
          ja: 'ロールダウン：ゴールドを下げて必要ユニットが揃うまで回す。早い2★/3★が要る構成向け。スローロール：50以上を維持し余剰だけ回す。2コスト・3コストリロール向け。',
        },
      ],
    },
  ],
  mistakes: [
    { ar: 'رول داون من غير ما تعرف إيه الوحدات اللي بتدور عليها.', en: 'Full rolling without knowing which units you need.', ja: '必要なユニットが分からないままフルロール。' },
    { ar: 'سلو رول على 4-cost — النسب وحشة قبل ليفل 8.', en: 'Slow rolling 4-costs — odds are bad before level 8.', ja: '4コストをスローロール。レベル8前は出現率が悪い。' },
  ],
  related: ['economy', 'leveling', 'items'],
};

export const leveling: LearnLesson = {
  slug: 'leveling',
  title: LESSON_TITLES.leveling,
  subtitle: {
    ar: 'منحنى الـXP: إمتى تشتري ليفل وإمتى تستنى.',
    en: 'The XP curve: when to buy levels and when to wait.',
    ja: 'XPカーブ：レベルをいつ買うか、いつ待つか。',
  },
  intro: {
    ar: 'كل ليفل ليه تكلفة XP ثابتة. شراء XP بـ4 دهب بيوصلّك أسرع للبورد الأكبر، بس بيقطع من رول جولدك. الدرس بيوضح المنحنى العملي.',
    en: 'Each level has a fixed XP cost. Buying XP for 4 gold gets you to a bigger board faster, but cuts into roll gold. This lesson covers the practical curve.',
    ja: '各レベルに固定のXPコストがある。4ゴールドでXPを買うと盤面は早く広がるが、リロール用ゴールドが減る。実務的なカーブを説明する。',
  },
  sections: [
    {
      title: { ar: 'إمتى تدفع ليفل', en: 'When to push levels', ja: 'レベルを上げるタイミング' },
      body: [
        {
          ar: 'فاست 8/9 بتدفع ليفل بدري عشان نسب الـ4-cost و5-cost. الريرول بيفضل على 5–7 لحد ما يلم 3★. متشتريش XP كل جولة لو محتاج ترول.',
          en: 'Fast 8/9 buys levels early for 4-cost and 5-cost odds. Reroll stays on 5–7 until 3★s are done. Do not buy XP every round if you still need to roll.',
          ja: 'Fast 8/9は4・5コストの出現率のために早めにレベルを買う。リロールは3★が揃うまで5～7に留まる。リロールが必要なら毎ラウンドXPを買わない。',
        },
      ],
    },
  ],
  mistakes: [
    { ar: 'شراء XP كل جولة وانت محتاج ترول.', en: 'Buying XP every round when your roll needed gold.', ja: 'リロール用ゴールドが必要なのに毎ラウンドXPを買う。' },
  ],
  related: ['economy', 'rolling', 'augments'],
};
