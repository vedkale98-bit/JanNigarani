import { useState } from 'react';
import {
  MessageSquareText,
  CheckCircle2,
  AlertTriangle,
  Send,
  Info,
} from 'lucide-react';
import { DemoBadge } from '../components/DemoBadge';

const ISSUE_CATEGORIES = [
  'Road Quality / Potholes',
  'Construction Delay',
  'Drainage / Waterlogging Issue',
  'Missing Safety Signage / Lighting',
  'Budget or Expenditure Discrepancy Query',
  'General Suggestion',
];

export function FeedbackPage({ projects, session }) {
  const [citizenName, setCitizenName] = useState(session?.name || '');
  const [projectId, setProjectId] = useState(projects[0]?.id || '');
  const [category, setCategory] = useState(ISSUE_CATEGORIES[0]);
  const [description, setDescription] = useState('');
  const [errors, setErrors] = useState({});
  const [submittedList, setSubmittedList] = useState([]);
  const [lastSubmitted, setLastSubmitted] = useState(null);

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

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const selectedProject = projects.find((p) => p.id === projectId);
    const entry = {
      demoRef: `DEMO-FB-${Math.floor(1000 + Math.random() * 9000)}`,
      citizenName: citizenName.trim(),
      projectId,
      projectName: selectedProject ? selectedProject.roadName : projectId,
      category,
      description: description.trim(),
      timestamp: new Date().toLocaleString('en-IN'),
    };

    setSubmittedList((prev) => [entry, ...prev]);
    setLastSubmitted(entry);
    setCitizenName('');
    setDescription('');
    setErrors({});
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <DemoBadge />
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Frontend Demonstration Form
          </span>
        </div>
        <h1 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">
          Citizen Feedback &amp; Observation Demo
        </h1>
        <p className="mt-1 text-sm text-slate-600">
          Demonstrates how citizens can share on-ground observations about public road projects.
        </p>
      </div>

      {/* Disclaimer */}
      <div className="mb-6 rounded-2xl border border-amber-300 bg-amber-50 p-4 flex items-start gap-3 text-xs sm:text-sm text-amber-950">
        <AlertTriangle className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
        <p>
          <strong>Prototype Notice:</strong> This form is a frontend-only demonstration. Submitting this form does <strong>not</strong> register an official government complaint, grievance, or RTI application.
        </p>
      </div>

      {/* Confirmation Banner */}
      {lastSubmitted && (
        <div className="mb-6 rounded-2xl border border-emerald-300 bg-emerald-50 p-5 flex items-start gap-3">
          <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
          <div className="text-sm text-emerald-950">
            <p className="font-bold">
              Frontend Demo Submission Recorded ({lastSubmitted.demoRef})
            </p>
            <p className="mt-1 text-xs text-emerald-800">
              Thank you, <strong>{lastSubmitted.citizenName}</strong>. Your sample observation for{' '}
              <strong>{lastSubmitted.projectName}</strong> has been previewed locally in this browser session. No official complaint has been filed.
            </p>
          </div>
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
        </div>

        <div>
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
            <Info className="h-4 w-4 text-slate-400" />
            Stored only in temporary browser memory for demo preview.
          </p>
          <button
            type="submit"
            className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-6 py-3 text-sm font-semibold text-white shadow-sm hover:bg-navy-800 transition cursor-pointer"
          >
            <Send className="h-4 w-4 text-emerald-400" />
            Submit Demo Feedback
          </button>
        </div>
      </form>

      {/* Session Submissions Log */}
      {submittedList.length > 0 && (
        <div className="mt-10">
          <h2 className="text-lg font-bold text-navy-900 mb-4 flex items-center gap-2">
            <MessageSquareText className="h-5 w-5 text-emerald-600" />
            Recent Demo Submissions ({submittedList.length})
          </h2>
          <div className="space-y-3">
            {submittedList.map((item) => (
              <div
                key={item.demoRef}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                  <span className="text-xs font-bold text-navy-900">
                    {item.citizenName} &bull;{' '}
                    <span className="text-emerald-700">{item.category}</span>
                  </span>
                  <span className="font-mono text-[11px] text-slate-500">
                    {item.demoRef} &bull; {item.timestamp}
                  </span>
                </div>
                <p className="text-xs font-medium text-slate-600 mb-1">
                  Project: {item.projectName} ({item.projectId})
                </p>
                <p className="text-sm text-slate-800">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
