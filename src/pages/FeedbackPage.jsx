import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  MessageSquareText,
  CheckCircle2,
  Send,
  ShieldCheck,
  MapPin,
} from 'lucide-react';
import { apiRequest } from '../utils/api';
import { FEEDBACK_STATUSES } from '../data/projectsData';

const ISSUE_CATEGORIES = [
  'Road Quality / Potholes',
  'Construction Delay',
  'Drainage / Waterlogging Issue',
  'Missing Safety Signage / Lighting',
  'Budget or Expenditure Discrepancy Query',
  'General Suggestion',
];

const SEVERITIES = ['Low', 'Medium', 'High', 'Critical'];

const STATUS_BADGE = {
  Submitted: 'bg-slate-100 text-slate-700 border-slate-200',
  'Under Review': 'bg-amber-50 text-amber-800 border-amber-200',
  'Site Inspected': 'bg-sky-50 text-sky-800 border-sky-200',
  Resolved: 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

export function FeedbackPage({ projects, session }) {
  const [searchParams] = useSearchParams();
  const initialProject = searchParams.get('projectId') || projects[0]?.id || '';

  const [citizenName, setCitizenName] = useState(session?.name || '');
  const [citizenEmail, setCitizenEmail] = useState(session?.email || '');
  const [projectId, setProjectId] = useState(initialProject);
  const [category, setCategory] = useState(ISSUE_CATEGORIES[0]);
  const [severity, setSeverity] = useState('Medium');
  const [locationDetail, setLocationDetail] = useState('');
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [submittedList, setSubmittedList] = useState([]);
  const [statusFilter, setStatusFilter] = useState('All');
  const [lastSubmitted, setLastSubmitted] = useState(null);

  useEffect(() => {
    apiRequest('/api/feedback')
      .then((data) => setSubmittedList(data.feedback || []))
      .catch(() => {});
  }, []);

  const validate = () => {
    const nextErrors = {};
    if (!citizenName.trim() || citizenName.trim().length < 2) {
      nextErrors.citizenName = 'Please enter your name (at least 2 characters).';
    }
    if (!projectId) {
      nextErrors.projectId = 'Please select a road project.';
    }
    if (!description.trim() || description.trim().length < 15) {
      nextErrors.description =
        'Please provide a clear description (at least 15 characters).';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      const data = await apiRequest('/api/feedback', {
        method: 'POST',
        body: JSON.stringify({
          citizenName: citizenName.trim(),
          citizenEmail: citizenEmail.trim(),
          projectId,
          category,
          severity,
          locationDetail: locationDetail.trim(),
          description: description.trim(),
        }),
      });
      setSubmittedList((prev) => [data.entry, ...prev]);
      setLastSubmitted(data.entry);
      if (!session?.name) setCitizenName('');
      setLocationDetail('');
      setDescription('');
      setErrors({});
    } catch (err) {
      setSubmitError(err.message || 'Unable to submit observation.');
    } finally {
      setSubmitting(false);
    }
  };

  const visibleSubmissions =
    statusFilter === 'All'
      ? submittedList
      : submittedList.filter((item) => item.status === statusFilter);

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <span className="inline-block rounded-full bg-emerald-50 border border-emerald-200 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700 mb-2">
          Public Oversight &amp; Grievance Log
        </span>
        <h1 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">
          Citizen Feedback &amp; Site Observations
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Report road quality concerns, drainage issues, safety gaps, or timeline delays linked directly to a Maharashtra road project ID.
        </p>
      </div>

      {/* Confirmation Banner */}
      {lastSubmitted && (
        <div className="mb-6 rounded-2xl border border-emerald-300 bg-emerald-50 p-5 flex items-start gap-3">
          <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
          <div className="text-sm text-emerald-950">
            <p className="font-bold">
              Observation Recorded — Tracking ID: {lastSubmitted.referenceNo}
            </p>
            <p className="mt-1 text-xs text-emerald-800">
              Thank you, <strong>{lastSubmitted.citizenName}</strong>. Your observation for{' '}
              <strong>{lastSubmitted.projectName}</strong> has been saved to the public registry for department review.
            </p>
          </div>
        </div>
      )}

      {submitError && (
        <div className="mb-6 rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-xs font-medium text-rose-700">
          {submitError}
        </div>
      )}

      {/* Form Card */}
      <form
        onSubmit={handleSubmit}
        noValidate
        className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm space-y-5"
      >
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="citizenName"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
            >
              Citizen Name *
            </label>
            <input
              id="citizenName"
              type="text"
              value={citizenName}
              onChange={(e) => setCitizenName(e.target.value)}
              placeholder="e.g. Aarav Deshmukh"
              className={`w-full rounded-xl border px-3.5 py-2.5 text-sm focus:outline-none ${
                errors.citizenName
                  ? 'border-rose-400 bg-rose-50/40'
                  : 'border-slate-200 bg-slate-50 focus:border-emerald-500 focus:bg-white'
              }`}
            />
            {errors.citizenName && (
              <p className="mt-1 text-xs text-rose-600">{errors.citizenName}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="citizenEmail"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
            >
              Email (Optional for updates)
            </label>
            <input
              id="citizenEmail"
              type="email"
              value={citizenEmail}
              onChange={(e) => setCitizenEmail(e.target.value)}
              placeholder="citizen@example.in"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <label
              htmlFor="projectId"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
            >
              Select Road Project *
            </label>
            <select
              id="projectId"
              value={projectId}
              onChange={(e) => setProjectId(e.target.value)}
              className={`w-full rounded-xl border px-3.5 py-2.5 text-sm focus:outline-none ${
                errors.projectId
                  ? 'border-rose-400 bg-rose-50/40'
                  : 'border-slate-200 bg-slate-50 focus:border-emerald-500 focus:bg-white'
              }`}
            >
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.roadName} — {p.district} ({p.id})
                </option>
              ))}
            </select>
            {errors.projectId && (
              <p className="mt-1 text-xs text-rose-600">{errors.projectId}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="severity"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
            >
              Severity Level
            </label>
            <select
              id="severity"
              value={severity}
              onChange={(e) => setSeverity(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none"
            >
              {SEVERITIES.map((s) => (
                <option key={s} value={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="issueCategory"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
            >
              Issue Category *
            </label>
            <select
              id="issueCategory"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none"
            >
              {ISSUE_CATEGORIES.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="locationDetail"
              className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
            >
              Specific Landmark / Chainage
            </label>
            <input
              id="locationDetail"
              type="text"
              value={locationDetail}
              onChange={(e) => setLocationDetail(e.target.value)}
              placeholder="e.g. Near Dhayari Phata Chowk"
              className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div>
          <label
            htmlFor="description"
            className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
          >
            Observation / Description *
          </label>
          <textarea
            id="description"
            rows={4}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Describe the road condition, delay, or transparency question..."
            className={`w-full rounded-xl border px-3.5 py-2.5 text-sm focus:outline-none ${
              errors.description
                ? 'border-rose-400 bg-rose-50/40'
                : 'border-slate-200 bg-slate-50 focus:border-emerald-500 focus:bg-white'
            }`}
          />
          {errors.description && (
            <p className="mt-1 text-xs text-rose-600">{errors.description}</p>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
          <p className="inline-flex items-center gap-1.5 text-xs text-slate-500">
            <ShieldCheck className="h-4 w-4 text-emerald-600" />
            Saved directly to the JanNigrani public oversight database.
          </p>
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-navy-800 disabled:opacity-60 transition cursor-pointer"
          >
            <Send className="h-4 w-4 text-emerald-400" />
            {submitting ? 'Submitting...' : 'Submit Observation'}
          </button>
        </div>
      </form>

      {/* Public Observations Log */}
      <div className="mt-10">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h2 className="text-lg font-bold text-navy-900 flex items-center gap-2">
            <MessageSquareText className="h-5 w-5 text-emerald-600" />
            Public Citizen Observations ({visibleSubmissions.length})
          </h2>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter observations by status"
            className="rounded-xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-navy-900 focus:outline-none"
          >
            <option value="All">All Statuses</option>
            {FEEDBACK_STATUSES.map((st) => (
              <option key={st} value={st}>
                {st}
              </option>
            ))}
          </select>
        </div>

        {visibleSubmissions.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-8 text-center text-xs text-slate-500">
            No observations match the selected filter.
          </div>
        ) : (
          <div className="space-y-3">
            {visibleSubmissions.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] font-bold text-navy-900 bg-slate-100 px-2 py-0.5 rounded">
                      {item.referenceNo}
                    </span>
                    <span className="text-xs font-bold text-navy-900">
                      {item.citizenName}
                    </span>
                    <span className="text-xs font-semibold text-emerald-700">
                      &bull; {item.category}
                    </span>
                  </div>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                      STATUS_BADGE[item.status] || STATUS_BADGE.Submitted
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                <p className="text-xs font-medium text-slate-600 mb-1.5">
                  Project: <strong className="text-navy-900">{item.projectName}</strong> ({item.projectId})
                  {item.locationDetail && (
                    <span className="ml-2 inline-flex items-center gap-1 text-slate-500">
                      <MapPin className="h-3 w-3" />
                      {item.locationDetail}
                    </span>
                  )}
                </p>

                <p className="text-sm text-slate-800 leading-relaxed">{item.description}</p>

                {item.adminNote && (
                  <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50/70 px-3.5 py-2.5 text-xs text-emerald-950">
                    <strong>Department Response:</strong> {item.adminNote}
                  </div>
                )}

                <p className="mt-2 text-[11px] text-slate-400">
                  Logged: {new Date(item.createdAt).toLocaleString('en-IN')} &bull; Severity: {item.severity}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
