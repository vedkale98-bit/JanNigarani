import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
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

export function DashboardPage({ projects }) {
  const totalProjects = projects.length;
  const totalApproved = projects.reduce((s, p) => s + (Number(p.approvedBudget) || 0), 0);
  const totalReleased = projects.reduce((s, p) => s + (Number(p.fundsReleased) || 0), 0);
  const totalExpenditure = projects.reduce((s, p) => s + (Number(p.reportedExpenditure) || 0), 0);
  const completedCount = projects.filter((p) => p.status === 'Completed').length;
  const ongoingCount = projects.filter(
    (p) => p.status === 'In Progress' || p.status === 'Delayed' || p.status === 'Tender Approved'
  ).length;

  // Bar Chart data: Approved vs Released vs Expenditure (in Lakhs)
  const budgetComparisonData = projects.slice(0, 8).map((p) => ({
    name: p.roadName.length > 18 ? `${p.roadName.slice(0, 18)}…` : p.roadName,
    fullName: p.roadName,
    Approved: Math.round((Number(p.approvedBudget) || 0) / 100000),
    Expenditure: Math.round((Number(p.reportedExpenditure) || 0) / 100000),
  }));

  // Pie Chart data: Status Distribution
  const statusMap = projects.reduce((acc, p) => {
    acc[p.status] = (acc[p.status] || 0) + 1;
    return acc;
  }, {});
  const statusChartData = Object.entries(statusMap).map(([name, value]) => ({
    name,
    value,
  }));

  // Monthly Trend data (in Lakhs)
  const monthlyData = MONTHLY_EXPENDITURE_TRENDS.map((item) => ({
    month: item.month,
    Released: Math.round(item.released / 100000),
    Expenditure: Math.round(item.expenditure / 100000),
  }));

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
                Values shown in ₹ Lakhs (DEMO DATA)
              </p>
            </div>
            <DemoBadge />
          </div>

          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart
                data={budgetComparisonData}
                margin={{ top: 10, right: 16, left: 0, bottom: 32 }}
              >
                <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
                <XAxis
                  dataKey="name"
                  tick={{ fontSize: 11, fill: '#475569' }}
                  angle={-20}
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
                <Bar
                  dataKey="Approved"
                  name="Approved Budget (₹L)"
                  fill="#0f2342"
                  radius={[6, 6, 0, 0]}
                />
                <Bar
                  dataKey="Expenditure"
                  name="Reported Expenditure (₹L)"
                  fill="#10b981"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Pie Chart: Project Status Distribution */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between gap-2 mb-4">
            <div>
              <h2 className="text-lg font-bold text-navy-900">
                Project Status Distribution
              </h2>
              <p className="text-xs text-slate-500">
                Share of projects by current stage
              </p>
            </div>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={statusChartData}
                  cx="50%"
                  cy="50%"
                  innerRadius={55}
                  outerRadius={85}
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
                <Legend wrapperStyle={{ fontSize: '12px' }} />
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

        <div className="h-72 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={monthlyData}
              margin={{ top: 10, right: 16, left: 0, bottom: 0 }}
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
              <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
              <XAxis dataKey="month" tick={{ fontSize: 11, fill: '#475569' }} />
              <YAxis
                tick={{ fontSize: 11, fill: '#475569' }}
                tickFormatter={(v) => `₹${v}L`}
              />
              <Tooltip
                formatter={(value) => [`₹${value} Lakhs`, '']}
                contentStyle={{
                  borderRadius: '12px',
                  border: '1px solid #e2e8f0',
                  fontSize: '12px',
                }}
              />
              <Legend wrapperStyle={{ fontSize: '12px' }} />
              <Area
                type="monotone"
                dataKey="Released"
                name="Funds Released (₹L)"
                stroke="#0f2342"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorReleased)"
              />
              <Area
                type="monotone"
                dataKey="Expenditure"
                name="Reported Expenditure (₹L)"
                stroke="#059669"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#colorExpenditure)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
