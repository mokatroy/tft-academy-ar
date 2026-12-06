import metaJson from '../data/meta.json';
import { siteFacts } from '../data/meta';
import patchNotesJson from '../data/patchnotes.json';
import { comps as curatedComps, tierOrder } from '../data/comps';
import { academyComps } from '../data/compsAcademy';
import tierOverridesJson from '../data/tierOverrides.json';
import augmentsJson from '../data/augments.json';
import { set19Champions, set19Traits, set19Items } from './set19';
import type {
  Augment,
  Champion,
  Comp,
  CompUnit,
  Item,
  Localized,
  PatchNotesData,
  Tier,
  Trait,
  TraitEffect,
} from './types';
import { breakpoints } from './format';

/** Set 19 Prismatic Tour champions (live). */
export const champions: Champion[] = set19Champions.map((c) => ({
  id: c.id,
  name: c.name,
  cost: c.cost as Champion['cost'],
  traits: c.traits,
  icon: c.icon,
  ability: {
    name: c.ability.name,
    desc: c.ability.desc,
    variables: [],
  },
  stats: {
    hp: c.stats.hp ?? undefined,
    damage: c.stats.damage ?? undefined,
    attackSpeed: c.stats.attackSpeed ?? undefined,
    armor: c.stats.armor ?? undefined,
    magicResist: c.stats.magicResist ?? undefined,
    range: c.stats.range ?? undefined,
  },
  role: c.role,
}));

/** Set 19 traits. */
export const traits: Trait[] = set19Traits.map((t) => {
  const effects: TraitEffect[] = t.breakpoints.map((bp, i) => ({
    minUnits: bp,
    maxUnits: i + 1 < t.breakpoints.length ? t.breakpoints[i + 1]! - 1 : null,
    style: i + 1,
    variables: {},
  }));
  return {
    id: t.id,
    name: t.name,
    desc: t.desc,
    effects,
  };
});

/** Set 19 components + completed items. */
export const items: Item[] = set19Items.map((it) => ({
  id: it.id,
  name: it.name,
  desc: it.desc,
  icon: it.icon,
  components: [],
  effects: (it.stats ?? {}) as Record<string, number | null | undefined>,
  kind: it.type === 'components' ? 'component' : 'completed',
}));

/** Curated comps plus Academy comps; tierOverrides.json is the live meta source of truth. */
const tierOverrides = tierOverridesJson as Record<string, Tier>;
export const comps: Comp[] = [...curatedComps, ...academyComps].map((comp) => {
  const tier = tierOverrides[comp.slug];
  return tier && tier !== comp.tier ? { ...comp, tier } : comp;
});
export { tierOrder };
export const augments: Augment[] = augmentsJson as Augment[];
const metaBase = metaJson as {
  set: number;
  setName: Localized;
  patch: string;
  updated: Localized;
  source: string;
};

/** Patch/set facts come from the single source (src/data/meta.ts). */
export const meta = {
  ...metaBase,
  set: siteFacts.set as number,
  patch: siteFacts.patch as string,
};
export const patchNotes = patchNotesJson as unknown as PatchNotesData;

export const championMap = new Map(champions.map((champion) => [champion.id, champion]));
/** Traits are keyed by stable id. */
export const traitMap = new Map(traits.map((trait) => [trait.id, trait]));
export const itemMap = new Map(items.map((item) => [item.id, item]));
export const augmentMap = new Map(augments.map((augment) => [augment.id, augment]));
export const compMap = new Map(comps.map((comp) => [comp.slug, comp]));

export function getComp(slug: string | undefined): Comp | undefined {
  return slug ? compMap.get(slug) : undefined;
}

export const tierStyles: Record<Tier, { color: string; glow: string; label: Localized }> = {
  S: {
    color: '#f5c451',
    glow: 'rgba(245,196,81,.35)',
    label: { ar: 'أسطوري', en: 'Legendary', ja: 'レジェンダリー' },
  },
  A: {
    color: '#c084fc',
    glow: 'rgba(192,132,252,.3)',
    label: { ar: 'قوي', en: 'Strong', ja: '強力' },
  },
  B: {
    color: '#38bdf8',
    glow: 'rgba(56,189,248,.28)',
    label: { ar: 'متوازن', en: 'Balanced', ja: 'バランス' },
  },
  C: {
    color: '#94a3b8',
    glow: 'rgba(148,163,184,.22)',
    label: { ar: 'ظرفي', en: 'Situational', ja: '状況次第' },
  },
  X: {
    color: '#f43f5e',
    glow: 'rgba(244,63,94,.3)',
    label: { ar: 'تجنّب', en: 'Avoid', ja: '非推奨' },
  },
};

export const costColors: Record<number, string> = {
  7: '#ff6b9d',
  1: '#9aa4b2',
  2: '#3fbf7f',
  3: '#3b9ae1',
  4: '#b45cf0',
  5: '#f0b232',
};

export function costLabel(cost: number, locale: 'ar' | 'en' | 'ja' = 'en'): string {
  if (locale === 'ar') return `${cost} ${cost === 1 ? 'ذهبة' : 'ذهب'}`;
  if (locale === 'ja') return `${cost} コスト`;
  return `${cost} gold`;
}

export interface CompTrait {
  id: string;
  name: Localized;
  count: number;
  breakpoints: number[];
  active: boolean;
  nextBreakpoint: number | null;
  trait?: Trait;
}

export function compTraits(comp: Pick<Comp, 'units'>): CompTrait[] {
  const counts = new Map<string, number>();
  for (const unit of comp.units) {
    const champion = championMap.get(unit.champion);
    if (!champion) continue;
    for (const traitId of new Set(champion.traits)) {
      counts.set(traitId, (counts.get(traitId) ?? 0) + 1);
    }
  }
  return [...counts.entries()]
    .map(([id, count]) => {
      const trait = traitMap.get(id);
      const steps = trait ? breakpoints(trait) : [];
      const next = steps.find((step) => step > count) ?? null;
      return {
        id,
        name: trait?.name ?? { ar: id, en: id, ja: id },
        count,
        breakpoints: steps,
        active: steps.length > 0 && count >= steps[0],
        nextBreakpoint: next,
        trait,
      };
    })
    .sort((a, b) => {
      if (a.active !== b.active) return a.active ? -1 : 1;
      return b.count - a.count;
    });
}

export function championBuild(championId: string): { items: string[]; comps: Comp[] } {
  const itemCounts = new Map<string, number>();
  const related: Comp[] = [];
  for (const comp of comps) {
    const unit = comp.units.find((entry) => entry.champion === championId);
    if (!unit) continue;
    related.push(comp);
    for (const item of unit.items) itemCounts.set(item, (itemCounts.get(item) ?? 0) + 1);
  }
  return {
    items: [...itemCounts.entries()].sort((a, b) => b[1] - a[1]).map(([id]) => id).slice(0, 3),
    comps: related,
  };
}

export function unitAt(comp: Comp, row: number, col: number): CompUnit | undefined {
  return comp.units.find((unit) => unit.row === row && unit.col === col);
}

export function compPower(comp: Comp): number {
  const weights: Record<Tier, number> = { S: 4, A: 3, B: 2, C: 1, X: 0 };
  return weights[comp.tier];
}

/** Plain-text trait description for tooltips (no HTML / template tags). */
export function formatTraitDescription(trait: Trait, locale: 'ar' | 'en' | 'ja' = 'en'): string {
  const raw = trait.desc[locale] || trait.desc.en || '';
  return raw.split('<').join(' ').split('>').join(' ').trim();
}
