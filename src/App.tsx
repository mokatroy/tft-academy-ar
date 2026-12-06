import { Suspense, lazy } from 'react';
import type { ReactNode } from 'react';
import { BrowserRouter, Link, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HoverTipProvider } from './components/HoverTip';
import { Seo } from './components/Seo';
import { Home } from './pages/Home';
import { I18nProvider, parseLocaleFromPath } from './lib/i18n';
import { useI18n } from './lib/i18n';

// Secondary pages are split into their own chunks so the home page ships less JS.
const CompDetail = lazy(() => import('./pages/CompDetail').then((m) => ({ default: m.CompDetail })));
const Champions = lazy(() => import('./pages/Champions').then((m) => ({ default: m.Champions })));
const Items = lazy(() => import('./pages/Items').then((m) => ({ default: m.Items })));
const Traits = lazy(() => import('./pages/Traits').then((m) => ({ default: m.Traits })));
const Builder = lazy(() => import('./pages/Builder').then((m) => ({ default: m.Builder })));
const Patch = lazy(() => import('./pages/Patch').then((m) => ({ default: m.Patch })));
const Play = lazy(() => import('./pages/Play').then((m) => ({ default: m.Play })));
const Set19 = lazy(() => import('./pages/Set19').then((m) => ({ default: m.Set19 })));
const Updates = lazy(() => import('./pages/Updates').then((m) => ({ default: m.Updates })));
const Learn = lazy(() => import('./pages/Learn').then((m) => ({ default: m.Learn })));
const LearnLesson = lazy(() => import('./pages/LearnLesson').then((m) => ({ default: m.LearnLesson })));

/** Derive the locale from the current URL and provide it to the tree. */
function LocalizedProvider({ children }: { children: ReactNode }) {
  const location = useLocation();
  const { locale } = parseLocaleFromPath(location.pathname);
  return (
    <I18nProvider locale={locale}>
      <Seo />
      {children}
      <HoverTipProvider />
    </I18nProvider>
  );
}

function PageFallback() {
  return (
    <div className="page-fallback" role="status" aria-busy="true">
      <span className="page-fallback-ring" aria-hidden="true" />
    </div>
  );
}

function NotFound() {
  const { t, localizePath } = useI18n();
  return (
    <div className="empty-state" style={{ paddingBlock: 90 }}>
      <h1 style={{ fontSize: 40, fontWeight: 900, color: 'var(--gold-bright)' }}>404</h1>
      <p style={{ marginTop: 6 }}>
        {t({ ar: 'الصفحة التي تبحث عنها غير موجودة.', en: 'The page you are looking for does not exist.', ja: 'お探しのページは存在しません。' })}
      </p>
      <Link className="btn btn-ghost" to={localizePath('/')} style={{ marginTop: 14 }}>
        {t({ ar: 'العودة إلى الرئيسية', en: 'Back to home', ja: 'ホームに戻る' })}
      </Link>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <LocalizedProvider>
        <Suspense fallback={<PageFallback />}>
          <Routes>
            {/* Default (Arabic, no prefix) */}
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="comp/:slug" element={<CompDetail />} />
              <Route path="champions" element={<Champions />} />
              <Route path="items" element={<Items />} />
              <Route path="traits" element={<Traits />} />
              <Route path="builder" element={<Builder />} />
              <Route path="patch" element={<Patch />} />
              <Route path="play" element={<Play />} />
              <Route path="set-19" element={<Set19 />} />
              <Route path="updates" element={<Updates />} />
              <Route path="learn" element={<Learn />} />
              <Route path="learn/:slug" element={<LearnLesson />} />
            </Route>

            {/* English */}
            <Route path="en">
              <Route element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="comp/:slug" element={<CompDetail />} />
                <Route path="champions" element={<Champions />} />
                <Route path="items" element={<Items />} />
                <Route path="traits" element={<Traits />} />
                <Route path="builder" element={<Builder />} />
                <Route path="patch" element={<Patch />} />
                <Route path="play" element={<Play />} />
                <Route path="set-19" element={<Set19 />} />
                <Route path="updates" element={<Updates />} />
                <Route path="learn" element={<Learn />} />
                <Route path="learn/:slug" element={<LearnLesson />} />
              </Route>
            </Route>

            {/* Japanese */}
            <Route path="ja">
              <Route element={<Layout />}>
                <Route index element={<Home />} />
                <Route path="comp/:slug" element={<CompDetail />} />
                <Route path="champions" element={<Champions />} />
                <Route path="items" element={<Items />} />
                <Route path="traits" element={<Traits />} />
                <Route path="builder" element={<Builder />} />
                <Route path="patch" element={<Patch />} />
                <Route path="play" element={<Play />} />
                <Route path="set-19" element={<Set19 />} />
                <Route path="updates" element={<Updates />} />
                <Route path="learn" element={<Learn />} />
                <Route path="learn/:slug" element={<LearnLesson />} />
              </Route>
            </Route>

            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </LocalizedProvider>
    </BrowserRouter>
  );
}
