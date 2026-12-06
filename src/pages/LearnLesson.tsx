import { Link, useParams } from 'react-router-dom';
import { AlertTriangle, ArrowLeft, ChevronLeft } from 'lucide-react';
import { getLesson, learnLessons } from '../data/learn';
import type { LearnLesson as LearnLessonType } from '../lib/types';
import { useI18n } from '../lib/i18n';
import { Freshness } from '../components/Freshness';

export function LearnLesson() {
  const { slug } = useParams();
  const { t, localizePath } = useI18n();
  const lesson = getLesson(slug);

  if (!lesson) {
    return (
      <div className="empty-state" style={{ paddingBlock: 80 }}>
        <h1 style={{ fontSize: 26, fontWeight: 900 }}>404</h1>
        <p style={{ marginTop: 6 }}>
          {t({ ar: 'الدرس ده مش موجود.', en: 'That lesson does not exist.', ja: 'そのレッスンは存在しません。' })}
        </p>
        <Link className="btn btn-ghost" to={localizePath('/learn')} style={{ marginTop: 14 }}>
          {t({ ar: 'كل الدروس', en: 'All lessons', ja: 'レッスン一覧' })}
        </Link>
      </div>
    );
  }

  const related = lesson.related
    .map((value) => getLesson(value))
    .filter((value): value is LearnLessonType => Boolean(value));

  return (
    <article className="fade-in learn-article">
      <nav className="breadcrumb" aria-label="Breadcrumb">
        <Link to={localizePath('/learn')}>
          {t({ ar: 'تعلّم', en: 'Learn', ja: '学ぶ' })}
        </Link>
        <ChevronLeft size={12} aria-hidden="true" />
        <span>{t(lesson.title)}</span>
      </nav>

      <Freshness source="learn" />

      <header className="learn-head">
        <h1 className="section-title">{t(lesson.title)}</h1>
        <p className="section-sub">{t(lesson.subtitle)}</p>
      </header>

      <p className="learn-intro">{t(lesson.intro)}</p>

      <nav className="learn-toc" aria-label={t({ ar: 'محتويات الدرس', en: 'Lesson contents', ja: 'レッスンの内容' })}>
        <span className="learn-toc-title">{t({ ar: 'في الدرس', en: 'In this lesson', ja: 'このレッスンの内容' })}</span>
        <ol>
          {lesson.sections.map((section, index) => (
            <li key={index}>
              <a href={`#section-${index + 1}`}>{t(section.title)}</a>
            </li>
          ))}
          <li>
            <a href="#mistakes">{t({ ar: 'أخطاء شائعة', en: 'Common mistakes', ja: 'よくある間違い' })}</a>
          </li>
        </ol>
      </nav>

      {lesson.sections.map((section, index) => (
        <section className="lesson-section" id={`section-${index + 1}`} key={index}>
          <h2>{t(section.title)}</h2>
          {section.body.map((paragraph, paragraphIndex) => (
            <p key={paragraphIndex}>{t(paragraph)}</p>
          ))}
          {section.bullets && section.bullets.length > 0 && (
            <ul className="lesson-bullets">
              {section.bullets.map((bullet, bulletIndex) => (
                <li key={bulletIndex}>{t(bullet)}</li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <section className="lesson-mistakes" id="mistakes">
        <h2>
          <AlertTriangle size={17} aria-hidden="true" />
          {t({ ar: 'أخطاء شائعة', en: 'Common mistakes', ja: 'よくある間違い' })}
        </h2>
        <ul>
          {lesson.mistakes.map((mistake, index) => (
            <li key={index}>{t(mistake)}</li>
          ))}
        </ul>
      </section>

      <div className="lesson-cta">
        <p>
          {t({
            ar: 'طبّق اللي قرأته دلوقتي: افتح الكومبوهات للخطة الكاملة، أو ابنِ بوردك في البيلدر.',
            en: 'Apply it now: open the comps for the full plan, or build your board in the Team Builder.',
            ja: '今すぐ実践：構成ページで完全なプランを確認するか、ビルダーで盤面を組んでみましょう。',
          })}
        </p>
        <div className="lesson-cta-links">
          <Link to={localizePath('/')}>{t({ ar: 'الكومبوهات', en: 'Comps', ja: '構成' })}</Link>
          <Link to={localizePath('/builder')}>{t({ ar: 'منشئ الفريق', en: 'Team Builder', ja: 'チームビルダー' })}</Link>
        </div>
      </div>

      <section className="lesson-related">
        <h2>{t({ ar: 'كمّل من هنا', en: 'Keep going', ja: '続けて学ぶ' })}</h2>
        <div className="lesson-related-grid">
          {related.map((item) => (
            <Link key={item.slug} to={localizePath(`/learn/${item.slug}`)} className="lesson-related-card">
              <span>{t(item.title)}</span>
              <ArrowLeft size={13} className="arrow" aria-hidden="true" />
            </Link>
          ))}
          {learnLessons.length > related.length + 1 && (
            <Link to={localizePath('/learn')} className="lesson-related-card lesson-related-all">
              <span>{t({ ar: 'كل الدروس', en: 'All lessons', ja: 'レッスン一覧' })}</span>
              <ArrowLeft size={13} className="arrow" aria-hidden="true" />
            </Link>
          )}
        </div>
      </section>
    </article>
  );
}
