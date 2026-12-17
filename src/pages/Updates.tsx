import { useMemo } from 'react';
import type { CSSProperties } from 'react';
import { History } from 'lucide-react';
import { formatFactDate, siteFacts, updates } from '../data/meta';
import type { UpdateEntry, UpdateTag } from '../data/meta';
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

  // The data sync writes its own line so /updates always reflects the last pull.
  const generated = useMemo<UpdateEntry>(() => {
    const date = siteFacts.dataFetchedAt;
    return {
      date,
      tag: 'items',
      title: {
        ar: `آخر سحب من Community Dragon — ${formatFactDate(date, 'ar')}`,
        en: `Last Community Dragon pull — ${formatFactDate(date, 'en')}`,
        ja: `Community Dragonの最終取得 — ${formatFactDate(date, 'ja')}`,
      },
      body: {
        ar: `Snapshot جديد في src/data/generated (سِت ${siteFacts.dataSet}، باتش ${siteFacts.dataPatch}).${siteFacts.dataSetMatched ? '' : ` الـfeed لسه مفيهوش سِت ${siteFacts.set}، فبيانات السِت ${siteFacts.set} التحريرية — أرقام القدرات والإحصاءات — متحدّثة من واجهة TFT Academy العامة (بدون مفتاح) ومش بتتغيّر بالسحب ده.`}`,
        en: `A fresh snapshot in src/data/generated (set ${siteFacts.dataSet}, patch ${siteFacts.dataPatch}).${siteFacts.dataSetMatched ? '' : ` The feed does not serve Set ${siteFacts.set} yet, so the curated Set ${siteFacts.set} data (ability numbers and stats) comes from the public TFT Academy asset API (no key) and is not changed by this pull.`}`,
        ja: `src/data/generated に新しいスナップショット（セット${siteFacts.dataSet}、パッチ${siteFacts.dataPatch}）。${siteFacts.dataSetMatched ? '' : `フィードはまだセット${siteFacts.set}を配信していないため、セット${siteFacts.set}の編集データ（アビリティ数値・ステータス）はTFT Academyの公開アセットAPI（キー不要）から取得しており、この取得では変更されません。`}`,
      },
    };
  }, [locale]);

  const rows = useMemo(
    () => [generated, ...updates].sort((a, b) => b.date.localeCompare(a.date)),
    [generated],
  );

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
