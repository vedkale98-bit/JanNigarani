import { Link } from 'react-router-dom';
import { MapPin, Building2, HardHat, ArrowRight, Calendar } from 'lucide-react';
import { formatINR, formatDate, clampPercent } from '../utils/formatters';
import { StatusBadge } from './StatusBadge';
import { SmartImage } from './SmartImage';

export function ProjectCard({ project }) {
  const progress = clampPercent(project.progress);
  const coverPhoto = project.photos?.[0]?.url;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="relative h-44 w-full overflow-hidden bg-slate-100">
        <SmartImage
          src={coverPhoto}
          alt={project.roadName}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-navy-950/75 via-navy-950/15 to-transparent" />
        <div className="absolute top-3 left-3">
          <span className="rounded-full bg-navy-950/80 backdrop-blur px-2.5 py-1 text-[11px] font-semibold text-white border border-white/15">
            {project.district}
          </span>
        </div>
        <div className="absolute top-3 right-3">
          <StatusBadge status={project.status} />
        </div>
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white">
          <span className="rounded bg-navy-950/75 px-2 py-0.5 text-[11px] font-mono font-medium">
            {project.id}
          </span>
          <span className="text-xs font-medium text-slate-100">
            {project.lengthKm} km
          </span>
        </div>
      </div>

      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-lg font-bold text-navy-900 line-clamp-1 group-hover:text-emerald-700 transition">
          {project.roadName}
        </h3>

        <div className="mt-2 space-y-1.5 text-xs text-slate-600">
          <p className="flex items-center gap-1.5">
            <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
            <span className="truncate">
              {project.district} &bull; {project.location}
            </span>
          </p>
          <p className="flex items-center gap-1.5">
            <Building2 className="h-3.5 w-3.5 shrink-0 text-navy-700" />
            <span className="truncate">{project.department}</span>
          </p>
          <p className="flex items-center gap-1.5">
            <HardHat className="h-3.5 w-3.5 shrink-0 text-amber-600" />
            <span className="truncate">{project.contractorName}</span>
          </p>
        </div>

        {/* Financial Mini Grid */}
        <div className="mt-4 grid grid-cols-3 gap-2 rounded-xl bg-slate-50 p-3 border border-slate-100">
          <div>
            <p className="text-[10px] font-medium uppercase text-slate-500">Approved</p>
            <p className="text-xs font-bold text-navy-900 mt-0.5">
              {formatINR(project.approvedBudget)}
            </p>
          </div>
          <div>
            <p className="text-[10px] font-medium uppercase text-slate-500">Released</p>
            <p className="text-xs font-bold text-sky-700 mt-0.5">
              {formatINR(project.fundsReleased)}
            </p>
          </div>
          <div>
            <p className="text-[10px] font-medium uppercase text-slate-500">Spent</p>
            <p className="text-xs font-bold text-emerald-700 mt-0.5">
              {formatINR(project.reportedExpenditure)}
            </p>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs mb-1.5">
            <span className="font-medium text-slate-600">Physical Progress</span>
            <span className="font-bold text-navy-900">{progress}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                project.status === 'Completed'
                  ? 'bg-emerald-500'
                  : project.status === 'Delayed'
                  ? 'bg-rose-500'
                  : 'bg-navy-700'
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between">
          <span className="inline-flex items-center gap-1 text-[11px] text-slate-500">
            <Calendar className="h-3.5 w-3.5" />
            Target: {formatDate(project.expectedCompletionDate)}
          </span>
          <Link
            to={`/projects/${project.id}`}
            className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:text-emerald-600 transition"
          >
            View Details
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
