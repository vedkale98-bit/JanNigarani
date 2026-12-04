import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Search,
  ArrowRight,
  Route,
  IndianRupee,
  CheckCircle2,
  TrendingUp,
  ShieldCheck,
  FileSearch,
  MessageSquareText,
  MapPin,
} from 'lucide-react';
import { formatCompactINR } from '../utils/formatters';
import { StatCard } from '../components/StatCard';
import { ProjectCard } from '../components/ProjectCard';

const FEATURED_DISTRICTS = ['Pune', 'Nagpur', 'Nashik', 'Thane', 'Kolhapur', 'Satara'];

export function HomePage({ projects }) {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();

  const totalProjects = projects.length;
  const totalApproved = projects.reduce((sum, p) => sum + (Number(p.approvedBudget) || 0), 0);
  const totalExpenditure = projects.reduce((sum, p) => sum + (Number(p.reportedExpenditure) || 0), 0);
  const completedProjects = projects.filter((p) => p.status === 'Completed').length;

  const featuredProjects = projects.slice(0, 3);

  const handleSearch = (e) => {
    e.preventDefault();
    const q = searchQuery.trim();
    navigate(q ? `/projects?q=${encodeURIComponent(q)}` : '/projects');
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 text-white">
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#10b981_1px,transparent_1px)] [background-size:24px_24px]" />
        <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            {/* Left Side: Hero Copy & Search */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-300 mb-6">
                <ShieldCheck className="h-4 w-4" />
                Right to Information (RTI) Act, 2005 &bull; Public Works Disclosure
              </div>

              <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl leading-tight">
                Your Money. Your Roads.{' '}
                <span className="text-emerald-400">Your Right to Know.</span>
              </h1>

              <p className="mt-5 text-base sm:text-lg text-slate-300 leading-relaxed max-w-2xl">
                JanNigrani is a citizen-first civic transparency platform for tracking public road construction across Maharashtra. Inspect sanctioned budgets, treasury fund releases, reported expenditure, contractors, and physical progress in real time.
              </p>

              {/* Search Bar */}
              <form
                onSubmit={handleSearch}
                className="mt-8 flex flex-col sm:flex-row gap-3 max-w-2xl"
              >
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search road projects by name, location, or district (e.g. Narhe, Pune)..."
                    className="w-full rounded-xl border border-white/15 bg-white py-3.5 pl-11 pr-4 text-sm text-slate-900 placeholder:text-slate-400 shadow-lg focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/30"
                  />
                </div>
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-sm font-semibold text-white shadow-lg hover:bg-emerald-500 transition cursor-pointer"
                >
                  Search Projects
                  <ArrowRight className="h-4 w-4" />
                </button>
              </form>

              {/* District Quick Filter Pills */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                <span className="text-xs text-slate-400 inline-flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                  Quick districts:
                </span>
                {FEATURED_DISTRICTS.map((dist) => (
                  <Link
                    key={dist}
                    to={`/projects?q=${encodeURIComponent(dist)}`}
                    className="rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-slate-200 hover:bg-emerald-500/20 hover:border-emerald-400/40 transition"
                  >
                    {dist}
                  </Link>
                ))}
              </div>

              {/* Primary CTA Buttons */}
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <Link
                  to="/projects"
                  className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-navy-900 shadow-sm hover:bg-slate-100 transition"
                >
                  Explore All Projects
                  <ArrowRight className="h-4 w-4 text-emerald-600" />
                </Link>
                <Link
                  to="/dashboard"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/15 transition"
                >
                  View Financial Dashboard
                </Link>
              </div>
            </div>

            {/* Right Side: Featured Highway Visual */}
            <div className="lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-white/15 bg-navy-900/70 shadow-2xl">
                <div className="relative aspect-[4/3] w-full overflow-hidden">
                  <img
                    src="/hero-road.jpg"
                    alt="Modern multi-lane highway and urban flyover in Maharashtra"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy-950/70 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-navy-950/80 border border-white/15 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                      <MapPin className="h-3.5 w-3.5 text-emerald-400" />
                      Maharashtra Highway Network
                    </span>
                    <span className="rounded-full bg-emerald-500/90 px-2.5 py-1 text-[11px] font-semibold text-white">
                      {totalProjects} Active Records
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Strip */}
      <section className="mx-auto max-w-7xl px-4 -mt-8 relative z-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Road Projects"
            value={totalProjects}
            subtitle="Active Maharashtra registry"
            icon={Route}
            accent="navy"
          />
          <StatCard
            title="Total Approved Budgets"
            value={formatCompactINR(totalApproved)}
            subtitle="Sanctioned project allocation"
            icon={IndianRupee}
            accent="sky"
          />
          <StatCard
            title="Reported Expenditure"
            value={formatCompactINR(totalExpenditure)}
            subtitle="Cumulative certified spend"
            icon={TrendingUp}
            accent="emerald"
          />
          <StatCard
            title="Completed Projects"
            value={`${completedProjects} / ${totalProjects}`}
            subtitle="Handed over after quality audit"
            icon={CheckCircle2}
            accent="emerald"
          />
        </div>
      </section>

      {/* Featured Road Projects */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="inline-block rounded-full bg-emerald-50 border border-emerald-200 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700 mb-2">
              Maharashtra Public Works Registry
            </span>
            <h2 className="text-2xl font-bold text-navy-900 sm:text-3xl">
              Featured Road Projects
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Inspect budgets, released funds, contractor details, and physical progress across key corridors.
            </p>
          </div>
          <Link
            to="/projects"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-navy-900 hover:text-emerald-700 transition"
          >
            View all {totalProjects} projects
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </section>

      {/* How JanNigrani Works */}
      <section className="bg-white border-y border-slate-200 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h2 className="text-2xl font-bold text-navy-900 sm:text-3xl">
              Built for Citizen Accountability
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Public infrastructure works best when every rupee and milestone is visible to the citizens who use the roads every day.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-emerald-400 mb-4">
                <IndianRupee className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-navy-900">
                Budget vs. Release vs. Spend
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Clearly separates sanctioned cost, actual treasury funds released, and contractor expenditure reported on record.
              </p>
              <Link
                to="/money-tracker"
                className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:underline"
              >
                Open Money Tracker <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-emerald-400 mb-4">
                <FileSearch className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-navy-900">
                RTI Act, 2005 Awareness
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Learn what road records—tenders, work orders, measurement books, and quality audits—citizens can legally request under RTI.
              </p>
              <Link
                to="/rti-info"
                className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:underline"
              >
                Read RTI Guide <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/70 p-6">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-900 text-emerald-400 mb-4">
                <MessageSquareText className="h-5 w-5" />
              </div>
              <h3 className="text-base font-bold text-navy-900">
                Citizen Observation Tracker
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Report potholes, drainage gaps, or construction delays tied directly to project IDs and track department action status.
              </p>
              <Link
                to="/feedback"
                className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-emerald-700 hover:underline"
              >
                Submit Observation <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
