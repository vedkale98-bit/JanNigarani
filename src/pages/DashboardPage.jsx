import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  AreaChart,
  Area,
} from 'recharts';
import {
  Route,
  IndianRupee,
  Wallet,
  TrendingUp,
  CheckCircle2,
  Clock,
} from 'lucide-react';
import { MONTHLY_EXPENDITURE_TRENDS } from '../data/projectsData';
import { formatCompactINR, formatINR } from '../utils/formatters';
import { StatCard } from '../components/StatCard';
import { DemoBadge } from '../components/DemoBadge';

const STATUS_COLORS = {
  Completed: '#10b981',
  'In Progress': '#0284c7',
  Delayed: '#f43f5e',
  'Tender Approved': '#6366f1',
};

/** Custom tick that wraps long road names into two lines cleanly */
function CustomBarTick({ x, y, payload }) {
  const raw = payload?.value || '';
  // Split into two lines of max 12 chars each
  const words = raw.replace('…', '').split(' ');
  const lines = [];
  let current = '';
  for (const word of words) {
    if ((current + (current ? ' ' : '') + word).length <= 12) {
      current = current ? `${current} ${word}` : word;
    } else {
      if (current) lines.push(current);
      current = word.length > 12 ? `${word.slice(0, 11)}…` : word;
    }
  }
  if (current) lines.push(current);
  const displayLines = lines.slice(0, 2);
  if (lines.length > 2) {
    displayLines[1] = `${displayLines[1].slice(0, 10)}…`;
  }

  return (
    <g transform={`translate(${x},${y})`}>
      {displayLines.map((line, i) => (
        <text
          key={i}
          x={0}
          y={0}
          dy={14 + i * 13}
          textAnchor="middle"
          fill="#475569"
          fontSize={10}
        >
          {line}
        </text>
      ))}
    </g>
  );
}

export function DashboardPage({ projects }) {
  const totalProjects = projects.length;
  const totalApproved = projects.reduce((s, p) => s + (Number(p.approvedBudget) || 0), 0);
  const totalReleased = projects.reduce((s, p) => s + (Number(p.fundsReleased) || 0), 0);
  const totalExpenditure = projects.reduce((s, p) => s + (Number(p.reportedExpenditure) || 0), 0);
  const completedCount = projects.filter((p) => p.status === 'Completed').length;
  const ongoingCount = projects.filter(
    (p) => p.status === 'In Progress' || p.status === 'Delayed' || p.status === 'Tender Approved'
  ).length;

  // Bar Chart data: Approved vs Expenditure (in Lakhs) — short labels
  const budgetComparisonData = projects.slice(0, 8).map((p) => {
    // Keep only first 2 meaningful words for clean X-axis labels
    const shortWords = p.roadName.split(' ').slice(0, 2).join(' ');
    return {
      name: shortWords.length > 14 ? `${shortWords.slice(0, 13)}…` : shortWords,
      fullName: p.roadName,
      Approved: Math.round((Number(p.approvedBudget) || 0) / 100000),
      Expenditure: Math.round((Number(p.reportedExpenditure) || 0) / 100000),
    };
  });

  // Pie Chart data: Status Distribution
  const statusMap = projects.reduce((acc, p) => {
    acc[p.status] = (acc[p.status] || 0) + 1;
    return acc;
  }, {});
  const statusChartData = Object.entries(statusMap).map(([name, value]) => ({
    name,
    value,
  }));

  // Monthly Trend data (in Lakhs) — shorten month labels e.g. "Jan '25"
  const monthlyData = MONTHLY_EXPENDITURE_TRENDS.map((item) => {
    const parts = item.month.split(' ');
    const shortMonth = parts[0]; // "Jan", "Feb", etc.
    return {
      month: shortMonth,
      fullMonth: item.month,
      Released: Math.round(item.released / 100000),
      Expenditure: Math.round(item.expenditure / 100000),
    };
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <DemoBadge />
            <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
              Financial Overview
            </span>
          </div>
          <h1 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">
            Maharashtra Road Transparency Dashboard
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Aggregated sample overview of sanctioned road budgets, funds released, and reported expenditure.
          </p>
        </div>
      </div>

      {/* 6 KPI Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 mb-10">
        <StatCard
          title="Total Road Projects"
          value={totalProjects}
          subtitle="Across Maharashtra districts (DEMO)"
          icon={Route}
          accent="navy"
        />
        <StatCard
          title="Total Approved Value"
          value={formatCompactINR(totalApproved)}
          subtitle={formatINR(totalApproved)}
          icon={IndianRupee}
          accent="navy"
        />
        <StatCard
          title="Total Funds Released"
          value={formatCompactINR(totalReleased)}
          subtitle={formatINR(totalReleased)}
          icon={Wallet}
          accent="sky"
        />
        <StatCard
          title="Reported Expenditure"
          value={formatCompactINR(totalExpenditure)}
          subtitle={formatINR(totalExpenditure)}
          icon={TrendingUp}
          accent="emerald"
        />
        <StatCard
          title="Completed Projects"
          value={completedCount}
          subtitle="100% physical completion (DEMO)"
          icon={CheckCircle2}
          accent="emerald"
        />
        <StatCard
          title="Ongoing / Active Projects"
          value={ongoingCount}
          subtitle="In Progress, Delayed, or Approved"
          icon={Clock}
          accent="amber"
        />
      </div>

      {/* Charts Grid */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Bar Chart: Approved vs Expenditure */}
          <div className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between gap-2 mb-4">
              <div>
                <h2 className="text-lg font-bold text-navy-900">
                  Approved Budget vs. Reported Expenditure
                </h2>
                <p className="text-xs text-slate-500">
                  Values shown in ₹ Lakhs — hover bars for full project name (DEMO DATA)
                </p>
              </div>
              <DemoBadge />
            </div>

            {/* Legend above chart so it doesn't collide with X-axis */}
            <div className="flex flex-wrap items-center gap-4 mb-3">
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                <span className="inline-block h-3 w-3 rounded-sm" style={{ background: '#0f2342' }} />
                Approved Budget
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
                <span className="inline-block h-3 w-3 rounded-sm" style={{ background: '#10b981' }} />
                Reported Expenditure
              </span>
            </div>

            <div className="h-96 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={budgetComparisonData}
                  margin={{ top: 10, right: 16, left: 10, bottom: 56 }}
                  barCategoryGap="28%"
                  barGap={4}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis
                    dataKey="name"
                    tick={<CustomBarTick />}
                    interval={0}
                    height={56}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: '#475569' }}
                    tickFormatter={(v) => `₹${v}L`}
                    axisLine={false}
                    tickLine={false}
                    width={52}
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
                    cursor={{ fill: '#f1f5f9' }}
                  />
                  <Bar
                    dataKey="Approved"
                    name="Approved Budget (₹L)"
                    fill="#0f2342"
                    radius={[6, 6, 0, 0]}
                    maxBarSize={36}
                  />
                  <Bar
                    dataKey="Expenditure"
                    name="Reported Expenditure (₹L)"
                    fill="#10b981"
                    radius={[6, 6, 0, 0]}
                    maxBarSize={36}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

        {/* Pie Chart: Project Status Distribution */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="mb-4">
            <h2 className="text-lg font-bold text-navy-900">
              Project Status Distribution
            </h2>
            <p className="text-xs text-slate-500">
              Share of projects by current stage
            </p>
          </div>

          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusChartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={48}
                  outerRadius={76}
                  paddingAngle={4}
                  dataKey="value"
                >
                  {statusChartData.map((entry) => (
                    <Cell
                      key={entry.name}
                      fill={STATUS_COLORS[entry.name] || '#64748b'}
                    />
                  ))}
                </Pie>
                <Tooltip
                  formatter={(value) => [`${value} projects`, 'Count']}
                  contentStyle={{
                    borderRadius: '12px',
                    border: '1px solid #e2e8f0',
                    fontSize: '12px',
                  }}
                />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-2 space-y-2 border-t border-slate-100 pt-3">
            {statusChartData.map((item) => (
              <div
                key={item.name}
                className="flex items-center justify-between text-xs"
              >
                <span className="flex items-center gap-2 font-medium text-slate-700">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{
                      backgroundColor: STATUS_COLORS[item.name] || '#64748b',
                    }}
                  />
                  {item.name}
                </span>
                <span className="font-bold text-navy-900">
                  {item.value} ({Math.round((item.value / totalProjects) * 100)}%)
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Monthly Expenditure Trends */}
      <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <div>
            <h2 className="text-lg font-bold text-navy-900">
              Monthly Funds Released &amp; Expenditure Trends (2025)
            </h2>
            <p className="text-xs text-slate-500">
              Simulated monthly cashflow across Maharashtra sample projects in ₹ Lakhs (DEMO DATA)
            </p>
          </div>
          <DemoBadge />
        </div>

        {/* Legend above chart */}
        <div className="flex flex-wrap items-center gap-4 mb-3">
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
            <span className="inline-block h-3 w-3 rounded-sm" style={{ background: '#0f2342' }} />
            Funds Released
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-600">
            <span className="inline-block h-3 w-3 rounded-sm" style={{ background: '#059669' }} />
            Reported Expenditure
          </span>
        </div>

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={monthlyData}
              margin={{ top: 10, right: 16, left: 10, bottom: 0 }}
            >
              <defs>
                <linearGradient id="colorReleased" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0f2342" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#0f2342" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorExpenditure" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.35} />
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
              <XAxis
                dataKey="month"
                tick={{ fontSize: 11, fill: '#475569' }}
                tickLine={false}
                axisLine={false}
                interval={0}
              />
              <YAxis
                tick={{ fontSize: 11, fill: '#475569' }}
                tickFormatter={(v) => `₹${v}L`}
                axisLine={false}
                tickLine={false}
                width={52}
              />
              <Tooltip
                formatter={(value) => [`₹${value} Lakhs`, '']}
                labelFormatter={(label, payload) =>
                  payload?.[0]?.payload?.fullMonth || label
                }
                contentStyle={{
                  borderRadius: '12px',
                  border: '1px solid #e2e8f0',
                  fontSize: '12px',
                }}
              />
              <Area
                type="monotone"
                dataKey="Released"
                name="Funds Released (₹L)"
                stroke="#0f2342"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorReleased)"
                dot={false}
              />
              <Area
                type="monotone"
                dataKey="Expenditure"
                name="Reported Expenditure (₹L)"
                stroke="#059669"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorExpenditure)"
                dot={false}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
