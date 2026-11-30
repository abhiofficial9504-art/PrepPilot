import { UNIQUE_QUESTIONS, Question, leetcodeUrl } from './questions';

export interface CompanyInfo {
  name: string;
  logoColor: string; // tailwind bg class for the badge
  industry: string;
  difficultyFocus: string;
  hiring: string;
}

export const COMPANIES: CompanyInfo[] = [
  { name: 'Amazon', logoColor: 'bg-orange-500', industry: 'E-commerce / Cloud', difficultyFocus: 'Medium (Trees, Arrays, Heap)', hiring: 'SDE I / II — year-round' },
  { name: 'Google', logoColor: 'bg-blue-500', industry: 'Search / Cloud / AI', difficultyFocus: 'Medium-Hard (DP, Graphs)', hiring: 'L3 / L4 — rolling' },
  { name: 'Microsoft', logoColor: 'bg-cyan-600', industry: 'Software / Cloud', difficultyFocus: 'Medium (Trees, Strings, Arrays)', hiring: 'SDE — year-round' },
  { name: 'Adobe', logoColor: 'bg-red-500', industry: 'Creative / Document SaaS', difficultyFocus: 'Medium (Arrays, Strings, DP)', hiring: 'CS1 / CS2 — rolling' },
  { name: 'Flipkart', logoColor: 'bg-yellow-500', industry: 'E-commerce', difficultyFocus: 'Medium (Arrays, Trees, Greedy)', hiring: 'SDE I / II — campus + offcampus' },
  { name: 'TCS', logoColor: 'bg-blue-700', industry: 'IT Services', difficultyFocus: 'Easy-Medium (Arrays, Strings)', hiring: 'Ninja / Digital — campus' },
  { name: 'Infosys', logoColor: 'bg-indigo-600', industry: 'IT Services / Consulting', difficultyFocus: 'Easy-Medium (Arrays, Strings)', hiring: 'Specialist Programmer — campus' },
  { name: 'Accenture', logoColor: 'bg-purple-600', industry: 'IT Consulting', difficultyFocus: 'Easy-Medium (Arrays, Strings, Puzzles)', hiring: 'ASE / Associate — campus' },
  { name: 'Wipro', logoColor: 'bg-emerald-600', industry: 'IT Services', difficultyFocus: 'Easy-Medium (Arrays, Strings)', hiring: 'Elite NTH — campus' },
  { name: 'Cognizant', logoColor: 'bg-blue-500', industry: 'IT Services', difficultyFocus: 'Easy-Medium (Arrays, Strings)', hiring: 'GenC Elevate — campus' },
  { name: 'Deloitte', logoColor: 'bg-green-700', industry: 'Audit / Consulting', difficultyFocus: 'Easy-Medium (Arrays, SQL, Puzzles)', hiring: 'Analyst — campus' },
  { name: 'Goldman Sachs', logoColor: 'bg-amber-600', industry: 'Investment Banking', difficultyFocus: 'Medium-Hard (DP, Arrays, Math)', hiring: 'Analyst / Associate — campus' },
];

export interface CompanyQuestion {
  id: number;
  title: string;
  slug: string;
  url: string;
  difficulty: Question['difficulty'];
  topic: Question['topic'];
  frequency: number; // 1-5 community-reported frequency
  companies: string[];
}

/**
 * Build the company-tagged bank from the question pool's company tags.
 * Company tags are sourced from widely-circulated community-reported interview
 * lists (LeetCode Discuss, GeeksforGeeks company tags, InterviewBit). They are
 * NOT verified by the companies themselves — see disclaimer on the page.
 */
export const COMPANY_QUESTIONS: CompanyQuestion[] = UNIQUE_QUESTIONS.filter(
  (q) => q.companies.length > 0
).map((q) => ({
  id: q.id,
  title: q.title,
  slug: q.slug,
  url: leetcodeUrl(q.slug),
  difficulty: q.difficulty,
  topic: q.topic,
  frequency: q.frequency ?? 3,
  companies: q.companies,
}));

export const COMPANY_DATA_SOURCE = {
  source: 'Community-reported interview tags (LeetCode Discuss, GeeksforGeeks, InterviewBit)',
  lastUpdated: '2026-11-01',
  confidence: 'Unverified — community-sourced, treat as indicative, not official.',
};
