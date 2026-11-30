import {
  LayoutDashboard,
  CalendarDays,
  ListChecks,
  RotateCcw,
  Building2,
  Code2,
  ClipboardCheck,
  BookOpen,
  Calculator,
  StickyNote,
  BarChart3,
  Settings as SettingsIcon,
  Rocket,
  X,
} from 'lucide-react';
import { ReactNode } from 'react';

export type PageId =
  | 'dashboard'
  | 'daily'
  | 'questions'
  | 'revision'
  | 'companies'
  | 'dsa'
  | 'mocks'
  | 'fundamentals'
  | 'aptitude'
  | 'notes'
  | 'analytics'
  | 'settings';

interface NavItem {
  id: PageId;
  label: string;
  icon: ReactNode;
  group: 'Main' | 'Prep' | 'System';
}

const NAV: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard size={18} />, group: 'Main' },
  { id: 'daily', label: 'Daily Plan', icon: <CalendarDays size={18} />, group: 'Main' },
  { id: 'questions', label: 'All Questions', icon: <ListChecks size={18} />, group: 'Main' },
  { id: 'revision', label: 'Revision Room', icon: <RotateCcw size={18} />, group: 'Main' },
  { id: 'companies', label: 'Companies', icon: <Building2 size={18} />, group: 'Prep' },
  { id: 'dsa', label: 'DSA Topics', icon: <Code2 size={18} />, group: 'Prep' },
  { id: 'mocks', label: 'Mock Tests', icon: <ClipboardCheck size={18} />, group: 'Prep' },
  { id: 'fundamentals', label: 'CS Fundamentals', icon: <BookOpen size={18} />, group: 'Prep' },
  { id: 'aptitude', label: 'Aptitude', icon: <Calculator size={18} />, group: 'Prep' },
  { id: 'notes', label: 'Notes', icon: <StickyNote size={18} />, group: 'Prep' },
  { id: 'analytics', label: 'Analytics', icon: <BarChart3 size={18} />, group: 'System' },
  { id: 'settings', label: 'Settings', icon: <SettingsIcon size={18} />, group: 'System' },
];

const GROUPS: NavItem['group'][] = ['Main', 'Prep', 'System'];

export function Sidebar({
  current,
  onNavigate,
  mobileOpen,
  onCloseMobile,
  currentDay,
  streak,
}: {
  current: PageId;
  onNavigate: (id: PageId) => void;
  mobileOpen: boolean;
  onCloseMobile: () => void;
  currentDay: number;
  streak: number;
}) {
  return (
    <>
      {/* Mobile overlay */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/60 backdrop-blur-sm lg:hidden"
          onClick={onCloseMobile}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-slate-200 bg-white transition-transform duration-300 dark:border-slate-800 dark:bg-slate-950 lg:static lg:translate-x-0 ${
          mobileOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Brand */}
        <div className="flex items-center justify-between gap-2 px-5 py-5">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-500 text-white shadow-lg shadow-brand-500/20">
              <Rocket size={18} />
            </div>
            <div>
              <p className="text-sm font-bold leading-tight text-slate-800 dark:text-white">PrepPilot</p>
              <p className="text-[10px] leading-tight text-slate-400 dark:text-slate-500">Placement Success</p>
            </div>
          </div>
          <button
            onClick={onCloseMobile}
            className="rounded-md p-1 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 lg:hidden"
          >
            <X size={18} />
          </button>
        </div>

        {/* Mini status */}
        <div className="mx-3 mb-3 grid grid-cols-2 gap-2">
          <div className="rounded-lg bg-slate-100 px-3 py-2 dark:bg-slate-900">
            <p className="text-[10px] uppercase tracking-wide text-slate-400">Day</p>
            <p className="text-sm font-bold text-slate-800 dark:text-slate-100">{currentDay}/60</p>
          </div>
          <div className="rounded-lg bg-slate-100 px-3 py-2 dark:bg-slate-900">
            <p className="text-[10px] uppercase tracking-wide text-slate-400">Streak</p>
            <p className="text-sm font-bold text-amber-600 dark:text-amber-400">{streak}d</p>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto px-3 pb-4">
          {GROUPS.map((group) => (
            <div key={group} className="mb-3">
              <p className="px-3 pb-1.5 pt-2 text-[10px] font-semibold uppercase tracking-wider text-slate-400 dark:text-slate-600">
                {group}
              </p>
              {NAV.filter((n) => n.group === group).map((item) => {
                const active = current === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    className={`mb-0.5 flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
                      active
                        ? 'bg-brand-50 text-brand-700 dark:bg-brand-500/10 dark:text-brand-300'
                        : 'text-slate-600 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-900'
                    }`}
                  >
                    <span className={active ? 'text-brand-600 dark:text-brand-400' : ''}>{item.icon}</span>
                    {item.label}
                  </button>
                );
              })}
            </div>
          ))}
        </nav>

        <div className="border-t border-slate-200 px-5 py-3 dark:border-slate-800">
          <p className="text-[10px] text-slate-400 dark:text-slate-600">v1.0 · Local + Supabase sync</p>
        </div>
      </aside>
    </>
  );
}
