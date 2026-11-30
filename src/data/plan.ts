import {
  UNIQUE_QUESTIONS,
  Question,
  Topic,
  Difficulty,
  leetcodeUrl,
} from './questions';

export interface DailyAssignment {
  day: number; // 1..60
  date: string; // ISO date the user is scheduled to work on this day (set on first open)
  questionIds: number[]; // 6 question ids: 2 Array, 2 String, 2 other
}

export const TOTAL_DAYS = 60;
export const QUESTIONS_PER_DAY = 6;
export const TOTAL_ASSIGNMENTS = TOTAL_DAYS * QUESTIONS_PER_DAY; // 360

// Split the unique pool into Array, String, and "other" buckets by primary topic.
const arrayQs = UNIQUE_QUESTIONS.filter((q) => q.topic === 'Arrays');
const stringQs = UNIQUE_QUESTIONS.filter((q) => q.topic === 'Strings');
const otherQs = UNIQUE_QUESTIONS.filter(
  (q) => q.topic !== 'Arrays' && q.topic !== 'Strings'
);

// Difficulty profile per phase (what each phase is mostly made of).
type Phase = { start: number; end: number; mix: Difficulty[] };

const PHASES: Phase[] = [
  { start: 1, end: 10, mix: ['Easy', 'Easy', 'Easy', 'Easy', 'Easy', 'Easy'] },
  { start: 11, end: 20, mix: ['Easy', 'Easy', 'Medium', 'Medium', 'Easy', 'Medium'] },
  { start: 21, end: 40, mix: ['Medium', 'Medium', 'Medium', 'Medium', 'Medium', 'Medium'] },
  { start: 41, end: 50, mix: ['Medium', 'Medium', 'Hard', 'Hard', 'Medium', 'Hard'] },
  { start: 51, end: 60, mix: ['Medium', 'Hard', 'Medium', 'Hard', 'Medium', 'Hard'] },
];

function pickByDifficulty(
  pool: Question[],
  difficulty: Difficulty,
  usedIds: Set<number>
): Question | null {
  const candidates = pool.filter(
    (q) => !usedIds.has(q.id) && q.difficulty === difficulty
  );
  if (candidates.length) return candidates[Math.floor(Math.random() * candidates.length)];
  // Fallback: closest harder/easier available question
  const order: Difficulty[] =
    difficulty === 'Easy' ? ['Easy', 'Medium', 'Hard'] : difficulty === 'Medium' ? ['Medium', 'Easy', 'Hard'] : ['Hard', 'Medium', 'Easy'];
  for (const d of order) {
    const c = pool.filter((q) => !usedIds.has(q.id) && q.difficulty === d);
    if (c.length) return c[Math.floor(Math.random() * c.length)];
  }
  return null;
}

/**
 * Deterministically build the 60-day plan.
 * Uses a seeded RNG so the plan is stable across reloads for a given user
 * (seeded by a provided start date). Each day: 2 Array + 2 String + 2 other,
 * with difficulty progressing by phase. 360 total assignments.
 */
export function buildPlan(seed: number): DailyAssignment[] {
  // Mulberry32 seeded RNG
  let s = seed >>> 0;
  const rand = () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
  const pick = (pool: Question[], difficulty: Difficulty, usedIds: Set<number>) => {
    const candidates = pool.filter((q) => !usedIds.has(q.id) && q.difficulty === difficulty);
    const list = candidates.length ? candidates : pool.filter((q) => !usedIds.has(q.id));
    if (!list.length) return null;
    return list[Math.floor(rand() * list.length)];
  };

  const used = new Set<number>();
  const plan: DailyAssignment[] = [];

  for (let day = 1; day <= TOTAL_DAYS; day++) {
    const phase = PHASES.find((p) => day >= p.start && day <= p.end)!;
    const ids: number[] = [];
    const mix = phase.mix;

    // 2 Array (positions 0,1), 2 String (positions 2,3), 2 other (positions 4,5)
    for (let i = 0; i < 6; i++) {
      const pool = i < 2 ? arrayQs : i < 4 ? stringQs : otherQs;
      const difficulty = mix[i];
      const q = pick(pool, difficulty, used) ?? pick(pool, 'Easy', used);
      if (q) {
        ids.push(q.id);
        used.add(q.id);
      }
    }
    plan.push({ day, date: '', questionIds: ids });
  }
  return plan;
}

export const topicColor: Record<Topic, string> = {
  Arrays: 'bg-sky-500/15 text-sky-600 dark:text-sky-300',
  Strings: 'bg-violet-500/15 text-violet-600 dark:text-violet-300',
  'Hash Maps': 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300',
  'Two Pointers': 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-300',
  'Sliding Window': 'bg-teal-500/15 text-teal-600 dark:text-teal-300',
  'Prefix Sum': 'bg-lime-500/15 text-lime-600 dark:text-lime-300',
  'Binary Search': 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-300',
  Sorting: 'bg-orange-500/15 text-orange-600 dark:text-orange-300',
  Stack: 'bg-amber-500/15 text-amber-600 dark:text-amber-300',
  Queue: 'bg-yellow-500/15 text-yellow-600 dark:text-yellow-300',
  'Linked Lists': 'bg-rose-500/15 text-rose-600 dark:text-rose-300',
  Trees: 'bg-green-500/15 text-green-600 dark:text-green-300',
  Graphs: 'bg-blue-500/15 text-blue-600 dark:text-blue-300',
  Recursion: 'bg-fuchsia-500/15 text-fuchsia-600 dark:text-fuchsia-300',
  Backtracking: 'bg-pink-500/15 text-pink-600 dark:text-pink-300',
  Greedy: 'bg-red-500/15 text-red-600 dark:text-red-300',
  'Dynamic Programming': 'bg-purple-500/15 text-purple-600 dark:text-purple-300',
};

export const difficultyColor: Record<Difficulty, string> = {
  Easy: 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 ring-emerald-500/25',
  Medium: 'bg-amber-500/15 text-amber-600 dark:text-amber-300 ring-amber-500/25',
  Hard: 'bg-rose-500/15 text-rose-600 dark:text-rose-300 ring-rose-500/25',
};

export { leetcodeUrl };
