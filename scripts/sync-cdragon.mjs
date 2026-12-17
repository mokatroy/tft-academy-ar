#!/usr/bin/env node
/**
 * Downloads the current TFT dataset from Community Dragon and writes a compact
 * snapshot into src/data/generated/.
 *
 * Usage: npm run sync:data      (manual only — the build never touches the network)
 *
 * The snapshot is the source of truth for ids, English names, icons and numbers.
 * src/lib/set19.ts merges it into the curated data, so every Arabic/Japanese
 * string and every editorial description already in the repo is kept.
 */
import { mkdir, readFile, rename, writeFile } from 'node:fs/promises';
import path from 'node:path';

const CDRAGON = 'https://raw.communitydragon.org/latest/cdragon/tft/en_us.json';
const CDRAGON_META = 'https://raw.communitydragon.org/latest/content-metadata.json';
const SITE_SET = Number(process.env.TFT_SET ?? 19);
const OUT_DIR = path.join(process.cwd(), 'src', 'data', 'generated');
const SNAPSHOT = path.join(OUT_DIR, 'set-current.json');
const META = path.join(OUT_DIR, 'meta.json');
const OVERRIDES = path.join(OUT_DIR, 'overrides.json');
const CURATED_DIR = path.join(process.cwd(), 'src', 'data');

const ICON_BASE = 'https://raw.communitydragon.org/latest/game/';

function iconUrl(assetPath) {
  if (!assetPath) return null;
  return `${ICON_BASE}${String(assetPath).replace(/\.tex$/i, '.png')}`;
}

function augmentTier(item) {
  const source = `${item?.icon ?? ''} ${item?.apiName ?? ''}`.toLowerCase();
  if (/_iii(\.|_|$)/.test(source) || /prismatic/.test(source)) return 'prismatic';
  if (/_ii(\.|_|$)/.test(source) || /gold|_2(\.|_|$)/.test(source)) return 'gold';
  if (/_i(\.|_|$)/.test(source) || /silver|_1(\.|_|$)/.test(source)) return 'silver';
  return null;
}

async function getJson(url) {
  const response = await fetch(url, {
    headers: { accept: 'application/json', 'user-agent': 'MokaTroy data sync (+https://tftsite-v3.mokatroymonk.workers.dev)' },
    signal: AbortSignal.timeout(45000),
  });
  if (!response.ok) throw new Error(`${url} -> HTTP ${response.status}`);
  return response.json();
}

function pickSet(feed) {
  const available = Object.keys(feed.sets ?? {}).sort((a, b) => Number(a) - Number(b));
  if (!available.length) throw new Error('Community Dragon returned no sets');
  const exact = feed.sets[String(SITE_SET)];
  if (exact) return { key: String(SITE_SET), data: exact, matched: true };
  const key = available[available.length - 1];
  return { key, data: feed.sets[key], matched: false };
}

function buildSnapshot(feed, selected) {
  const setNumber = Number(selected.key);
  const setData =
    Object.values(feed.setData ?? {}).find((entry) => Number(entry?.number) === setNumber) ?? {};

  const itemsByApi = new Map();
  for (const item of feed.items ?? []) {
    if (item?.apiName) itemsByApi.set(item.apiName, item);
  }
  const resolve = (apiName) => itemsByApi.get(apiName) ?? null;

  const champions = (selected.data.champions ?? [])
    .filter((champion) => champion?.apiName)
    .map((champion) => ({
      id: champion.apiName,
      name: champion.name,
      cost: champion.cost ?? null,
      traits: Array.isArray(champion.traits) ? champion.traits : [],
      tileIcon: iconUrl(champion.tileIcon ?? champion.squareIcon ?? champion.icon),
    }));

  const traits = (selected.data.traits ?? [])
    .filter((trait) => trait?.apiName)
    .map((trait) => ({
      id: trait.apiName,
      name: trait.name,
      desc: trait.desc ?? '',
      styles: (trait.effects ?? []).map((effect) => ({
        minUnits: effect.minUnits ?? null,
        maxUnits: effect.maxUnits ?? null,
        style: effect.style ?? 0,
      })),
    }));

  const seenItems = new Set();
  const items = [];
  for (const apiName of setData.items ?? []) {
    if (seenItems.has(apiName)) continue;
    seenItems.add(apiName);
    const item = resolve(apiName);
    if (!item?.name) continue;
    items.push({
      id: apiName,
      name: item.name,
      icon: iconUrl(item.icon),
      desc: item.desc ?? '',
    });
  }

  const seenAugments = new Set();
  const augments = [];
  for (const apiName of setData.augments ?? []) {
    if (seenAugments.has(apiName)) continue;
    seenAugments.add(apiName);
    const augment = resolve(apiName);
    if (!augment?.name) continue;
    augments.push({
      id: apiName,
      name: augment.name,
      desc: augment.desc ?? '',
      tier: augmentTier(augment),
    });
  }

  return {
    source: 'communitydragon',
    sourceUrl: CDRAGON,
    fetchedAt: new Date().toISOString(),
    set: { number: setNumber, key: selected.key, name: selected.data.name ?? null },
    champions,
    traits,
    items,
    augments,
  };
}

async function readJson(file, fallback) {
  try {
    return JSON.parse(await readFile(file, 'utf8'));
  } catch {
    return fallback;
  }
}

/** "TFT19_DA_Elise19" / "DA_18_Elise" -> "elise" */
function normalizeId(id) {
  return String(id ?? '')
    .toLowerCase()
    .replace(/^tft\d+_/, '')
    .replace(/^da_/, '')
    .replace(/^\d+_/, '')
    .replace(/_?\d+$/, '')
    .replace(/[^a-z0-9]/g, '');
}

/**
 * The app only ships the differences, never the whole payload: the snapshot is
 * the archive/source of truth, overrides.json is the small merge patch that the
 * build reads offline. Arabic/Japanese text always stays in the curated files.
 */
function buildOverrides(snapshot, matched, curated) {
  const empty = { champions: { update: [], add: [] }, traits: { update: [], add: [] }, items: { update: [], add: [] }, augments: { update: [], add: [] } };
  if (!matched) return empty;

  const [curatedChampions, curatedTraits, curatedItems, curatedAugments] = curated;
  const overrides = { champions: { update: [], add: [] }, traits: { update: [], add: [] }, items: { update: [], add: [] }, augments: { update: [], add: [] } };

  const match = (curated, keyOf) => {
    const byId = new Map();
    const byNorm = new Map();
    for (const entry of curated) {
      byId.set(String(entry.id), entry);
      const norm = normalizeId(entry.id);
      if (norm && !byNorm.has(norm)) byNorm.set(norm, entry);
    }
    return (feedEntry) => byId.get(feedEntry.id) ?? byNorm.get(normalizeId(feedEntry.id)) ?? null;
  };

  const champFind = match(curatedChampions);
  for (const champion of snapshot.champions) {
    const local = champFind(champion);
    const payload = {
      name: champion.name,
      cost: champion.cost,
      traits: champion.traits,
      icon: champion.tileIcon,
    };
    if (local) overrides.champions.update.push({ id: local.id, ...payload });
    else overrides.champions.add.push({ id: champion.id, ...payload });
  }

  const traitFind = match(curatedTraits);
  for (const trait of snapshot.traits) {
    const local = traitFind(trait);
    const payload = {
      name: trait.name,
      desc: trait.desc,
      breakpoints: [...new Set(trait.styles.map((style) => style.minUnits).filter((value) => typeof value === 'number'))].sort((a, b) => a - b),
    };
    if (local) overrides.traits.update.push({ id: local.id, ...payload });
    else overrides.traits.add.push({ id: trait.id, ...payload });
  }

  const itemFind = match(curatedItems);
  for (const item of snapshot.items) {
    const local = itemFind(item);
    const payload = { name: item.name, icon: item.icon, desc: item.desc };
    if (local) overrides.items.update.push({ id: local.id, ...payload });
    else overrides.items.add.push({ id: item.id, ...payload });
  }

  const augmentFind = match(curatedAugments);
  for (const augment of snapshot.augments) {
    const local = augmentFind(augment);
    const payload = { name: augment.name, desc: augment.desc, icon: null, tier: augment.tier };
    if (local) overrides.augments.update.push({ id: local.id, ...payload });
    else overrides.augments.add.push({ id: augment.id, ...payload });
  }

  return overrides;
}

async function writeAtomic(file, contents) {
  const temp = `${file}.tmp`;
  await writeFile(temp, contents);
  await rename(temp, file);
}

async function main() {
  const [feed, contentMeta, curatedChampions, curatedTraits, curatedItems, curatedAugments] = await Promise.all([
    getJson(CDRAGON),
    getJson(CDRAGON_META),
    readJson(path.join(CURATED_DIR, 'set19.champions.json'), []),
    readJson(path.join(CURATED_DIR, 'set19.traits.json'), []),
    readJson(path.join(CURATED_DIR, 'set19.items.json'), []),
    readJson(path.join(CURATED_DIR, 'augments.json'), []),
  ]);
  if (!feed?.sets) throw new Error('Unexpected payload: no sets object');

  const selected = pickSet(feed);
  const snapshot = buildSnapshot(feed, selected);
  if (!snapshot.champions.length) throw new Error('Snapshot has no champions');
  const overrides = buildOverrides(
    snapshot,
    selected.matched,
    [curatedChampions, curatedTraits, curatedItems, curatedAugments],
  );

  const gameVersion = String(contentMeta?.version ?? '').split('+')[0];
  const meta = {
    source: 'communitydragon',
    patch: gameVersion ? gameVersion.split('.').slice(0, 2).join('.') : null,
    gameVersion: gameVersion || null,
    setNumber: snapshot.set.number,
    siteSet: SITE_SET,
    /** True only when Community Dragon actually serves the set the site curates. */
    matched: selected.matched,
    fetchedAt: snapshot.fetchedAt,
    counts: {
      champions: snapshot.champions.length,
      traits: snapshot.traits.length,
      items: snapshot.items.length,
      augments: snapshot.augments.length,
    },
  };

  await mkdir(OUT_DIR, { recursive: true });
  await writeAtomic(SNAPSHOT, `${JSON.stringify(snapshot, null, 2)}\n`);
  await writeAtomic(
    OVERRIDES,
    `${JSON.stringify(
      {
        generatedAt: meta.fetchedAt,
        matched: meta.matched,
        champions: overrides.champions,
        traits: overrides.traits,
        items: overrides.items,
        augments: overrides.augments,
      },
      null,
      2,
    )}\n`,
  );
  await writeAtomic(META, `${JSON.stringify(meta, null, 2)}\n`);

  console.log(
    `sync:data ok — set ${meta.setNumber}${meta.matched ? '' : ` (site curates set ${SITE_SET})`}, ` +
      `patch ${meta.patch ?? 'unknown'}: ${meta.counts.champions} champions, ${meta.counts.traits} traits, ` +
      `${meta.counts.items} items, ${meta.counts.augments} augments`,
  );
  if (!meta.matched) {
    console.log(
      `  note: the feed has no set ${SITE_SET} yet, so no curated data is replaced. ` +
        'overrides.json stays empty until Community Dragon serves the same set.',
    );
  }
}

main().catch((error) => {
  console.error(`sync:data failed — ${error instanceof Error ? error.message : String(error)}`);
  console.error('Existing snapshot was left untouched.');
  process.exit(1);
});
