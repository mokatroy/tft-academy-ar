import type { Comp } from '../lib/types';
import { classical_jhin_thresh } from './comps/classical-jhin-thresh';
import { jazz_jinx_fast8 } from './comps/jazz-jinx-fast8';
import { malzahar_prodigy_reroll } from './comps/malzahar-prodigy-reroll';

/** Set 19 Prismatic Tour comps — restored working subset while full set is rebuilt. */
export const comps: Comp[] = [
  classical_jhin_thresh,
  jazz_jinx_fast8,
  malzahar_prodigy_reroll,
];

export const tierOrder: Array<'S' | 'A' | 'B' | 'C' | 'X'> = ['S', 'A', 'B', 'C', 'X'];
