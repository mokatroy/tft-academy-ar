import overridesJson from '../data/generated/overrides.json';
import metaJson from '../data/generated/meta.json';

/**
 * Facts written by `npm run sync:data` (scripts/sync-cdragon.mjs).
 *
 * `metaJson.matched` is true only when Community Dragon serves the same set the
 * site curates. The snapshot stays in src/data/generated/set-current.json as the
 * source of truth; the build only reads the small overrides.json below, so it
 * never needs network access.
 */
export const cdragonMeta = metaJson as {
  source: string;
  patch: string | null;
  gameVersion: string | null;
  setNumber: number;
  siteSet: number;
  matched: boolean;
  fetchedAt: string;
  counts: { champions: number; traits: number; items: number; augments: number };
};

export interface ChampionOverride {
  id: string;
  name: string;
  cost: number | null;
  traits: string[];
  icon: string | null;
}

export interface TraitOverride {
  id: string;
  name: string;
  desc: string;
  breakpoints: number[];
}

export interface ItemOverride {
  id: string;
  name: string;
  icon: string | null;
  desc: string;
}

export interface AugmentOverride {
  id: string;
  name: string;
  desc: string;
  icon: string | null;
  tier: string | null;
}

export interface GeneratedOverrides {
  generatedAt: string;
  matched: boolean;
  champions: { update: ChampionOverride[]; add: ChampionOverride[] };
  traits: { update: TraitOverride[]; add: TraitOverride[] };
  items: { update: ItemOverride[]; add: ItemOverride[] };
  augments: { update: AugmentOverride[]; add: AugmentOverride[] };
}

export const cdragonOverrides = overridesJson as GeneratedOverrides;

/** Snapshot is available for tooling/debugging without being bundled into the app. */
export const CDRAGON_SNAPSHOT_PATH = '/src/data/generated/set-current.json';
