import { Link } from 'react-router-dom';
import {
  User,
  ShieldCheck,
  UserPlus,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';

export function LoginPage({ session, onLogout }) {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center mb-10">
        <span className="inline-block rounded-full bg-emerald-50 border border-emerald-200 px-3 py-0.5 text-[11px] font-bold uppercase tracking-wider text-emerald-700 mb-3">
          Portal Access
        </span>
        <h1 className="text-2xl font-extrabold text-navy-900 sm:text-4xl">
          Choose Your JanNigrani Portal
        </h1>
        <p className="mt-2 text-sm text-slate-600 max-w-2xl mx-auto">
          Sign in to your Citizen account to track observations or enter the Department Administrator portal to manage road project records.
        </p>
      </div>

      {session && (
        <div className="mb-8 rounded-2xl border border-emerald-300 bg-emerald-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5 text-sm text-emerald-950">
            <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">
                Signed in as {session.name} ({session.role === 'admin' ? 'Official' : 'Citizen'})
              </p>
              <p className="text-xs text-emerald-800">{session.email}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <Link
              to={session.role === 'admin' ? '/admin' : '/projects'}
              className="rounded-lg bg-navy-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-navy-800"
            >
              Continue
            </Link>
            <button
              type="button"
              onClick={onLogout}
              className="rounded-lg border border-emerald-300 bg-white px-3 py-1.5 text-xs font-semibold text-emerald-900 hover:bg-emerald-100 cursor-pointer"
            >
              Sign Out
            </button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 mb-8">
        {/* People / Citizen Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm flex flex-col justify-between hover:border-emerald-400 transition">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 mb-4">
              <User className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-bold text-navy-900">
              Citizen Portal Sign In
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Sign in as a citizen to submit site observations, track road project milestones, and follow department responses.
            </p>
          </div>
          <Link
            to="/login/people"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-500 transition"
          >
            Citizen Sign In
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {/* Admin Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-7 shadow-sm flex flex-col justify-between hover:border-navy-700 transition">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy-900 text-emerald-400 mb-4">
              <ShieldCheck className="h-6 w-6" />
            </div>
            <h2 className="text-xl font-bold text-navy-900">
              Department Official Sign In
            </h2>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              Sign in as an authorized department administrator to publish road projects, update expenditure records, and respond to citizen observations.
            </p>
          </div>
          <Link
            to="/login/admin"
            className="mt-6 inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white hover:bg-navy-800 transition"
          >
            Official Sign In
            <ArrowRight className="h-4 w-4 text-emerald-400" />
          </Link>
        </div>
      </div>

      {/* Register Banner */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-100 text-navy-900 shrink-0">
            <UserPlus className="h-5 w-5" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-navy-900">
              New to JanNigrani?
            </h3>
            <p className="text-xs text-slate-600">
              Register a Citizen or Department Official account to get started.
            </p>
          </div>
        </div>
        <Link
          to="/register"
          className="inline-flex items-center gap-2 rounded-xl border border-navy-900 px-4 py-2.5 text-xs font-semibold text-navy-900 hover:bg-navy-900 hover:text-white transition shrink-0"
        >
          <UserPlus className="h-4 w-4" />
          Create Account
        </Link>
      </div>
    </div>
  );
}
