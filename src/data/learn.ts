import type { LearnLesson } from '../lib/types';
import { economy, rolling, leveling } from './learn/part1';
import { items, positioning, augments } from './learn/part2';

/** Order shown on /learn: economy first, then the decisions it feeds. */
export const learnLessons: LearnLesson[] = [economy, rolling, leveling, items, positioning, augments];

export function getLesson(slug: string | undefined): LearnLesson | undefined {
  return learnLessons.find((lesson) => lesson.slug === slug);
}
