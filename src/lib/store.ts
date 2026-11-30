import { useCallback, useEffect, useRef, useState } from 'react';
import { supabase, supabaseEnabled } from './supabase';
import { buildPlan, TOTAL_DAYS } from '@/data/plan';
import {
  ActivityRow,
  AptitudeProgressRow,
  MockResultRow,
  NoteRow,
  ProgressRow,
  QuestionStatus,
  RevisionRow,
  RevisionStatus,
  REVISION_INTERVALS,
  SettingsRow,
} from './types';
import { addDaysISO, todayISO } from './date';

const LS_KEY = 'preppilot_state_v1';

interface LSState {
  settings: SettingsRow;
  progress: ProgressRow[];
  revisions: RevisionRow[];
  activity: ActivityRow[];
  notes: NoteRow[];
  aptitude: AptitudeProgressRow[];
  mockResults: MockResultRow[];
}

const defaultSettings: SettingsRow = {
  theme: 'dark',
  plan_start_date: null,
  plan_seed: 42,
};

const emptyState: LSState = {
  settings: defaultSettings,
  progress: [],
  revisions: [],
  activity: [],
  notes: [],
  aptitude: [],
  mockResults: [],
};

function loadLS(): LSState {
  try {
    const raw = localStorage.getItem(LS_KEY);
    if (!raw) return emptyState;
    const parsed = JSON.parse(raw) as Partial<LSState>;
    return { ...emptyState, ...parsed, settings: { ...defaultSettings, ...parsed.settings } };
  } catch {
    return emptyState;
  }
}

function saveLS(state: LSState) {
  try {
    localStorage.setItem(LS_KEY, JSON.stringify(state));
  } catch {
    /* ignore quota errors */
  }
}

// ---------- Supabase <-> local row adapters ----------
type SbProgress = Omit<ProgressRow, 'solved_at'> & { solved_at: string | null; updated_at?: string };
type SbRevision = RevisionRow;
type SbActivity = Omit<ActivityRow, 'activity_date'> & { activity_date: string };
type SbNote = NoteRow;
type SbAptitude = AptitudeProgressRow;
type SbMock = MockResultRow;
type SbSettings = SettingsRow & { id?: string; updated_at?: string };

export function useStore() {
  const [state, setState] = useState<LSState>(emptyState);
  const [loading, setLoading] = useState(true);
  const [syncedWithSupabase, setSynced] = useState(false);
  const stateRef = useRef(state);
  stateRef.current = state;

  // ---- Initial load: localStorage first (instant), then Supabase if available ----
  useEffect(() => {
    let cancelled = false;
    const ls = loadLS();
    if (!cancelled) setState(ls);

    if (!supabaseEnabled) {
      setLoading(false);
      return;
    }

    (async () => {
      try {
        const supa = supabase!;
        const [s, p, r, a, n, ap, mr] = await Promise.all([
          supa.from('app_settings').select('*').maybeSingle(),
          supa.from('question_progress').select('*'),
          supa.from('revision_schedule').select('*'),
          supa.from('daily_activity').select('*'),
          supa.from('personal_notes').select('*'),
          supa.from('aptitude_progress').select('*'),
          supa.from('mock_test_results').select('*'),
        ]);

        const settings: SettingsRow = {
          theme: (s.data?.theme as 'dark' | 'light') || ls.settings.theme,
          plan_start_date: s.data?.plan_start_date ?? ls.settings.plan_start_date,
          plan_seed: s.data?.plan_seed ?? ls.settings.plan_seed,
          id: s.data?.id,
        };

        const progress: ProgressRow[] = (p.data as SbProgress[] | null)?.map((x) => ({
          question_id: x.question_id,
          status: x.status as QuestionStatus,
          notes: x.notes ?? '',
          time_complexity: x.time_complexity ?? '',
          space_complexity: x.space_complexity ?? '',
          solved_at: x.solved_at,
        })) ?? [];

        const revisions: RevisionRow[] = (r.data as SbRevision[] | null)?.map((x) => ({
          id: x.id,
          question_id: x.question_id,
          revision_number: x.revision_number,
          due_date: x.due_date,
          status: x.status as RevisionStatus,
          completed_at: x.completed_at,
        })) ?? [];

        const activity: ActivityRow[] = (a.data as SbActivity[] | null)?.map((x) => ({
          activity_date: x.activity_date,
          tasks_completed: x.tasks_completed,
        })) ?? [];

        const notes: NoteRow[] = (n.data as SbNote[] | null)?.map((x) => ({
          id: x.id,
          title: x.title,
          content: x.content ?? '',
          subject: x.subject ?? 'General',
          created_at: x.created_at,
          updated_at: x.updated_at,
        })) ?? [];

        const aptitude: AptitudeProgressRow[] = (ap.data as SbAptitude[] | null)?.map((x) => ({
          question_id: x.question_id,
          correct: x.correct,
          answered_at: x.answered_at,
        })) ?? [];

        const mockResults: MockResultRow[] = (mr.data as SbMock[] | null)?.map((x) => ({
          id: x.id,
          test_id: x.test_id,
          score: x.score,
          total: x.total,
          completed_at: x.completed_at,
        })) ?? [];

        if (cancelled) return;
        const merged: LSState = {
          // Supabase is source of truth, but keep LS seed if Supabase empty
          settings: settings.plan_start_date ? settings : { ...settings, plan_start_date: ls.settings.plan_start_date },
          progress: progress.length ? progress : ls.progress,
          revisions: revisions.length ? revisions : ls.revisions,
          activity: activity.length ? activity : ls.activity,
          notes: notes.length ? notes : ls.notes,
          aptitude: aptitude.length ? aptitude : ls.aptitude,
          mockResults: mockResults.length ? mockResults : ls.mockResults,
        };
        setState(merged);
        saveLS(merged);
        setSynced(true);
      } catch (e) {
        console.warn('Supabase load failed, using local data', e);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  // Persist to localStorage on every change
  useEffect(() => {
    saveLS(state);
  }, [state]);

  // ---------- helpers ----------
  const plan = state.settings.plan_start_date
    ? buildPlan(state.settings.plan_seed)
    : [];

  const ensurePlanStart = useCallback((): string => {
    if (stateRef.current.settings.plan_start_date) return stateRef.current.settings.plan_start_date;
    const today = todayISO();
    updateSettings({ plan_start_date: today });
    return today;
  }, []);

  // ---------- settings ----------
  const updateSettings = useCallback((patch: Partial<SettingsRow>) => {
    setState((s) => ({ ...s, settings: { ...s.settings, ...patch } }));
    if (supabaseEnabled && supabase) {
      const row = { ...stateRef.current.settings, ...patch };
      supabase
        .from('app_settings')
        .upsert({
          id: stateRef.current.settings.id,
          theme: row.theme,
          plan_start_date: row.plan_start_date,
          plan_seed: row.plan_seed,
          updated_at: new Date().toISOString(),
        })
        .then(({ data }) => {
          if (data?.id) setState((s) => ({ ...s, settings: { ...s.settings, id: data.id } }));
        })
        .catch(() => {});
    }
  }, []);

  // ---------- progress ----------
  const setProgress = useCallback((questionId: number, patch: Partial<ProgressRow>) => {
    setState((s) => {
      const existing = s.progress.find((p) => p.question_id === questionId);
      const merged: ProgressRow = {
        question_id: questionId,
        status: patch.status ?? existing?.status ?? 'Not Started',
        notes: patch.notes ?? existing?.notes ?? '',
        time_complexity: patch.time_complexity ?? existing?.time_complexity ?? '',
        space_complexity: patch.space_complexity ?? existing?.space_complexity ?? '',
        solved_at: patch.solved_at !== undefined ? patch.solved_at : existing?.solved_at ?? null,
      };
      const next = [...s.progress.filter((p) => p.question_id !== questionId), merged];
      return { ...s, progress: next };
    });
    if (supabaseEnabled && supabase) {
      const existing = stateRef.current.progress.find((p) => p.question_id === questionId);
      const row = {
        question_id: questionId,
        status: patch.status ?? existing?.status ?? 'Not Started',
        notes: patch.notes ?? existing?.notes ?? '',
        time_complexity: patch.time_complexity ?? existing?.time_complexity ?? '',
        space_complexity: patch.space_complexity ?? existing?.space_complexity ?? '',
        solved_at: patch.solved_at !== undefined ? patch.solved_at : existing?.solved_at ?? null,
        updated_at: new Date().toISOString(),
      };
      supabase.from('question_progress').upsert(row).eq('question_id', questionId).then().catch(() => {});
    }
  }, []);

  // ---------- revision scheduling ----------
  // When a question is marked Solved, schedule 3 revisions at +1/+7/+21 days.
  const scheduleRevisions = useCallback((questionId: number, solvedDate: string) => {
    setState((s) => {
      const next = [...s.revisions];
      REVISION_INTERVALS.forEach((days, i) => {
        const revNum = i + 1;
        if (!next.find((r) => r.question_id === questionId && r.revision_number === revNum)) {
          next.push({
            id: crypto.randomUUID(),
            question_id: questionId,
            revision_number: revNum,
            due_date: addDaysISO(solvedDate, days),
            status: 'Pending',
            completed_at: null,
          });
        }
      });
      return { ...s, revisions: next };
    });
    if (supabaseEnabled && supabase) {
      REVISION_INTERVALS.forEach((days, i) => {
        const revNum = i + 1;
        const row = {
          question_id: questionId,
          revision_number: revNum,
          due_date: addDaysISO(solvedDate, days),
          status: 'Pending' as const,
          completed_at: null,
        };
        supabase.from('revision_schedule').upsert(row).eq('question_id', questionId).eq('revision_number', revNum).then().catch(() => {});
      });
    }
  }, []);

  const markSolved = useCallback((questionId: number) => {
    const today = todayISO();
    setProgress(questionId, { status: 'Solved', solved_at: today });
    scheduleRevisions(questionId, today);
    recordActivity(1);
  }, [setProgress, scheduleRevisions]);

  const setStatus = useCallback((questionId: number, status: QuestionStatus) => {
    if (status === 'Solved') {
      markSolved(questionId);
    } else {
      setProgress(questionId, { status });
      recordActivity(1);
    }
  }, [markSolved, setProgress]);

  const setRevisionResult = useCallback((questionId: number, revNum: number, result: RevisionStatus) => {
    const today = todayISO();
    setState((s) => {
      const next = s.revisions.map((r) =>
        r.question_id === questionId && r.revision_number === revNum
          ? { ...r, status: result, completed_at: today }
          : r
      );
      // If failed, schedule a fresh revision 1 day out (re-learn), preserving history.
      if (result === 'Failed') {
        const exists = next.find(
          (r) => r.question_id === questionId && r.due_date === addDaysISO(today, 1) && r.status === 'Pending'
        );
        if (!exists) {
          next.push({
            id: crypto.randomUUID(),
            question_id: questionId,
            revision_number: revNum + 10, // marker for re-scheduled retry
            due_date: addDaysISO(today, 1),
            status: 'Pending',
            completed_at: null,
          });
        }
      }
      return { ...s, revisions: next };
    });
    if (supabaseEnabled && supabase) {
      supabase
        .from('revision_schedule')
        .update({ status: result, completed_at: today })
        .eq('question_id', questionId)
        .eq('revision_number', revNum)
        .then()
        .catch(() => {});
    }
    recordActivity(1);
  }, []);

  // ---------- activity / streak ----------
  const recordActivity = useCallback((tasks = 1) => {
    const today = todayISO();
    setState((s) => {
      const existing = s.activity.find((a) => a.activity_date === today);
      const next = existing
        ? s.activity.map((a) => (a.activity_date === today ? { ...a, tasks_completed: a.tasks_completed + tasks } : a))
        : [...s.activity, { activity_date: today, tasks_completed: tasks }];
      return { ...s, activity: next };
    });
    if (supabaseEnabled && supabase) {
      const existing = stateRef.current.activity.find((a) => a.activity_date === today);
      if (existing) {
        supabase.from('daily_activity').update({ tasks_completed: existing.tasks_completed + tasks, updated_at: new Date().toISOString() }).eq('activity_date', today).then().catch(() => {});
      } else {
        supabase.from('daily_activity').insert({ activity_date: today, tasks_completed: tasks }).then().catch(() => {});
      }
    }
  }, []);

  // ---------- notes ----------
  const saveNote = useCallback((note: Partial<NoteRow> & { title: string }) => {
    const now = new Date().toISOString();
    if (note.id) {
      setState((s) => ({
        ...s,
        notes: s.notes.map((n) => (n.id === note.id ? { ...n, ...note, updated_at: now } as NoteRow : n)),
      }));
      if (supabaseEnabled && supabase) {
        supabase.from('personal_notes').update({ title: note.title, content: note.content, subject: note.subject, updated_at: now }).eq('id', note.id).then().catch(() => {});
      }
    } else {
      const newNote: NoteRow = {
        id: crypto.randomUUID(),
        title: note.title,
        content: note.content ?? '',
        subject: note.subject ?? 'General',
        created_at: now,
        updated_at: now,
      };
      setState((s) => ({ ...s, notes: [newNote, ...s.notes] }));
      if (supabaseEnabled && supabase) {
        supabase.from('personal_notes').insert({ id: newNote.id, title: newNote.title, content: newNote.content, subject: newNote.subject }).then().catch(() => {});
      }
    }
  }, []);

  const deleteNote = useCallback((id: string) => {
    setState((s) => ({ ...s, notes: s.notes.filter((n) => n.id !== id) }));
    if (supabaseEnabled && supabase) supabase.from('personal_notes').delete().eq('id', id).then().catch(() => {});
  }, []);

  // ---------- aptitude ----------
  const recordAptitude = useCallback((questionId: string, correct: boolean) => {
    const now = new Date().toISOString();
    setState((s) => {
      const exists = s.aptitude.find((a) => a.question_id === questionId);
      const next = exists
        ? s.aptitude.map((a) => (a.question_id === questionId ? { ...a, correct, answered_at: now } : a))
        : [...s.aptitude, { question_id: questionId, correct, answered_at: now }];
      return { ...s, aptitude: next };
    });
    if (supabaseEnabled && supabase) {
      supabase.from('aptitude_progress').upsert({ question_id: questionId, correct, answered_at: now }).then().catch(() => {});
    }
  }, []);

  // ---------- mock tests ----------
  const recordMock = useCallback((testId: string, score: number, total: number) => {
    const row: MockResultRow = {
      id: crypto.randomUUID(),
      test_id: testId,
      score,
      total,
      completed_at: new Date().toISOString(),
    };
    setState((s) => ({ ...s, mockResults: [row, ...s.mockResults] }));
    if (supabaseEnabled && supabase) {
      supabase.from('mock_test_results').insert({ test_id: testId, score, total }).then().catch(() => {});
    }
  }, []);

  // ---------- derived ----------
  const currentDay = (() => {
    const start = state.settings.plan_start_date;
    if (!start) return 1;
    const diff = Math.floor((new Date(todayISO() + 'T00:00:00').getTime() - new Date(start + 'T00:00:00').getTime()) / 86400000);
    return Math.min(Math.max(diff + 1, 1), TOTAL_DAYS);
  })();

  const todayQuestionIds = plan[currentDay - 1]?.questionIds ?? [];

  const streak = computeStreak(state.activity);
  const longestStreak = computeLongestStreak(state.activity);

  return {
    loading,
    syncedWithSupabase,
    state,
    plan,
    currentDay,
    todayQuestionIds,
    streak,
    longestStreak,
    ensurePlanStart,
    updateSettings,
    setProgress,
    setStatus,
    markSolved,
    setRevisionResult,
    recordActivity,
    saveNote,
    deleteNote,
    recordAptitude,
    recordMock,
  };
}

export type Store = ReturnType<typeof useStore>;

function computeStreak(activity: ActivityRow[]): number {
  if (!activity.length) return 0;
  const dates = new Set(activity.map((a) => a.activity_date));
  let streak = 0;
  const cursor = new Date(todayISO() + 'T00:00:00');
  // If today not active, streak counts up to yesterday (don't break until a full day passes).
  if (!dates.has(cursor.toISOString().slice(0, 10))) {
    cursor.setDate(cursor.getDate() - 1);
  }
  while (dates.has(cursor.toISOString().slice(0, 10))) {
    streak++;
    cursor.setDate(cursor.getDate() - 1);
  }
  return streak;
}

function computeLongestStreak(activity: ActivityRow[]): number {
  if (!activity.length) return 0;
  const sorted = [...activity].sort((a, b) => a.activity_date.localeCompare(b.activity_date));
  let longest = 1;
  let cur = 1;
  for (let i = 1; i < sorted.length; i++) {
    const prev = new Date(sorted[i - 1].activity_date + 'T00:00:00');
    const now = new Date(sorted[i].activity_date + 'T00:00:00');
    const diff = Math.round((now.getTime() - prev.getTime()) / 86400000);
    if (diff === 1) {
      cur++;
      longest = Math.max(longest, cur);
    } else {
      cur = 1;
    }
  }
  return longest;
}
