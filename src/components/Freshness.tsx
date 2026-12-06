import { RefreshCw } from 'lucide-react';
import { formatFactDate, siteFacts } from '../data/meta';
import { useI18n } from '../lib/i18n';

type FreshnessSource = 'comps' | 'items' | 'learn' | 'site';

/**
 * The “patch + last updated” strip shown at the top of every page.
 * Dates come from src/data/meta.ts so there is a single place to edit.
 */
export function Freshness({
  source = 'comps',
  className = '',
}: {
  source?: FreshnessSource;
  className?: string;
}) {
  const { t, locale } = useI18n();
  const updated =
    source === 'items'
      ? siteFacts.itemsUpdated
      : source === 'learn'
        ? siteFacts.learnUpdated
        : source === 'site'
          ? siteFacts.siteUpdated
          : siteFacts.compsUpdated;

  return (
    <div className={`freshness ${className}`.trim()}>
      <span className="tag gold">
        <RefreshCw size={11} />
        {t({ ar: 'باتش', en: 'Patch', ja: 'パッチ' })} {siteFacts.patch}
      </span>
      <span className="tag">
        {t({ ar: 'آخر تحديث', en: 'Last updated', ja: '最終更新' })}:{' '}
        <time dateTime={updated} dir="ltr">
          {formatFactDate(updated, locale)}
        </time>
      </span>
    </div>
  );
}
