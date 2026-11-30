// Shared types across the store and UI.

export type QuestionStatus =
  | 'Not Started'
  | 'Solved'
  | 'Attempted'
  | 'Needs Revision'
  | 'Understood';

export interface ProgressRow {
  question_id: number;
  status: QuestionStatus;
  notes: string;
  time_complexity: string;
  space_complexity: string;
  solved_at: string | null; // ISO date
}

export type RevisionStatus = 'Pending' | 'Passed' | 'Failed';

export interface RevisionRow {
  id: string;
  question_id: number;
  revision_number: number; // 1, 2, 3
  due_date: string; // ISO date
  status: RevisionStatus;
  completed_at: string | null;
}

export interface ActivityRow {
  activity_date: string; // ISO date
  tasks_completed: number;
}

export interface NoteRow {
  id: string;
  title: string;
  content: string;
  subject: string;
  created_at: string;
  updated_at: string;
}

export interface AptitudeProgressRow {
  question_id: string;
  correct: boolean;
  answered_at: string;
}

export interface MockResultRow {
  id: string;
  test_id: string;
  score: number;
  total: number;
  completed_at: string;
}

export interface SettingsRow {
  id?: string;
  theme: 'dark' | 'light';
  plan_start_date: string | null; // ISO date
  plan_seed: number;
}

export const REVISION_INTERVALS = [1, 7, 21] as const;

export const STATUS_ORDER: QuestionStatus[] = [
  'Not Started',
  'Attempted',
  'Understood',
  'Needs Revision',
  'Solved',
];
