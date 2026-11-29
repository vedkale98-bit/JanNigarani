import { Info } from 'lucide-react';

export function DemoBadge({ className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full border border-amber-300 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-amber-800 uppercase ${className}`}
      title="Fictional sample data for demonstration only"
    >
      <Info className="h-3 w-3" />
      DEMO DATA
    </span>
  );
}

export function DemoTopBanner() {
  return (
    <div className="bg-amber-500/15 border-b border-amber-300/60 text-amber-950 px-4 py-1.5 text-center text-xs font-medium">
      <span className="inline-flex items-center gap-1.5 flex-wrap justify-center">
        <span className="rounded bg-amber-600 px-1.5 py-0.5 text-[10px] font-bold tracking-wider text-white uppercase">
          DEMO DATA
        </span>
        <span>
          JanNigrani is a frontend civic-tech prototype inspired by the RTI Act, 2005. All road projects, budgets, and records shown are fictional sample data.
        </span>
      </span>
    </div>
  );
}
