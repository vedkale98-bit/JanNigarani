import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ArrowLeft,
  MapPin,
  Building2,
  HardHat,
  Calendar,
  CheckCircle2,
  Circle,
  FileText,
  IndianRupee,
  Camera,
  X,
  Info,
  MessageSquareText,
} from 'lucide-react';
import { apiRequest } from '../utils/api';
import { formatINR, formatDate, clampPercent } from '../utils/formatters';
import { StatusBadge } from '../components/StatusBadge';
import { SmartImage } from '../components/SmartImage';

export function ProjectDetailsPage({ projects }) {
  const { id } = useParams();
  const fallbackProject = projects.find((p) => p.id === id) || null;
  const [project, setProject] = useState(fallbackProject);
  const [feedbackList, setFeedbackList] = useState([]);
  const [loading, setLoading] = useState(!fallbackProject);

  const [activePhoto, setActivePhoto] = useState(null);
  const [activeDoc, setActiveDoc] = useState(null);

  useEffect(() => {
    let active = true;
    apiRequest(`/api/projects/${encodeURIComponent(id)}`)
      .then((data) => {
        if (!active) return;
        setProject(data.project);
        setFeedbackList(data.feedback || []);
      })
      .catch(() => {
        if (!active) return;
        setProject(fallbackProject);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [id, fallbackProject]);

  if (loading) {
    return (
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="animate-pulse space-y-6">
          <div className="h-48 rounded-2xl bg-slate-200" />
          <div className="h-72 rounded-2xl bg-slate-200" />
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-20 text-center">
        <h1 className="text-2xl font-bold text-navy-900">Project Not Found</h1>
        <p className="mt-2 text-sm text-slate-600">
          The requested road project ID ({id}) could not be located in the registry.
        </p>
        <Link
          to="/projects"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Road Projects
        </Link>
      </div>
    );
  }

  const progress = clampPercent(project.progress);
  const unspentReleased = Math.max(
    0,
    (Number(project.fundsReleased) || 0) - (Number(project.reportedExpenditure) || 0)
  );
  const approvedPct = 100;
  const releasedPct =
    project.approvedBudget > 0
      ? Math.min(100, Math.round((project.fundsReleased / project.approvedBudget) * 100))
      : 0;
  const spentPct =
    project.approvedBudget > 0
      ? Math.min(100, Math.round((project.reportedExpenditure / project.approvedBudget) * 100))
      : 0;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <Link
        to="/projects"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 hover:text-navy-900 mb-6"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to All Road Projects
      </Link>

      {/* Top Header Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm mb-8">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-xs font-semibold text-navy-900">
              {project.id}
            </span>
            <span className="rounded-lg bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200">
              {project.lengthKm} km
            </span>
          </div>
          <StatusBadge status={project.status} />
        </div>

        <h1 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">
          {project.roadName}
        </h1>
        <p className="mt-2 text-sm text-slate-600 max-w-3xl leading-relaxed">
          {project.description}
        </p>

        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 border-t border-slate-100 pt-6 text-sm">
          <div className="flex items-start gap-2.5">
            <MapPin className="h-4 w-4 text-emerald-600 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs text-slate-500">District &amp; Location</p>
              <p className="font-semibold text-navy-900">{project.district}</p>
              <p className="text-xs text-slate-600">{project.location}</p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Building2 className="h-4 w-4 text-navy-700 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs text-slate-500">Government Department</p>
              <p className="font-semibold text-navy-900">{project.department}</p>
              <p className="text-xs text-slate-600">{project.workType}</p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <HardHat className="h-4 w-4 text-amber-600 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs text-slate-500">Contractor Details</p>
              <p className="font-semibold text-navy-900">{project.contractorName}</p>
              <p className="text-xs text-slate-600">{project.contractorContact}</p>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <Calendar className="h-4 w-4 text-sky-600 mt-0.5 shrink-0" />
            <div>
              <p className="text-xs text-slate-500">Schedule</p>
              <p className="font-semibold text-navy-900">
                Start: {formatDate(project.startDate)}
              </p>
              <p className="text-xs text-slate-600">
                Expected: {formatDate(project.expectedCompletionDate)}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Left 2 Columns */}
        <div className="lg:col-span-2 space-y-8">
          {/* Financial Breakdown */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between gap-2 mb-5">
              <h2 className="text-lg font-bold text-navy-900 flex items-center gap-2">
                <IndianRupee className="h-5 w-5 text-emerald-600" />
                Financial Breakdown
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-6">
              <div className="rounded-xl bg-slate-50 p-4 border border-slate-100">
                <p className="text-xs font-medium text-slate-500">Approved Budget</p>
                <p className="mt-1 text-lg font-extrabold text-navy-900">
                  {formatINR(project.approvedBudget)}
                </p>
              </div>
              <div className="rounded-xl bg-sky-50/70 p-4 border border-sky-100">
                <p className="text-xs font-medium text-sky-700">Funds Released</p>
                <p className="mt-1 text-lg font-extrabold text-sky-900">
                  {formatINR(project.fundsReleased)}
                </p>
              </div>
              <div className="rounded-xl bg-emerald-50/70 p-4 border border-emerald-100">
                <p className="text-xs font-medium text-emerald-700">Reported Expenditure</p>
                <p className="mt-1 text-lg font-extrabold text-emerald-900">
                  {formatINR(project.reportedExpenditure)}
                </p>
              </div>
              <div className="rounded-xl bg-amber-50/70 p-4 border border-amber-100">
                <p className="text-xs font-medium text-amber-800">Unspent Released</p>
                <p className="mt-1 text-lg font-extrabold text-amber-900">
                  {formatINR(unspentReleased)}
                </p>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-xs font-medium mb-1">
                  <span className="text-slate-600">Approved Sanctioned Cost</span>
                  <span className="font-bold text-navy-900">{approvedPct}%</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full bg-navy-900" style={{ width: `${approvedPct}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium mb-1">
                  <span className="text-slate-600">Funds Released vs. Approved</span>
                  <span className="font-bold text-sky-700">{releasedPct}%</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full bg-sky-600" style={{ width: `${releasedPct}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-medium mb-1">
                  <span className="text-slate-600">Reported Expenditure vs. Approved</span>
                  <span className="font-bold text-emerald-700">{spentPct}%</span>
                </div>
                <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                  <div className="h-full bg-emerald-600" style={{ width: `${spentPct}%` }} />
                </div>
              </div>
            </div>

            <p className="mt-4 flex items-start gap-2 rounded-xl bg-slate-50 p-3 text-xs text-slate-600 border border-slate-200">
              <Info className="h-4 w-4 text-navy-700 shrink-0 mt-0.5" />
              <span>
                Note: Approved budget, funds released, and reported expenditure represent distinct public accounting stages. Unspent released funds reflect released tranches minus certified contractor expenditure.
              </span>
            </p>
          </section>

          {/* Construction Photographs */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between gap-2 mb-5">
              <h2 className="text-lg font-bold text-navy-900 flex items-center gap-2">
                <Camera className="h-5 w-5 text-emerald-600" />
                Construction Photographs ({project.photos?.length || 0})
              </h2>
            </div>

            {project.photos && project.photos.length > 0 ? (
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {project.photos.map((photo, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setActivePhoto(photo)}
                    className="group overflow-hidden rounded-xl border border-slate-200 text-left bg-slate-50 hover:shadow-md transition cursor-pointer"
                  >
                    <div className="h-48 w-full overflow-hidden">
                      <SmartImage
                        src={photo.url}
                        alt={photo.caption}
                        className="h-full w-full object-cover group-hover:scale-105 transition duration-300"
                      />
                    </div>
                    <div className="p-3">
                      <p className="text-xs font-semibold text-navy-900 line-clamp-1">
                        {photo.caption}
                      </p>
                      <p className="text-[11px] text-slate-500 mt-0.5">
                        Captured: {formatDate(photo.date)}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              <p className="text-sm text-slate-500">
                No construction photographs uploaded yet for this project.
              </p>
            )}
          </section>

          {/* Citizen Observations for this Road */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <h2 className="text-lg font-bold text-navy-900 flex items-center gap-2">
                <MessageSquareText className="h-5 w-5 text-emerald-600" />
                Citizen Observations ({feedbackList.length})
              </h2>
              <Link
                to={`/feedback?projectId=${encodeURIComponent(project.id)}`}
                className="text-xs font-semibold text-emerald-700 hover:underline"
              >
                + Submit Observation for this Road
              </Link>
            </div>

            {feedbackList.length === 0 ? (
              <p className="text-xs text-slate-500">
                No citizen observations have been logged for this road corridor yet.
              </p>
            ) : (
              <div className="space-y-3">
                {feedbackList.map((item) => (
                  <div
                    key={item.id}
                    className="rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <span className="font-bold text-navy-900">
                        {item.citizenName} &bull;{' '}
                        <span className="text-emerald-700">{item.category}</span>
                      </span>
                      <span className="rounded-full bg-white border border-slate-200 px-2.5 py-0.5 font-semibold text-navy-900">
                        {item.status}
                      </span>
                    </div>
                    <p className="text-slate-700 leading-relaxed">{item.description}</p>
                    {item.adminNote && (
                      <p className="mt-2 rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-2 text-[11px] text-emerald-900">
                        <strong>Engineer Note:</strong> {item.adminNote}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </section>
        </div>

        {/* Right Column: Progress, Timeline, Official Documents */}
        <div className="space-y-8">
          {/* Work Progress */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-navy-900 mb-3">Work Progress</h2>
            <div className="flex items-end justify-between mb-2">
              <span className="text-3xl font-extrabold text-navy-900">{progress}%</span>
              <StatusBadge status={project.status} />
            </div>
            <div className="h-3 w-full rounded-full bg-slate-100 overflow-hidden">
              <div
                className={`h-full rounded-full ${
                  project.status === 'Completed'
                    ? 'bg-emerald-500'
                    : project.status === 'Delayed'
                    ? 'bg-rose-500'
                    : 'bg-navy-800'
                }`}
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-3 text-xs text-slate-500">
              Physical progress reported by the supervising department engineer.
            </p>
          </section>

          {/* Project Timeline */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-lg font-bold text-navy-900 mb-4">Project Timeline</h2>
            <ol className="space-y-4">
              {(project.timeline || []).map((step, index) => (
                <li key={index} className="flex items-start gap-3">
                  {step.completed ? (
                    <CheckCircle2 className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  ) : (
                    <Circle className="h-5 w-5 text-slate-300 shrink-0 mt-0.5" />
                  )}
                  <div>
                    <p
                      className={`text-sm font-semibold ${
                        step.completed ? 'text-navy-900' : 'text-slate-500'
                      }`}
                    >
                      {step.phase}
                    </p>
                    <p className="text-xs text-slate-500">{formatDate(step.date)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>

          {/* Official Document Records */}
          <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="mb-4">
              <h2 className="text-lg font-bold text-navy-900">Official Documents</h2>
              <p className="text-xs text-slate-500 mt-1">
                Public records disclosed under RTI Act Section 4 proactive transparency.
              </p>
            </div>
            <div className="space-y-3">
              {(project.documents || []).map((doc, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => setActiveDoc(doc)}
                  className="w-full flex items-center justify-between gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3 text-left hover:border-emerald-400 hover:bg-emerald-50/40 transition cursor-pointer"
                >
                  <div className="flex items-start gap-2.5">
                    <FileText className="h-4 w-4 text-navy-800 mt-0.5 shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-navy-900">{doc.title}</p>
                      <p className="text-[11px] text-slate-500">
                        Ref: {doc.refNo} &bull; {doc.status}
                      </p>
                    </div>
                  </div>
                  <span className="text-[11px] font-semibold text-emerald-700 shrink-0">
                    View
                  </span>
                </button>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Photo Lightbox Modal */}
      {activePhoto && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/80 p-4"
          onClick={() => setActivePhoto(null)}
        >
          <div
            className="relative max-w-3xl w-full overflow-hidden rounded-2xl bg-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePhoto(null)}
              className="absolute top-3 right-3 z-10 rounded-full bg-navy-950/70 p-2 text-white hover:bg-navy-900 cursor-pointer"
              aria-label="Close photo preview"
            >
              <X className="h-5 w-5" />
            </button>
            <SmartImage
              src={activePhoto.url}
              alt={activePhoto.caption}
              className="max-h-[70vh] w-full object-cover"
            />
            <div className="p-4 flex items-center justify-between gap-4">
              <div>
                <p className="text-sm font-bold text-navy-900">{activePhoto.caption}</p>
                <p className="text-xs text-slate-500">
                  Date: {formatDate(activePhoto.date)}
                </p>
              </div>
              <span className="text-xs font-semibold text-emerald-700">
                {project.id}
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Document Summary Modal */}
      {activeDoc && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-navy-950/75 p-4"
          onClick={() => setActiveDoc(null)}
        >
          <div
            className="max-w-lg w-full rounded-2xl bg-white p-6 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 mb-4">
              <div>
                <span className="inline-block rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700">
                  Public Record Extract
                </span>
                <h3 className="mt-2 text-lg font-bold text-navy-900">
                  {activeDoc.title}
                </h3>
                <p className="text-xs text-slate-500">
                  Reference: {activeDoc.refNo} &bull; Status: {activeDoc.status}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveDoc(null)}
                className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-xs text-slate-700 space-y-2 leading-relaxed">
              <p className="font-bold text-navy-900 uppercase tracking-wider">
                Official Work Summary
              </p>
              <p>
                <strong>Project:</strong> {project.roadName} ({project.id})
              </p>
              <p>
                <strong>Implementing Agency:</strong> {project.department}
              </p>
              <p>
                <strong>Appointed Contractor:</strong> {project.contractorName}
              </p>
              <p>
                <strong>Sanctioned Value:</strong> {formatINR(project.approvedBudget)}
              </p>
              <p>
                <strong>Work Scope:</strong> {project.workType} ({project.lengthKm} km)
              </p>
              <p className="text-slate-500 pt-2">
                To request certified physical or scanned copies of the full annexures, quote reference number <strong>{activeDoc.refNo}</strong> when filing under Section 6(1) of the RTI Act, 2005.
              </p>
            </div>
            <div className="mt-5 flex justify-end gap-2">
              <Link
                to="/rti-info"
                className="rounded-xl border border-slate-200 px-4 py-2 text-xs font-semibold text-navy-900 hover:bg-slate-50"
              >
                RTI Filing Guide
              </Link>
              <button
                type="button"
                onClick={() => setActiveDoc(null)}
                className="rounded-xl bg-navy-900 px-4 py-2 text-xs font-semibold text-white hover:bg-navy-800 cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
