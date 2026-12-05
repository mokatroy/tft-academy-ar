import type { Comp } from '../lib/types';
import { classical_jhin_thresh } from './comps/classical-jhin-thresh';
import { jazz_jinx_fast8 } from './comps/jazz-jinx-fast8';
import { choreographer_ahri_fast8 } from './comps/choreographer-ahri-fast8';
import { malzahar_prodigy_reroll } from './comps/malzahar-prodigy-reroll';
import { slayer_viego_reroll } from './comps/slayer-viego-reroll';

/** Set 19 Prismatic Tour comps — working restored set. */
export const comps: Comp[] = [
  classical_jhin_thresh,
  jazz_jinx_fast8,
  choreographer_ahri_fast8,
  malzahar_prodigy_reroll,
  slayer_viego_reroll,
];

export const tierOrder: Array<'S' | 'A' | 'B' | 'C' | 'X'> = ['S', 'A', 'B', 'C', 'X'];
