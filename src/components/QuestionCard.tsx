import { ExternalLink, CheckCircle2, CircleDot, AlertCircle, Lightbulb, StickyNote } from 'lucide-react';
import { Question, leetcodeUrl, topicColor, difficultyColor } from '@/data/plan';
import { Badge, Button } from './ui';
import { QuestionStatus } from '@/lib/types';
import { useState } from 'react';
import { Modal } from './Modal';

const statusMeta: Record<QuestionStatus, { label: string; icon: typeof CheckCircle2; color: string }> = {
  'Not Started': { label: 'Not Started', icon: CircleDot, color: 'text-slate-400' },
  Solved: { label: 'Solved', icon: CheckCircle2, color: 'text-emerald-500' },
  Attempted: { label: 'Attempted', icon: CircleDot, color: 'text-amber-500' },
  'Needs Revision': { label: 'Needs Revision', icon: AlertCircle, color: 'text-rose-500' },
  Understood: { label: 'Understood', icon: Lightbulb, color: 'text-sky-500' },
};

export function QuestionCard({
  question,
  status,
  notes,
  timeCx,
  spaceCx,
  onStatus,
  onSaveNotes,
  onSaveComplexity,
  compact,
}: {
  question: Question;
  status: QuestionStatus;
  notes: string;
  timeCx: string;
  spaceCx: string;
  onStatus: (s: QuestionStatus) => void;
  onSaveNotes: (notes: string, timeCx: string, spaceCx: string) => void;
  onSaveComplexity?: (t: string, s: string) => void;
  compact?: boolean;
}) {
  const [notesOpen, setNotesOpen] = useState(false);
  const [draftNotes, setDraftNotes] = useState(notes);
  const [draftT, setDraftT] = useState(timeCx);
  const [draftS, setDraftS] = useState(spaceCx);
  const meta = statusMeta[status];

  return (
    <div className="group rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-brand-300 dark:border-slate-800 dark:bg-slate-900/50 dark:hover:border-brand-700">
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href={leetcodeUrl(question.slug)}
              target="_blank"
              rel="noopener noreferrer"
              className="truncate text-sm font-semibold text-slate-800 hover:text-brand-600 dark:text-slate-100 dark:hover:text-brand-400"
            >
              {question.title}
            </a>
            <span className="text-xs text-slate-400">#{question.id}</span>
          </div>
          {!compact && (
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              <Badge className={topicColor[question.topic]}>{question.topic}</Badge>
              <Badge className={difficultyColor[question.difficulty]}>{question.difficulty}</Badge>
              <Badge className="bg-slate-100 text-slate-600 ring-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:ring-slate-700">
                {question.pattern}
              </Badge>
            </div>
          )}
          {!compact && (question.timeCx || question.spaceCx) && (
            <div className="mt-2 flex flex-wrap gap-3 text-[11px] text-slate-500 dark:text-slate-400">
              {question.timeCx && <span>Time: <code className="font-mono">{question.timeCx}</code></span>}
              {question.spaceCx && <span>Space: <code className="font-mono">{question.spaceCx}</code></span>}
            </div>
          )}
          {!compact && question.companies.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1">
              {question.companies.slice(0, 4).map((c) => (
                <span key={c} className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                  {c}
                </span>
              ))}
            </div>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <a href={leetcodeUrl(question.slug)} target="_blank" rel="noopener noreferrer" title="Open on LeetCode">
            <Button variant="outline" size="sm">
              <ExternalLink size={14} /> Open
            </Button>
          </a>
        </div>
      </div>

      {/* Status row */}
      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <span className={`mr-1 inline-flex items-center gap-1 text-xs font-medium ${meta.color}`}>
          <meta.icon size={14} /> {meta.label}
        </span>
        {(['Solved', 'Attempted', 'Needs Revision', 'Understood'] as QuestionStatus[]).map((s) => (
          <button
            key={s}
            onClick={() => onStatus(s)}
            className={`rounded-md px-2 py-1 text-[11px] font-medium transition-colors ${
              status === s
                ? 'bg-brand-600 text-white'
                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-300 dark:hover:bg-slate-700'
            }`}
          >
            {statusMeta[s].label}
          </button>
        ))}
        <button
          onClick={() => {
            setDraftNotes(notes);
            setDraftT(timeCx);
            setDraftS(spaceCx);
            setNotesOpen(true);
          }}
          className="ml-auto rounded-md px-2 py-1 text-[11px] font-medium text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
        >
          <StickyNote size={13} className="inline" /> Notes
        </button>
      </div>

      {notes && !notesOpen && (
        <p className="mt-2 line-clamp-2 rounded-md bg-slate-50 px-2 py-1 text-[11px] text-slate-500 dark:bg-slate-800/50 dark:text-slate-400">
          {notes}
        </p>
      )}

      <Modal open={notesOpen} onClose={() => setNotesOpen(false)} title={`${question.title} — Notes`}>
        <div className="space-y-3">
          <div>
            <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">Personal notes</label>
            <textarea
              value={draftNotes}
              onChange={(e) => setDraftNotes(e.target.value)}
              rows={5}
              className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-800 outline-none focus:border-brand-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
              placeholder="Approach, edge cases, mistakes, key insight..."
            />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">Time complexity</label>
              <input
                value={draftT}
                onChange={(e) => setDraftT(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-sm text-slate-800 outline-none focus:border-brand-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                placeholder="O(n)"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-medium text-slate-600 dark:text-slate-300">Space complexity</label>
              <input
                value={draftS}
                onChange={(e) => setDraftS(e.target.value)}
                className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2 font-mono text-sm text-slate-800 outline-none focus:border-brand-400 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
                placeholder="O(1)"
              />
            </div>
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="ghost" size="sm" onClick={() => setNotesOpen(false)}>Cancel</Button>
            <Button
              size="sm"
              onClick={() => {
                onSaveNotes(draftNotes, draftT, draftS);
                setNotesOpen(false);
              }}
            >
              Save
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
