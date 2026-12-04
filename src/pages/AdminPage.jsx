import { useEffect, useRef, useState } from 'react';
import {
  Plus,
  Pencil,
  Trash2,
  RotateCcw,
  CheckCircle2,
  Camera,
  ShieldCheck,
  X,
  MessageSquareText,
  Upload,
} from 'lucide-react';
import { apiRequest } from '../utils/api';
import {
  PHOTO_PRESETS,
  PROJECT_STATUSES,
  FEEDBACK_STATUSES,
} from '../data/projectsData';
import { formatINR, clampPercent } from '../utils/formatters';
import { StatusBadge } from '../components/StatusBadge';

function compressImageFile(file, maxWidth = 1200) {
  return new Promise((resolve, reject) => {
    if (!file || !file.type.startsWith('image/')) {
      reject(new Error('Please select a valid image file (JPG, PNG, or WebP).'));
      return;
    }
    if (file.size > 10 * 1024 * 1024) {
      reject(new Error('Image must be smaller than 10 MB.'));
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    const img = new Image();
    img.onload = () => {
      try {
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const width = Math.round(img.width * scale);
        const height = Math.round(img.height * scale);
        const canvas = document.createElement('canvas');
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx.drawImage(img, 0, 0, width, height);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.8);
        URL.revokeObjectURL(objectUrl);
        resolve(dataUrl);
      } catch {
        URL.revokeObjectURL(objectUrl);
        reject(new Error('Could not process the selected image.'));
      }
    };
    img.onerror = () => {
      URL.revokeObjectURL(objectUrl);
      reject(new Error('Unable to load the selected image.'));
    };
    img.src = objectUrl;
  });
}

const EMPTY_FORM = {
  id: '',
  roadName: '',
  location: '',
  district: 'Pune',
  department: 'Public Works Department (PWD)',
  contractorName: '',
  contractorContact: '',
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

export function AdminPage({
  projects,
  session,
  onAddProject,
  onUpdateProject,
  onDeleteProject,
  onAddPhoto,
  onRestoreDefaults,
}) {
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(EMPTY_FORM);
  const [photoProjectId, setPhotoProjectId] = useState(projects[0]?.id || '');
  const activePhotoProjectId = photoProjectId || projects[0]?.id || '';
  const [photoUrl, setPhotoUrl] = useState(PHOTO_PRESETS[0].url);
  const [localPhoto, setLocalPhoto] = useState(null);
  const [photoCaption, setPhotoCaption] = useState('');
  const photoInputRef = useRef(null);
  const [feedbackList, setFeedbackList] = useState([]);
  const [saving, setSaving] = useState(false);
  const [toast, setToast] = useState('');
  const [formError, setFormError] = useState('');

  useEffect(() => {
    apiRequest('/api/feedback')
      .then((data) => setFeedbackList(data.feedback || []))
      .catch(() => {});
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 4500);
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
      contractorContact: project.contractorContact || '',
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');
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

    setSaving(true);
    try {
      if (editingId) {
        await onUpdateProject(editingId, payload);
        showToast(`Updated project "${payload.roadName}" in database.`);
        setEditingId(null);
        setForm(EMPTY_FORM);
      } else {
        const created = await onAddProject(payload);
        showToast(`Published new project "${created.roadName}" (${created.id}).`);
        setForm(EMPTY_FORM);
      }
    } catch (err) {
      setFormError(err.message || 'Failed to save project.');
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (project) => {
    if (!window.confirm(`Delete project "${project.roadName}" (${project.id})?`)) {
      return;
    }
    try {
      await onDeleteProject(project.id);
      if (editingId === project.id) handleCancelEdit();
      showToast(`Removed project "${project.roadName}".`);
    } catch (err) {
      setFormError(err.message || 'Failed to delete project.');
    }
  };

  const handleLocalFileChange = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setFormError('');
    try {
      const dataUrl = await compressImageFile(file);
      setLocalPhoto({ name: file.name, dataUrl });
    } catch (err) {
      setLocalPhoto(null);
      if (photoInputRef.current) photoInputRef.current.value = '';
      setFormError(err.message || 'Unable to read selected image.');
    }
  };

  const clearLocalPhoto = () => {
    setLocalPhoto(null);
    if (photoInputRef.current) photoInputRef.current.value = '';
  };

  const handleAddPhoto = async (e) => {
    e.preventDefault();
    if (!activePhotoProjectId) return;
    setFormError('');
    try {
      const chosenUrl = localPhoto?.dataUrl || photoUrl.trim() || PHOTO_PRESETS[0].url;
      const updated = await onAddPhoto(activePhotoProjectId, {
        url: chosenUrl,
        caption: photoCaption.trim(),
      });
      setPhotoCaption('');
      clearLocalPhoto();
      showToast(`Attached site photo to "${updated.roadName}".`);
    } catch (err) {
      setFormError(err.message || 'Failed to attach photo.');
    }
  };

  const handleFeedbackUpdate = async (entryId, nextStatus, adminNote) => {
    try {
      const data = await apiRequest(`/api/feedback/${encodeURIComponent(entryId)}`, {
        method: 'PATCH',
        body: JSON.stringify({ status: nextStatus, adminNote }),
      });
      setFeedbackList((prev) =>
        prev.map((item) => (item.id === entryId ? data.entry : item))
      );
      showToast(`Updated observation ${data.entry.referenceNo} to "${nextStatus}".`);
    } catch (err) {
      setFormError(err.message || 'Failed to update observation.');
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700 mb-2">
            <ShieldCheck className="h-3.5 w-3.5" />
            Authorized Official Session &bull; {session?.department || 'Public Works'}
          </span>
          <h1 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">
            Department Administration Portal
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Create or update road infrastructure records, publish expenditure figures, attach inspection photos, and resolve citizen observations.
          </p>
        </div>

        <button
          type="button"
          onClick={async () => {
            if (!window.confirm('Restore baseline Maharashtra road registry records?')) return;
            await onRestoreDefaults();
            handleCancelEdit();
            showToast('Restored baseline Maharashtra road registry.');
          }}
          className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition self-start cursor-pointer"
        >
          <RotateCcw className="h-4 w-4" />
          Restore Baseline Registry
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
              {editingId ? `Edit Project (${editingId})` : 'Publish New Road Project'}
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
              disabled={saving}
              className="inline-flex items-center gap-2 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 disabled:opacity-60 transition cursor-pointer"
            >
              {editingId ? (
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
              ) : (
                <Plus className="h-4 w-4 text-emerald-400" />
              )}
              {saving
                ? 'Saving...'
                : editingId
                ? 'Save Project Changes'
                : 'Publish Road Project'}
            </button>
          </form>
        </div>

        {/* Add Construction Photo Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm self-start">
          <h2 className="text-lg font-bold text-navy-900 flex items-center gap-2 mb-4">
            <Camera className="h-5 w-5 text-emerald-600" />
            Attach Inspection Photo
          </h2>
          <form onSubmit={handleAddPhoto} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Select Project
              </label>
              <select
                value={activePhotoProjectId}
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
                Upload Image from Device
              </label>
              <input
                ref={photoInputRef}
                type="file"
                accept="image/*"
                onChange={handleLocalFileChange}
                className="block w-full rounded-xl border border-dashed border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-navy-900 file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white hover:file:bg-navy-800 cursor-pointer"
              />
              {localPhoto ? (
                <div className="mt-2 rounded-xl border border-emerald-200 bg-emerald-50 p-2.5">
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-medium text-emerald-900 truncate">
                      <Upload className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                      {localPhoto.name}
                    </span>
                    <button
                      type="button"
                      onClick={clearLocalPhoto}
                      className="inline-flex items-center gap-1 text-[11px] font-semibold text-rose-600 hover:text-rose-700 cursor-pointer shrink-0"
                    >
                      <X className="h-3.5 w-3.5" />
                      Remove
                    </button>
                  </div>
                  <img
                    src={localPhoto.dataUrl}
                    alt="Selected site preview"
                    className="h-28 w-full rounded-lg object-cover border border-emerald-200"
                  />
                </div>
              ) : (
                <p className="mt-1 text-[11px] text-slate-500">
                  Choose a photo from your computer or phone, or pick a URL below.
                </p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Site Image Template
              </label>
              <select
                value={photoUrl}
                onChange={(e) => setPhotoUrl(e.target.value)}
                disabled={Boolean(localPhoto)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:outline-none disabled:opacity-50"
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
                Custom Image URL
              </label>
              <input
                type="url"
                value={photoUrl}
                onChange={(e) => setPhotoUrl(e.target.value)}
                disabled={Boolean(localPhoto)}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-xs focus:outline-none disabled:opacity-50"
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
            Manage Road Projects ({projects.length})
          </h2>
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
                <th className="px-4 py-3 font-semibold text-right">Actions</th>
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
                  <td className="px-4 py-3 text-right whitespace-nowrap space-x-2">
                    <button
                      type="button"
                      onClick={() => handleEditClick(p)}
                      className="inline-flex items-center gap-1 rounded-lg bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-800 cursor-pointer"
                    >
                      <Pencil className="h-3.5 w-3.5" />
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(p)}
                      className="inline-flex items-center gap-1 rounded-lg border border-rose-200 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-700 hover:bg-rose-100 cursor-pointer"
                      title="Delete project"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Citizen Observation Review Queue */}
      <div className="mt-10 rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 flex items-center gap-2">
          <MessageSquareText className="h-5 w-5 text-emerald-600" />
          <h2 className="text-lg font-bold text-navy-900">
            Citizen Observations Queue ({feedbackList.length})
          </h2>
        </div>

        {feedbackList.length === 0 ? (
          <p className="p-6 text-xs text-slate-500">No citizen observations submitted yet.</p>
        ) : (
          <div className="divide-y divide-slate-100">
            {feedbackList.map((item) => (
              <FeedbackAdminRow
                key={item.id}
                item={item}
                onSave={handleFeedbackUpdate}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function FeedbackAdminRow({ item, onSave }) {
  const [status, setStatus] = useState(item.status);
  const [note, setNote] = useState(item.adminNote || '');
  const [saving, setSaving] = useState(false);

  const handleSave = async () => {
    setSaving(true);
    await onSave(item.id, status, note);
    setSaving(false);
  };

  return (
    <div className="p-5 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
      <div className="space-y-1 max-w-2xl">
        <div className="flex flex-wrap items-center gap-2 text-xs">
          <span className="font-mono font-bold text-navy-900 bg-slate-100 px-2 py-0.5 rounded">
            {item.referenceNo}
          </span>
          <span className="font-bold text-navy-900">{item.projectName}</span>
          <span className="text-slate-500">by {item.citizenName}</span>
        </div>
        <p className="text-xs text-slate-700">{item.description}</p>
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-navy-900"
        >
          {FEEDBACK_STATUSES.map((st) => (
            <option key={st} value={st}>
              {st}
            </option>
          ))}
        </select>
        <input
          type="text"
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="Official remark..."
          className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1.5 text-xs text-slate-800 sm:w-56"
        />
        <button
          type="button"
          onClick={handleSave}
          disabled={saving}
          className="rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-emerald-500 disabled:opacity-60 cursor-pointer"
        >
          {saving ? 'Saving...' : 'Update'}
        </button>
      </div>
    </div>
  );
}
