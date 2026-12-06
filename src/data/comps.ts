import type { Comp } from '../lib/types';
import { classical_jhin_thresh } from './comps/classical-jhin-thresh';
import { jazz_jinx_fast8 } from './comps/jazz-jinx-fast8';
import { choreographer_ahri_fast8 } from './comps/choreographer-ahri-fast8';
import { malzahar_prodigy_reroll } from './comps/malzahar-prodigy-reroll';
import { slayer_viego_reroll } from './comps/slayer-viego-reroll';
import { hyperpop_kobuko_reroll } from './comps/hyperpop-kobuko-reroll';
import { kda_neeko_hyperroll } from './comps/kda-neeko-hyperroll';
import { encore_ezreal_lucian } from './comps/encore-ezreal-lucian';
import { ionic_spark_jinx_gwen } from './comps/ionic-spark-jinx-gwen';
import { draven_viego_trickshot } from './comps/draven-viego-trickshot';
import { jazz_zeri_vlad } from './comps/jazz-zeri-vlad';
import { bodyguard_renata_jax } from './comps/bodyguard-renata-jax';

/** Set 19 Prismatic Tour comps — full S + A meta. */
export const comps: Comp[] = [
  classical_jhin_thresh,
  jazz_jinx_fast8,
  choreographer_ahri_fast8,
  malzahar_prodigy_reroll,
  slayer_viego_reroll,
  hyperpop_kobuko_reroll,
  kda_neeko_hyperroll,
  encore_ezreal_lucian,
  ionic_spark_jinx_gwen,
  draven_viego_trickshot,
  jazz_zeri_vlad,
  bodyguard_renata_jax,
];

export const tierOrder: Array<'S' | 'A' | 'B' | 'C' | 'X'> = ['S', 'A', 'B', 'C', 'X'];
