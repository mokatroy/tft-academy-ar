import type { CompGuide } from '../../lib/types';
import { guidesPart1 } from './part1';
import { guidesPart2 } from './part2';
import { guidesPart3 } from './part3';

/** Long-form guides for the curated Set 19 comps, keyed by comp slug. */
export const compGuides: Record<string, CompGuide> = {
  ...guidesPart1,
  ...guidesPart2,
  ...guidesPart3,
};

export function getCompGuide(slug: string | undefined): CompGuide | undefined {
  return slug ? compGuides[slug] : undefined;
}

export { itemNotes } from './itemNotes';
