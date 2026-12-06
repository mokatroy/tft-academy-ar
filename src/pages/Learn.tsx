import { Link } from 'react-router-dom';
import { ArrowLeft, BookOpen, GraduationCap } from 'lucide-react';
import { learnLessons } from '../data/learn';
import { useI18n } from '../lib/i18n';
import { Freshness } from '../components/Freshness';

export function Learn() {
  const { t, localizePath } = useI18n();

  return (
    <div className="fade-in">
      <section className="learn-hero">
        <Freshness source="learn" />
        <h1 className="section-title">
          <GraduationCap size={26} aria-hidden="true" />
          {t({ ar: 'تعلّم TFT', en: 'Learn TFT', ja: 'TFTを学ぶ' })}
        </h1>
        <p className="section-sub">
          {t({
            ar: 'ست دروس بالعربي تشرح الميكانيكس اللي بتفرق فعلاً: الاقتصاد، الرول، الليفلنج، العناصر، البوزيشننج والأوجمنتس — بأمثلة من أرقام اللعبة نفسها، مش نصائح عامة.',
            en: 'Six lessons that explain the mechanics that actually decide games: economy, rolling, levelling, items, positioning and augments — with the game’s own numbers, not generic advice.',
            ja: '勝敗を実際に分ける仕組みを6つのレッスンで解説。経済、リロール、レベリング、アイテム、ポジショニング、オーグメントをゲーム本来の数値で扱います。',
          })}
        </p>
        <div className="learn-hero-meta">
          <span className="tag gold">
            <BookOpen size={11} /> {learnLessons.length} {t({ ar: 'دروس', en: 'lessons', ja: 'レッスン' })}
          </span>
          <span className="tag">{t({ ar: 'بالعربي أولًا', en: 'Arabic first', ja: 'アラビア語が基本' })}</span>
          <span className="tag">{t({ ar: 'بدون أرقام مختلقة', en: 'No made-up numbers', ja: '推測の数値なし' })}</span>
        </div>
      </section>

      <div className="learn-grid">
        {learnLessons.map((lesson, index) => (
          <Link key={lesson.slug} to={localizePath(`/learn/${lesson.slug}`)} className="learn-card">
            <span className="learn-num">{String(index + 1).padStart(2, '0')}</span>
            <h2 className="learn-card-title">{t(lesson.title)}</h2>
            <p className="learn-card-sub">{t(lesson.subtitle)}</p>
            <span className="learn-card-link">
              {t({ ar: 'اقرأ الدرس', en: 'Read the lesson', ja: 'レッスンを読む' })}
              <ArrowLeft size={13} className="arrow" aria-hidden="true" />
            </span>
          </Link>
        ))}
      </div>

      <div className="learn-cta">
        <p>
          {t({
            ar: 'بعد ما تخلص الدروس، طبّق على بورد حقيقي: الكومبوهات فيها خطة ليفل وأيتمات، والبيلدر بيوريك الخواص وهي بتتفعّل.',
            en: 'Once the lessons are done, apply them on a real board: comps include a level plan and items, and the builder shows traits lighting up.',
            ja: 'レッスンの後は実際の盤面で。構成にはレベルプランとアイテム、ビルダーでは特性の発動が確認できます。',
          })}
        </p>
        <div className="learn-cta-links">
          <Link className="btn btn-ghost" to={localizePath('/')}>
            {t({ ar: 'الكومبوهات', en: 'Comps', ja: '構成' })}
          </Link>
          <Link className="btn btn-ghost" to={localizePath('/builder')}>
            {t({ ar: 'منشئ الفريق', en: 'Team Builder', ja: 'チームビルダー' })}
          </Link>
        </div>
      </div>
    </div>
  );
}
