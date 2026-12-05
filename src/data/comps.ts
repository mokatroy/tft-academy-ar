import type { Comp } from '../lib/types';
import { compsPart1 } from './compsPart1';
import { compsPart2 } from './compsPart2';

/** Set 19 Prismatic Tour comps — patch 19.1 starter meta. */
export const comps: Comp[] = [...compsPart1, ...compsPart2];

export const tierOrder: Array<'S' | 'A' | 'B' | 'C' | 'X'> = ['S', 'A', 'B', 'C', 'X'];
