import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts';
import { IndianRupee, AlertCircle, ArrowRight, Wallet, CheckCircle2, Coins } from 'lucide-react';
import { formatINR, formatCompactINR } from '../utils/formatters';
import { DemoBadge } from '../components/DemoBadge';

export function MoneyTrackerPage({ projects }) {
  const [selectedId, setSelectedId] = useState(projects[0]?.id || '');

  const selectedProject =
    projects.find((p) => p.id === selectedId) || projects[0];

  const totalApproved = projects.reduce((s, p) => s + (Number(p.approvedBudget) || 0), 0);
  const totalReleased = projects.reduce((s, p) => s + (Number(p.fundsReleased) || 0), 0);
  const totalSpent = projects.reduce((s, p) => s + (Number(p.reportedExpenditure) || 0), 0);
  const totalUnspentReleased = projects.reduce(
    (s, p) => s + Math.max(0, (Number(p.fundsReleased) || 0) - (Number(p.reportedExpenditure) || 0)),
    0
  );

  const selectedUnspentReleased = selectedProject
    ? Math.max(
        0,
        (Number(selectedProject.fundsReleased) || 0) -
          (Number(selectedProject.reportedExpenditure) || 0)
      )
    : 0;

  const comparisonData = projects.map((p) => {
    const released = Number(p.fundsReleased) || 0;
    const spent = Number(p.reportedExpenditure) || 0;
    return {
      name: p.roadName.length > 16 ? `${p.roadName.slice(0, 16)}…` : p.roadName,
      fullName: p.roadName,
      Approved: Math.round((Number(p.approvedBudget) || 0) / 100000),
      Released: Math.round(released / 100000),
      Expenditure: Math.round(spent / 100000),
    };
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center gap-2 mb-2">
          <DemoBadge />
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Public Fund Accounting View
          </span>
        </div>
        <h1 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">
          Money Tracker: Budget vs. Release vs. Expenditure
        </h1>
        <p className="mt-1 text-sm text-slate-600 max-w-3xl">
          Understand the difference between what was sanctioned on paper, what was actually released by the treasury, and what has been reported as spent on the ground.
        </p>
      </div>

      {/* Important Accounting Distinction Banner */}
      <div className="mb-8 rounded-2xl border border-amber-300 bg-amber-50 p-5 flex items-start gap-3">
        <AlertCircle className="h-5 w-5 text-amber-700 shrink-0 mt-0.5" />
        <div className="text-xs sm:text-sm text-amber-950 space-y-1">
          <p className="font-bold">
            Important Financial Distinction (DEMO DATA)
          </p>
          <p className="leading-relaxed">
            <strong>Approved Project Cost</strong> is the upper sanction limit,{' '}
            <strong>Amount Released</strong> is the tranche transferred to the implementing agency, and{' '}
            <strong>Reported Expenditure</strong> is the billed work value.{' '}
            <strong>Unspent Released Funds</strong> equals <em>Amount Released minus Reported Expenditure</em> where supported by sample records. The difference between Approved Cost and Expenditure is <strong>not</strong> assumed to be an available government cash balance.
          </p>
        </div>
      </div>

      {/* Aggregate 4 Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 mb-10">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex items-center justify-between text-xs font-semibold uppercase text-slate-500">
            <span>Approved Cost</span>
            <IndianRupee className="h-4 w-4 text-navy-900" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-navy-900">
            {formatCompactINR(totalApproved)}
          </p>
          <p className="mt-1 text-xs text-slate-500">{formatINR(totalApproved)}</p>
        </div>

        <div className="rounded-2xl border border-sky-200 bg-sky-50/40 p-5 shadow-sm">
          <div className="flex items-center justify-between text-xs font-semibold uppercase text-sky-700">
            <span>Amount Released</span>
            <Wallet className="h-4 w-4 text-sky-700" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-sky-900">
            {formatCompactINR(totalReleased)}
          </p>
          <p className="mt-1 text-xs text-sky-700">
            {totalApproved > 0 ? Math.round((totalReleased / totalApproved) * 100) : 0}% of approved
          </p>
        </div>

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/40 p-5 shadow-sm">
          <div className="flex items-center justify-between text-xs font-semibold uppercase text-emerald-700">
            <span>Reported Expenditure</span>
            <CheckCircle2 className="h-4 w-4 text-emerald-700" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-emerald-900">
            {formatCompactINR(totalSpent)}
          </p>
          <p className="mt-1 text-xs text-emerald-700">
            {totalReleased > 0 ? Math.round((totalSpent / totalReleased) * 100) : 0}% of released
          </p>
        </div>

        <div className="rounded-2xl border border-amber-200 bg-amber-50/40 p-5 shadow-sm">
          <div className="flex items-center justify-between text-xs font-semibold uppercase text-amber-800">
            <span>Unspent Released Funds</span>
            <Coins className="h-4 w-4 text-amber-700" />
          </div>
          <p className="mt-2 text-2xl font-extrabold text-amber-900">
            {formatCompactINR(totalUnspentReleased)}
          </p>
          <p className="mt-1 text-xs text-amber-800">Released minus reported spend</p>
        </div>
      </div>

      {/* Interactive Single-Project Inspector */}
      {selectedProject && (
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm mb-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <div>
              <h2 className="text-lg font-bold text-navy-900">
                Inspect Individual Project Fund Flow
              </h2>
              <p className="text-xs text-slate-500">
                Select any Maharashtra demo project to inspect its 3-stage money flow.
              </p>
            </div>
            <select
              value={selectedProject.id}
              onChange={(e) => setSelectedId(e.target.value)}
              aria-label="Select project for money tracker"
              className="rounded-xl border border-slate-200 bg-slate-50 px-3.5 py-2.5 text-sm font-medium text-navy-900 focus:border-emerald-500 focus:bg-white focus:outline-none"
            >
              {projects.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.roadName} ({p.district})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
            <div className="rounded-xl bg-slate-50 p-4 border border-slate-200">
              <p className="text-xs text-slate-500">1. Approved Project Cost</p>
              <p className="mt-1 text-xl font-extrabold text-navy-900">
                {formatINR(selectedProject.approvedBudget)}
              </p>
            </div>
            <div className="rounded-xl bg-sky-50 p-4 border border-sky-200">
              <p className="text-xs text-sky-700">2. Amount Released</p>
              <p className="mt-1 text-xl font-extrabold text-sky-900">
                {formatINR(selectedProject.fundsReleased)}
              </p>
            </div>
            <div className="rounded-xl bg-emerald-50 p-4 border border-emerald-200">
              <p className="text-xs text-emerald-700">3. Reported Expenditure</p>
              <p className="mt-1 text-xl font-extrabold text-emerald-900">
                {formatINR(selectedProject.reportedExpenditure)}
              </p>
            </div>
            <div className="rounded-xl bg-amber-50 p-4 border border-amber-200">
              <p className="text-xs text-amber-800">4. Unspent Released Funds</p>
              <p className="mt-1 text-xl font-extrabold text-amber-900">
                {formatINR(selectedUnspentReleased)}
              </p>
            </div>
          </div>

          <div className="mt-4 flex justify-end">
            <Link
              to={`/projects/${selectedProject.id}`}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:underline"
            >
              View full details for {selectedProject.roadName}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      )}

      {/* Multi-Project Grouped Bar Chart */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-navy-900">
              Project-by-Project Financial Comparison
            </h2>
            <p className="text-xs text-slate-500">
              Approved vs. Released vs. Reported Expenditure in ₹ Lakhs (DEMO DATA)
            </p>
          </div>
          <DemoBadge />
        </div>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={comparisonData}
              margin={{ top: 10, right: 16, left: 0, bottom: 36 }}
            >
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis
                dataKey="name"
                tick={{ fontSize: 11, fill: '#475569' }}
                angle={-22}
                textAnchor="end"
                interval={0}
              />
              <YAxis
                tick={{ fontSize: 11, fill: '#475569' }}
                tickFormatter={(v) => `₹${v}L`}
              />
              <Tooltip
                formatter={(value) => [`₹${value} Lakhs`, '']}
                labelFormatter={(_, payload) =>
                  payload?.[0]?.payload?.fullName || ''
                }
                contentStyle={{
                  borderRadius: '12px',
                  border: '1px solid #e2e8f0',
                  fontSize: '12px',
                }}
              />
              <Legend wrapperStyle={{ fontSize: '12px', paddingTop: '8px' }} />
              <Bar dataKey="Approved" name="Approved (₹L)" fill="#0f2342" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Released" name="Released (₹L)" fill="#0284c7" radius={[4, 4, 0, 0]} />
              <Bar dataKey="Expenditure" name="Expenditure (₹L)" fill="#10b981" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Summary Table */}
      <div className="overflow-x-auto rounded-2xl border border-slate-200 bg-white shadow-sm">
        <table className="min-w-full divide-y divide-slate-200 text-left text-xs">
          <thead className="bg-navy-900 text-white">
            <tr>
              <th className="px-4 py-3 font-semibold">Road Project</th>
              <th className="px-4 py-3 font-semibold">District</th>
              <th className="px-4 py-3 font-semibold">Approved Cost</th>
              <th className="px-4 py-3 font-semibold">Amount Released</th>
              <th className="px-4 py-3 font-semibold">Reported Expenditure</th>
              <th className="px-4 py-3 font-semibold">Unspent Released</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {projects.map((p) => {
              const unspent = Math.max(
                0,
                (Number(p.fundsReleased) || 0) - (Number(p.reportedExpenditure) || 0)
              );
              return (
                <tr key={p.id} className="hover:bg-slate-50">
                  <td className="px-4 py-3 font-bold text-navy-900">
                    <Link to={`/projects/${p.id}`} className="hover:text-emerald-700">
                      {p.roadName}
                    </Link>
                  </td>
                  <td className="px-4 py-3 text-slate-600">{p.district}</td>
                  <td className="px-4 py-3 font-semibold text-navy-900">
                    {formatINR(p.approvedBudget)}
                  </td>
                  <td className="px-4 py-3 font-semibold text-sky-700">
                    {formatINR(p.fundsReleased)}
                  </td>
                  <td className="px-4 py-3 font-semibold text-emerald-700">
                    {formatINR(p.reportedExpenditure)}
                  </td>
                  <td className="px-4 py-3 font-semibold text-amber-800">
                    {formatINR(unspent)}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}
