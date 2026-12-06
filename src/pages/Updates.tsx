import { useMemo } from 'react';
import type { CSSProperties } from 'react';
import { History } from 'lucide-react';
import { formatFactDate, updates } from '../data/meta';
import type { UpdateTag } from '../data/meta';
import type { Localized } from '../lib/types';
import { useI18n } from '../lib/i18n';
import { Freshness } from '../components/Freshness';

const TAG_LABEL: Record<UpdateTag, Localized> = {
  comps: { ar: 'كومب', en: 'Comps', ja: '構成' },
  items: { ar: 'أيتمات', en: 'Items', ja: 'アイテム' },
  augments: { ar: 'أوجمنتس', en: 'Augments', ja: 'オーグメント' },
  learn: { ar: 'تعلّم', en: 'Learn', ja: '学ぶ' },
  tool: { ar: 'أداة', en: 'Tool', ja: 'ツール' },
  site: { ar: 'موقع', en: 'Site', ja: 'サイト' },
};

const TAG_COLOR: Record<UpdateTag, string> = {
  comps: '#f5c451',
  items: '#21cbb8',
  augments: '#c084fc',
  learn: '#7dd3a7',
  tool: '#38bdf8',
  site: '#93a1b8',
};

export function Updates() {
  const { t, locale } = useI18n();
  const rows = useMemo(() => [...updates].sort((a, b) => b.date.localeCompare(a.date)), []);

  return (
    <div className="fade-in">
      <div className="section-head">
        <div>
          <Freshness source="site" />
          <h1 className="section-title" style={{ marginTop: 8 }}>
            {t({ ar: 'التحديثات', en: 'Updates', ja: 'アップデート' })}
          </h1>
          <p className="section-sub">
            {t({
              ar: 'كل اللي اتغيّر في الموقع، من الأحدث للأقدم — الكومبوهات، البيانات، الأدوات والإصلاحات.',
              en: 'Everything that changed on the site, newest first — comps, data, tools and fixes.',
              ja: 'サイトの変更履歴を新しい順に。構成・データ・ツール・修正。',
            })}
          </p>
        </div>
      </div>

      <ol className="updates-list">
        {rows.map((entry, index) => (
          <li
            className="update-row"
            key={`${entry.date}-${entry.tag}-${index}`}
            style={{ '--update-color': TAG_COLOR[entry.tag] } as CSSProperties}
          >
            <div className="update-side">
              <time dateTime={entry.date} dir="ltr">
                {formatFactDate(entry.date, locale)}
              </time>
              <span className="update-tag">
                <History size={10} />
                {t(TAG_LABEL[entry.tag])}
              </span>
            </div>
            <div className="update-body">
              <h2 className="update-title">{t(entry.title)}</h2>
              <p className="update-text">{t(entry.body)}</p>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
