import { useState } from 'react';
import {
  Plus,
  Pencil,
  RotateCcw,
  CheckCircle2,
  Camera,
  ShieldCheck,
  X,
} from 'lucide-react';
import { PHOTO_PRESETS, PROJECT_STATUSES } from '../data/projectsData';
import { formatINR, clampPercent } from '../utils/formatters';
import { StatusBadge } from '../components/StatusBadge';
import { DemoBadge } from '../components/DemoBadge';

const EMPTY_FORM = {
  id: '',
  roadName: '',
  location: '',
  district: 'Pune',
  department: 'Public Works Department (PWD)',
  contractorName: '',
  approvedBudget: 5000000,
  fundsReleased: 2500000,
  reportedExpenditure: 1000000,
  startDate: '2025-04-01',
  expectedCompletionDate: '2026-06-30',
  status: 'In Progress',
  progress: 25,
  lengthKm: 3.0,
  workType: 'Road Widening & Asphalt Surfacing',
  description: '',
};

export function AdminDemoPage({
  projects,
  onAddProject,
  onUpdateProject,
  onResetProjects,
}) {
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [photoProjectId, setPhotoProjectId] = useState(projects[0]?.id || '');
  const [photoUrl, setPhotoUrl] = useState(PHOTO_PRESETS[0].url);
  const [photoCaption, setPhotoCaption] = useState('');
  const [toast, setToast] = useState('');
  const [formError, setFormError] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 4000);
  };

  const handleEditClick = (project) => {
    setEditingId(project.id);
    setForm({
      id: project.id,
      roadName: project.roadName,
      location: project.location,
      district: project.district,
      department: project.department,
      contractorName: project.contractorName,
      approvedBudget: project.approvedBudget,
      fundsReleased: project.fundsReleased,
      reportedExpenditure: project.reportedExpenditure,
      startDate: project.startDate,
      expectedCompletionDate: project.expectedCompletionDate,
      status: project.status,
      progress: project.progress,
      lengthKm: project.lengthKm || 2.5,
      workType: project.workType || 'Road Construction',
      description: project.description || '',
    });
    setFormError('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setForm(EMPTY_FORM);
    setFormError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.roadName.trim() || !form.district.trim() || !form.contractorName.trim()) {
      setFormError('Road Name, District, and Contractor Name are required.');
      return;
    }

    const payload = {
      ...form,
      approvedBudget: Number(form.approvedBudget) || 0,
      fundsReleased: Number(form.fundsReleased) || 0,
      reportedExpenditure: Number(form.reportedExpenditure) || 0,
      progress: clampPercent(form.progress),
      lengthKm: Number(form.lengthKm) || 1.0,
    };

    if (editingId) {
      const existing = projects.find((p) => p.id === editingId);
      onUpdateProject({
        ...existing,
        ...payload,
      });
      showToast(`Updated demo project "${payload.roadName}".`);
      setEditingId(null);
      setForm(EMPTY_FORM);
    } else {
      const generatedId =
        form.id.trim() ||
        `MH-${form.district.slice(0, 3).toUpperCase()}-2025-${Math.floor(100 + Math.random() * 899)}`;
      const newProject = {
        ...payload,
        id: generatedId,
        contractorContact: 'demo-contractor@example.in (DEMO)',
        photos: [
          {
            url: PHOTO_PRESETS[0].url,
            caption: `${payload.roadName} site progress (DEMO DATA)`,
            date: new Date().toISOString().slice(0, 10),
          },
        ],
        timeline: [
          { phase: 'Tender Published & Awarded', date: payload.startDate, completed: true },
          { phase: 'Construction & Surfacing', date: payload.expectedCompletionDate, completed: payload.status === 'Completed' },
        ],
        documents: [
          { title: `Tender Notice (${generatedId})`, status: 'Available (DEMO)', refNo: `TN-${generatedId}` },
          { title: 'Work Order', status: 'Available (DEMO)', refNo: `WO-${generatedId}` },
        ],
      };
      onAddProject(newProject);
      showToast(`Added new demo project "${newProject.roadName}".`);
      setForm(EMPTY_FORM);
    }
    setFormError('');
  };

  const handleAddPhoto = (e) => {
    e.preventDefault();
    const target = projects.find((p) => p.id === photoProjectId);
    if (!target) return;
    const nextPhotos = [
      ...(target.photos || []),
      {
        url: photoUrl.trim() || PHOTO_PRESETS[0].url,
        caption: photoCaption.trim() || `${target.roadName} site update (DEMO DATA)`,
        date: new Date().toISOString().slice(0, 10),
      },
    ];
    onUpdateProject({ ...target, photos: nextPhotos });
    setPhotoCaption('');
    showToast(`Added construction photo to "${target.roadName}".`);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <DemoBadge />
            <span className="inline-flex items-center gap-1 text-xs font-semibold uppercase tracking-wider text-emerald-700">
              <ShieldCheck className="h-3.5 w-3.5" />
              Local Browser Storage Only
            </span>
          </div>
          <h1 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">
            Admin Demo Panel
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Add road projects, update statuses, adjust financial figures, or attach construction photos. All edits persist in your browser&apos;s localStorage.
          </p>
        </div>

        <button
          type="button"
          onClick={() => {
            onResetProjects();
            handleCancelEdit();
            showToast('Reset demo dataset to initial Maharashtra records.');
          }}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition self-start cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" />
          Reset Demo Data
        </button>
      </div>

      {toast && (
        <div className="mb-6 flex items-center justify-between rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-medium text-emerald-900">
          <span className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            {toast}
          </span>
          <button type="button" onClick={() => setToast('')} className="cursor-pointer">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Add / Edit Project Form */}
        <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between mb-5">
            <h2 className="text-lg font-bold text-navy-900">
              {editingId ? `Edit Project (${editingId})` : 'Add New Road Project (DEMO)'}
            </h2>
            {editingId && (
              <button
                type="button"
                onClick={handleCancelEdit}
                className="text-xs font-semibold text-rose-600 hover:underline cursor-pointer"
              >
                Cancel Edit
              </button>
            )}
          </div>

          {formError && (
            <p className="mb-4 rounded-xl bg-rose-50 border border-rose-200 px-3.5 py-2.5 text-xs font-medium text-rose-700">
              {formError}
            </p>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Road Name *
                </label>
                <input
                  type="text"
                  value={form.roadName}
                  onChange={(e) => setForm({ ...form, roadName: e.target.value })}
                  placeholder="e.g. Baner to Pashan Link Road"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  District *
                </label>
                <input
                  type="text"
                  value={form.district}
                  onChange={(e) => setForm({ ...form, district: e.target.value })}
                  placeholder="e.g. Pune"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Location / Stretch
                </label>
                <input
                  type="text"
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  placeholder="e.g. Baner Phata to Sus Road"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Contractor Name *
                </label>
                <input
                  type="text"
                  value={form.contractorName}
                  onChange={(e) => setForm({ ...form, contractorName: e.target.value })}
                  placeholder="e.g. Sahyadri Infra Pvt. Ltd."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Approved Budget (₹)
                </label>
                <input
                  type="number"
                  min="0"
                  value={form.approvedBudget}
                  onChange={(e) => setForm({ ...form, approvedBudget: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Funds Released (₹)
                </label>
                <input
                  type="number"
                  min="0"
                  value={form.fundsReleased}
                  onChange={(e) => setForm({ ...form, fundsReleased: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Reported Expenditure (₹)
                </label>
                <input
                  type="number"
                  min="0"
                  value={form.reportedExpenditure}
                  onChange={(e) =>
                    setForm({ ...form, reportedExpenditure: e.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Department
                </label>
                <input
                  type="text"
                  value={form.department}
                  onChange={(e) => setForm({ ...form, department: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Status
                </label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none"
                >
                  {PROJECT_STATUSES.map((st) => (
                    <option key={st} value={st}>
                      {st}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1">
                  Progress ({clampPercent(form.progress)}%)
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={form.progress}
                  onChange={(e) => setForm({ ...form, progress: e.target.value })}
                  className="w-full accent-emerald-600 mt-2"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Project Description
              </label>
              <textarea
                rows={2}
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                placeholder="Brief scope of road work..."
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 transition cursor-pointer"
            >
              {editingId ? <CheckCircle2 className="h-4 w-4 text-emerald-400" /> : <Plus className="h-4 w-4 text-emerald-400" />}
              {editingId ? 'Save Project Changes' : 'Add Demo Project'}
            </button>
          </form>
        </div>

        {/* Add Construction Photo Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm self-start">
          <h2 className="text-lg font-bold text-navy-900 flex items-center gap-2 mb-4">
            <Camera className="h-5 w-5 text-emerald-600" />
            Add Construction Photo
          </h2>
          <form onSubmit={handleAddPhoto} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Select Project
              </label>
              <select
                value={photoProjectId}
                onChange={(e) => setPhotoProjectId(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:outline-none"
              >
                {projects.map((p) => (
                  <option key={p.id} value={p.id}>
                    {p.roadName}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Choose Preset Photo
              </label>
              <select
                value={photoUrl}
                onChange={(e) => setPhotoUrl(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:outline-none"
              >
                {PHOTO_PRESETS.map((preset) => (
                  <option key={preset.url} value={preset.url}>
                    {preset.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Or Custom Image URL
              </label>
              <input
                type="url"
                value={photoUrl}
                onChange={(e) => setPhotoUrl(e.target.value)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Photo Caption
              </label>
              <input
                type="text"
                value={photoCaption}
                onChange={(e) => setPhotoCaption(e.target.value)}
                placeholder="e.g. Asphalt laying phase 2"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-emerald-500 transition cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              Attach Photo to Project
            </button>
          </form>
        </div>
      </div>

      {/* Manage Existing Projects Table */}
      <div className="mt-10 rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-lg font-bold text-navy-900">
            Manage Demo Projects ({projects.length})
          </h2>
          <DemoBadge />
        </div>
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-xs">
            <thead className="bg-slate-50 text-slate-600">
              <tr>
                <th className="px-4 py-3 font-semibold">ID &amp; Road Name</th>
                <th className="px-4 py-3 font-semibold">District</th>
                <th className="px-4 py-3 font-semibold">Approved / Spent</th>
                <th className="px-4 py-3 font-semibold">Status</th>
                <th className="px-4 py-3 font-semibold">Progress</th>
                <th className="px-4 py-3 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {projects.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3">
                    <span className="font-mono text-[11px] text-slate-400 block">{p.id}</span>
                    <span className="font-bold text-navy-900">{p.roadName}</span>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{p.district}</td>
                  <td className="px-4 py-3">
                    <span className="font-semibold text-navy-900 block">
                      {formatINR(p.approvedBudget)}
                    </span>
                    <span className="text-emerald-700">
                      Spent: {formatINR(p.reportedExpenditure)}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <StatusBadge status={p.status} />
                  </td>
                  <td className="px-4 py-3 font-bold text-navy-900">
                    {clampPercent(p.progress)}%
                  </td>
                  <td className="px-4 py-3 text-right">
                    <button
                      type="button"
                      onClick={() => handleEditClick(p)}
                      className="inline-flex items-center gap-1 rounded-lg bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 cursor-pointer"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
