import { useEffect, useMemo, useState } from 'react';
import { champions, costColors, traitMap } from '../lib/data';
import { useI18n } from '../lib/i18n';

const ROWS = 4;
const COLS = 7;
const MAX_UNITS = 10;
const STORAGE_KEY = 'moka-builder-set18-v1';

type BoardCell = { championId: string } | null;
type BoardState = Record<string, BoardCell>;

function cellKey(row: number, col: number) {
  return `${row},${col}`;
}

function emptyBoard(): BoardState {
  const board: BoardState = {};
  for (let r = 0; r < ROWS; r += 1) {
    for (let c = 0; c < COLS; c += 1) {
      board[cellKey(r, c)] = null;
    }
  }
  return board;
}

function loadBoard(): BoardState {
  if (typeof window === 'undefined') return emptyBoard();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyBoard();
    const parsed = JSON.parse(raw) as BoardState;
    const board = emptyBoard();
    for (const [key, value] of Object.entries(parsed)) {
      if (value && typeof value.championId === 'string') board[key] = value;
    }
    return board;
  } catch {
    return emptyBoard();
  }
}

export function Builder() {
  const { t, locale } = useI18n();
  const [board, setBoard] = useState<BoardState>(() => loadBoard());
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [costFilter, setCostFilter] = useState<number | 'all'>('all');
  const [query, setQuery] = useState('');

  useEffect(() => {
    document.title = `${t({ ar: 'باني الفريق', en: 'Team Builder', ja: 'チームビルダー' })} | MokaTroy`;
  }, [t]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(board));
    } catch {
      /* ignore */
    }
  }, [board]);

  const unitsOnBoard = useMemo(
    () => Object.values(board).filter((cell): cell is { championId: string } => Boolean(cell)),
    [board],
  );
  const unitCount = unitsOnBoard.length;
  const onBoardIds = useMemo(() => new Set(unitsOnBoard.map((u) => u.championId)), [unitsOnBoard]);

  const traitRows = useMemo(() => {
    const counts = new Map<string, number>();
    for (const unit of unitsOnBoard) {
      const champ = champions.find((c) => c.id === unit.championId);
      if (!champ) continue;
      for (const traitId of champ.traits) {
        counts.set(traitId, (counts.get(traitId) ?? 0) + 1);
      }
    }
    return [...counts.entries()]
      .map(([id, count]) => ({
        id,
        count,
        name: traitMap.get(id)?.name ?? { ar: id, en: id, ja: id },
        active: count >= 2,
      }))
      .sort((a, b) => b.count - a.count || t(a.name).localeCompare(t(b.name), locale));
  }, [unitsOnBoard, t, locale]);

  const pool = useMemo(() => {
    const q = query.trim().toLowerCase();
    return champions
      .filter((c) => (costFilter === 'all' ? true : c.cost === costFilter))
      .filter((c) => (q ? `${t(c.name)} ${c.id}`.toLowerCase().includes(q) : true))
      .sort((a, b) => a.cost - b.cost || t(a.name).localeCompare(t(b.name), locale));
  }, [costFilter, query, t, locale]);

  const placeOrRemove = (row: number, col: number) => {
    const key = cellKey(row, col);
    const existing = board[key];
    if (existing) {
      setBoard((prev) => ({ ...prev, [key]: null }));
      return;
    }
    if (!selectedId) return;
    if (unitCount >= MAX_UNITS) return;
    if (onBoardIds.has(selectedId)) return;
    setBoard((prev) => ({ ...prev, [key]: { championId: selectedId } }));
    setSelectedId(null);
  };

  const clearBoard = () => {
    setBoard(emptyBoard());
    setSelectedId(null);
  };

  const costs: Array<number | 'all'> = ['all', 1, 2, 3, 4, 5, 7];

  return (
    <div className="fade-in set18-builder-page">
      <p className="set18-eyebrow">SET 19 · TEAM BUILDER</p>
      <h1 className="set18-page-title">{t({ ar: 'باني الفريق', en: 'Team Builder', ja: 'チームビルダー' })}</h1>
      <p className="set18-page-sub">
        {t({
          ar: 'اختار تشامبيونز وحطهم على البورد — التريتس تتعدّ تلقائيًا',
          en: 'Pick champions and place them on the board — traits update live',
          ja: 'チャンピオンを選んで盤面に配置 — 特性は自動更新',
        })}
      </p>

      <div className="set18-builder-layout">
        <section className="set18-board-wrap">
          <div className="set18-toolbar">
            <span className="set18-count">
              {unitCount} / {MAX_UNITS}
            </span>
            <button type="button" className="set18-btn ghost" onClick={clearBoard}>
              {t({ ar: 'مسح البورد', en: 'Clear board', ja: 'クリア' })}
            </button>
          </div>

          <div className="set18-hex-grid" aria-label={t({ ar: 'لوح اللعب', en: 'Board', ja: '盤面' })}>
            {Array.from({ length: ROWS }, (_, row) => (
              <div key={row} className={`set18-row${row % 2 === 1 ? ' offset' : ''}`}>
                {Array.from({ length: COLS }, (_, col) => {
                  const key = cellKey(row, col);
                  const cell = board[key];
                  const champ = cell ? champions.find((c) => c.id === cell.championId) : null;
                  if (champ) {
                    return (
                      <button
                        type="button"
                        key={key}
                        className="set18-hex filled"
                        title={t(champ.name)}
                        onClick={() => placeOrRemove(row, col)}
                      >
                        <span className="set18-hex-inner">
                          {champ.icon ? <img src={champ.icon} alt={t(champ.name)} loading="lazy" /> : null}
                        </span>
                        <span
                          className="set18-hex-x"
                          onClick={(e) => {
                            e.stopPropagation();
                            placeOrRemove(row, col);
                          }}
                          aria-label={t({ ar: 'حذف', en: 'Remove', ja: '削除' })}
                        >
                          ×
                        </span>
                      </button>
                    );
                  }
                  return (
                    <button
                      type="button"
                      key={key}
                      className="set18-hex empty"
                      onClick={() => placeOrRemove(row, col)}
                      aria-label={`cell ${row},${col}`}
                    >
                      <span className="set18-hex-inner" />
                    </button>
                  );
                })}
              </div>
            ))}
          </div>

          <p className="set18-hint">
            {t({
              ar: 'اضغط على خانة فاضية بعد ما تختار تشامبيون من تحت',
              en: 'Select a champion below, then click an empty hex',
              ja: '下からチャンピオンを選び、空きヘックスをクリック',
            })}
          </p>
        </section>

        <aside className="set18-traits">
          <h2>{t({ ar: 'التريتس', en: 'Traits', ja: '特性' })}</h2>
          <div className="set18-traits-list">
            {traitRows.length === 0 ? (
              <p className="set18-traits-empty">
                {t({
                  ar: 'حط تشامبيونز عشان تظهر التريتس',
                  en: 'Place champions to see traits',
                  ja: 'チャンピオンを置くと特性が表示されます',
                })}
              </p>
            ) : (
              traitRows.map((row) => (
                <div key={row.id} className={`set18-trait-row${row.active ? ' active' : ''}`}>
                  <span className="set18-trait-name">{t(row.name)}</span>
                  <span className="set18-trait-count">{row.count}</span>
                </div>
              ))
            )}
          </div>
        </aside>
      </div>

      <section className="set18-pool">
        <div className="set18-pool-toolbar">
          <div className="set18-cost-tabs">
            {costs.map((cost) => (
              <button
                type="button"
                key={String(cost)}
                className={costFilter === cost ? 'active' : ''}
                data-cost={cost === 'all' ? 'all' : String(cost)}
                onClick={() => setCostFilter(cost)}
                style={
                  cost !== 'all' && costFilter === cost
                    ? { color: costColors[cost], borderColor: `${costColors[cost]}88` }
                    : undefined
                }
              >
                {cost === 'all' ? t({ ar: 'الكل', en: 'All', ja: 'すべて' }) : `${cost}¢`}
              </button>
            ))}
          </div>
          <input
            className="set18-pool-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t({ ar: 'بحث…', en: 'Search…', ja: '検索…' })}
          />
        </div>

        <div className="set18-pool-grid">
          {pool.map((champ) => {
            const onBoard = onBoardIds.has(champ.id);
            const selected = selectedId === champ.id;
            return (
              <button
                type="button"
                key={champ.id}
                className={`set18-pool-champ cost-${champ.cost}${selected ? ' selected' : ''}${onBoard ? ' on-board' : ''}`}
                onClick={() => {
                  if (onBoard) return;
                  setSelectedId((prev) => (prev === champ.id ? null : champ.id));
                }}
                disabled={onBoard}
              >
                {champ.icon ? <img src={champ.icon} alt="" loading="lazy" /> : <span className="set18-pool-fallback" />}
                <span>{t(champ.name)}</span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
