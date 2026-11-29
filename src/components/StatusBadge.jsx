import { CheckCircle2, Clock, AlertTriangle, FileCheck2 } from 'lucide-react';

const STATUS_STYLES = {
  Completed: {
    classes: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    icon: CheckCircle2,
  },
  'In Progress': {
    classes: 'bg-sky-50 text-sky-700 border-sky-200',
    icon: Clock,
  },
  Delayed: {
    classes: 'bg-rose-50 text-rose-700 border-rose-200',
    icon: AlertTriangle,
  },
  'Tender Approved': {
    classes: 'bg-indigo-50 text-indigo-700 border-indigo-200',
    icon: FileCheck2,
  },
};

export function StatusBadge({ status }) {
  const config = STATUS_STYLES[status] || {
    classes: 'bg-slate-100 text-slate-700 border-slate-200',
    icon: Clock,
  };
  const Icon = config.icon;

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${config.classes}`}
    >
      <Icon className="h-3.5 w-3.5" />
      {status}
    </span>
  );
}
