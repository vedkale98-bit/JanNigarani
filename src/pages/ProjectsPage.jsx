import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  Search,
  LayoutGrid,
  Table as TableIcon,
  RotateCcw,
  ArrowUpDown,
  FolderSearch,
  ExternalLink,
  Download,
} from 'lucide-react';
import { ProjectCard } from '../components/ProjectCard';
import { StatusBadge } from '../components/StatusBadge';
import { formatINR, formatDate, clampPercent } from '../utils/formatters';

export function ProjectsPage({ projects }) {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery] = useState(searchParams.get('q') || '');
  const [districtFilter, setDistrictFilter] = useState('All');
  const [departmentFilter, setDepartmentFilter] = useState('All');
  const [statusFilter, setStatusFilter] = useState('All');
  const [sortBy, setSortBy] = useState('budget_desc');
  const [viewMode, setViewMode] = useState('cards');

  const districts = useMemo(
    () => ['All', ...Array.from(new Set(projects.map((p) => p.district))).sort()],
    [projects]
  );

  const departments = useMemo(
    () => ['All', ...Array.from(new Set(projects.map((p) => p.department))).sort()],
    [projects]
  );

  const statuses = ['All', 'Tender Approved', 'In Progress', 'Delayed', 'Completed'];

  const filteredProjects = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = projects.filter((p) => {
      const matchesQuery =
        !q ||
        p.roadName.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q) ||
        p.district.toLowerCase().includes(q) ||
        p.contractorName.toLowerCase().includes(q) ||
        p.id.toLowerCase().includes(q);
      const matchesDistrict = districtFilter === 'All' || p.district === districtFilter;
      const matchesDept = departmentFilter === 'All' || p.department === departmentFilter;
      const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
      return matchesQuery && matchesDistrict && matchesDept && matchesStatus;
    });

    return [...list].sort((a, b) => {
      switch (sortBy) {
        case 'budget_desc':
          return b.approvedBudget - a.approvedBudget;
        case 'budget_asc':
          return a.approvedBudget - b.approvedBudget;
        case 'progress_desc':
          return b.progress - a.progress;
        case 'progress_asc':
          return a.progress - b.progress;
        case 'name_asc':
          return a.roadName.localeCompare(b.roadName);
        default:
          return 0;
      }
    });
  }, [projects, query, districtFilter, departmentFilter, statusFilter, sortBy]);

  const clearFilters = () => {
    setQuery('');
    setDistrictFilter('All');
    setDepartmentFilter('All');
    setStatusFilter('All');
    setSortBy('budget_desc');
    setSearchParams({});
  };

  const handleExportCsv = () => {
    const headers = [
      'Project ID',
      'Road Name',
      'District',
      'Location',
      'Department',
      'Contractor',
      'Approved Budget (INR)',
      'Funds Released (INR)',
      'Reported Expenditure (INR)',
      'Status',
      'Progress (%)',
      'Start Date',
      'Expected Completion',
    ];
    const escapeCell = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
    const rows = filteredProjects.map((p) =>
      [
        p.id,
        p.roadName,
        p.district,
        p.location,
        p.department,
        p.contractorName,
        p.approvedBudget,
        p.fundsReleased,
        p.reportedExpenditure,
        p.status,
        p.progress,
        p.startDate,
        p.expectedCompletionDate,
      ]
        .map(escapeCell)
        .join(',')
    );
    const csv = [headers.map(escapeCell).join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'jannigrani-maharashtra-road-projects.csv';
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <span className="inline-block rounded-full bg-emerald-50 border border-emerald-200 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700 mb-2">
            Public Works Registry
          </span>
          <h1 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">
            Maharashtra Road Projects
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Search, filter, and inspect public road construction works across Maharashtra districts.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start">
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={filteredProjects.length === 0}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-navy-900 shadow-xs hover:bg-slate-50 disabled:opacity-50 transition cursor-pointer"
          >
            <Download className="h-3.5 w-3.5 text-emerald-600" />
            Export CSV
          </button>

          {/* View Toggle */}
          <div className="inline-flex rounded-xl border border-slate-200 bg-white p-1 shadow-xs">
            <button
              type="button"
              onClick={() => setViewMode('cards')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                viewMode === 'cards'
                  ? 'bg-navy-900 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
              Cards
            </button>
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                viewMode === 'table'
                  ? 'bg-navy-900 text-white'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              <TableIcon className="h-4 w-4" />
              Table
            </button>
          </div>
        </div>
      </div>

      {/* Filters & Search Bar */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 shadow-sm mb-8">
        <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-5">
          <div className="relative lg:col-span-2">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search road, ID, location, or contractor..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm text-slate-900 focus:border-emerald-500 focus:bg-white focus:outline-none"
            />
          </div>

          <select
            value={districtFilter}
            onChange={(e) => setDistrictFilter(e.target.value)}
            aria-label="Filter by District"
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 focus:border-emerald-500 focus:bg-white focus:outline-none"
          >
            {districts.map((d) => (
              <option key={d} value={d}>
                {d === 'All' ? 'All Districts' : d}
              </option>
            ))}
          </select>

          <select
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
            aria-label="Filter by Department"
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 focus:border-emerald-500 focus:bg-white focus:outline-none"
          >
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept === 'All' ? 'All Departments' : dept}
              </option>
            ))}
          </select>

          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            aria-label="Filter by Status"
            className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-800 focus:border-emerald-500 focus:bg-white focus:outline-none"
          >
            {statuses.map((st) => (
              <option key={st} value={st}>
                {st === 'All' ? 'All Statuses' : st}
              </option>
            ))}
          </select>
        </div>

        <div className="mt-4 pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-3">
          <p className="text-xs font-medium text-slate-600">
            Showing <span className="font-bold text-navy-900">{filteredProjects.length}</span> of{' '}
            {projects.length} road projects
          </p>

          <div className="flex items-center gap-3">
            <div className="inline-flex items-center gap-1.5 text-xs text-slate-600">
              <ArrowUpDown className="h-3.5 w-3.5 text-slate-400" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                aria-label="Sort projects"
                className="rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-medium text-slate-800 focus:outline-none"
              >
                <option value="budget_desc">Highest Approved Budget</option>
                <option value="budget_asc">Lowest Approved Budget</option>
                <option value="progress_desc">Highest Progress %</option>
                <option value="progress_asc">Lowest Progress %</option>
                <option value="name_asc">Road Name (A-Z)</option>
              </select>
            </div>

            <button
              type="button"
              onClick={clearFilters}
              className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 transition cursor-pointer"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Reset
            </button>
          </div>
        </div>
      </div>

      {/* Empty State */}
      {filteredProjects.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-12 text-center">
          <FolderSearch className="mx-auto h-12 w-12 text-slate-400" />
          <h3 className="mt-3 text-lg font-bold text-navy-900">
            No matching road projects found
          </h3>
          <p className="mt-1 text-sm text-slate-500">
            Try adjusting your search keywords, district, department, or status filters.
          </p>
          <button
            type="button"
            onClick={clearFilters}
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-navy-900 px-4 py-2.5 text-sm font-semibold text-white hover:bg-navy-800 transition cursor-pointer"
          >
            <RotateCcw className="h-4 w-4" />
            Clear All Filters
          </button>
        </div>
      ) : viewMode === 'cards' ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
          <table className="min-w-full divide-y divide-slate-200 text-left text-xs">
            <thead className="bg-navy-900 text-white">
              <tr>
                <th className="px-4 py-3 font-semibold">Project ID &amp; Road Name</th>
                <th className="px-4 py-3 font-semibold">District &amp; Location</th>
                <th className="px-4 py-3 font-semibold">Department &amp; Contractor</th>
                <th className="px-4 py-3 font-semibold">Approved</th>
                <th className="px-4 py-3 font-semibold">Released</th>
                <th className="px-4 py-3 font-semibold">Expenditure</th>
                <th className="px-4 py-3 font-semibold">Timeline</th>
                <th className="px-4 py-3 font-semibold">Status &amp; Progress</th>
                <th className="px-4 py-3 font-semibold text-right">Details</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProjects.map((p) => (
                <tr key={p.id} className="hover:bg-slate-50 transition">
                  <td className="px-4 py-3.5">
                    <span className="font-mono text-[11px] text-slate-500 block">
                      {p.id}
                    </span>
                    <Link
                      to={`/projects/${p.id}`}
                      className="font-bold text-navy-900 hover:text-emerald-700"
                    >
                      {p.roadName}
                    </Link>
                  </td>
                  <td className="px-4 py-3.5 text-slate-600">
                    <span className="font-semibold text-slate-800 block">{p.district}</span>
                    <span className="line-clamp-1 max-w-[180px]">{p.location}</span>
                  </td>
                  <td className="px-4 py-3.5 text-slate-600">
                    <span className="font-medium text-slate-800 block">{p.department}</span>
                    <span>{p.contractorName}</span>
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-navy-900 whitespace-nowrap">
                    {formatINR(p.approvedBudget)}
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-sky-700 whitespace-nowrap">
                    {formatINR(p.fundsReleased)}
                  </td>
                  <td className="px-4 py-3.5 font-semibold text-emerald-700 whitespace-nowrap">
                    {formatINR(p.reportedExpenditure)}
                  </td>
                  <td className="px-4 py-3.5 text-slate-600 whitespace-nowrap">
                    <div>Start: {formatDate(p.startDate)}</div>
                    <div>Target: {formatDate(p.expectedCompletionDate)}</div>
                  </td>
                  <td className="px-4 py-3.5 whitespace-nowrap">
                    <StatusBadge status={p.status} />
                    <div className="mt-1.5 flex items-center gap-2">
                      <div className="h-1.5 w-16 rounded-full bg-slate-200 overflow-hidden">
                        <div
                          className="h-full bg-emerald-500"
                          style={{ width: `${clampPercent(p.progress)}%` }}
                        />
                      </div>
                      <span className="font-bold text-navy-900">
                        {clampPercent(p.progress)}%
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3.5 text-right whitespace-nowrap">
                    <Link
                      to={`/projects/${p.id}`}
                      className="inline-flex items-center gap-1 rounded-lg bg-slate-100 px-2.5 py-1.5 font-semibold text-navy-900 hover:bg-navy-900 hover:text-white transition"
                    >
                      Inspect
                      <ExternalLink className="h-3 w-3" />
                    </Link>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
