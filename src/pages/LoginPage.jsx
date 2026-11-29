import { useState } from 'react';
import { useNavigate, useSearchParams, Link } from 'react-router-dom';
import {
  User,
  ShieldCheck,
  LogIn,
  Info,
  KeyRound,
  Mail,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { DEMO_ADMIN_CREDENTIALS } from '../utils/authDemo';
import { DemoBadge } from '../components/DemoBadge';

export function LoginPage({ session, onLogin, onLogout }) {
  const [searchParams] = useSearchParams();
  const initialRole = searchParams.get('role') === 'admin' ? 'admin' : 'citizen';

  const [role, setRole] = useState(initialRole);
  const [citizenName, setCitizenName] = useState('');
  const [citizenEmail, setCitizenEmail] = useState('');
  const [adminEmail, setAdminEmail] = useState('');
  const [adminPasscode, setAdminPasscode] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleRoleSwitch = (nextRole) => {
    setRole(nextRole);
    setError('');
  };

  const handleCitizenSubmit = (e) => {
    e.preventDefault();
    const name = citizenName.trim();
    if (name.length < 2) {
      setError('Please enter your name (at least 2 characters) to continue as a Citizen.');
      return;
    }
    onLogin({
      role: 'citizen',
      name,
      email: citizenEmail.trim() || 'citizen@jannigrani.demo',
      loggedInAt: new Date().toISOString(),
    });
    navigate('/projects');
  };

  const handleAdminSubmit = (e) => {
    e.preventDefault();
    if (
      adminEmail.trim().toLowerCase() !== DEMO_ADMIN_CREDENTIALS.email ||
      adminPasscode !== DEMO_ADMIN_CREDENTIALS.passcode
    ) {
      setError(
        `Invalid demo admin credentials. Use ${DEMO_ADMIN_CREDENTIALS.email} and passcode ${DEMO_ADMIN_CREDENTIALS.passcode}.`
      );
      return;
    }
    onLogin({
      role: 'admin',
      name: 'Demo PWD Administrator',
      email: DEMO_ADMIN_CREDENTIALS.email,
      loggedInAt: new Date().toISOString(),
    });
    navigate('/admin');
  };

  const fillDemoAdmin = () => {
    setAdminEmail(DEMO_ADMIN_CREDENTIALS.email);
    setAdminPasscode(DEMO_ADMIN_CREDENTIALS.passcode);
    setError('');
  };

  const quickCitizenDemo = () => {
    onLogin({
      role: 'citizen',
      name: 'Aarav Deshmukh',
      email: 'aarav.citizen@jannigrani.demo',
      loggedInAt: new Date().toISOString(),
    });
    navigate('/projects');
  };

  return (
    <div className="mx-auto max-w-xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="text-center mb-8">
        <div className="inline-flex items-center gap-2 mb-3">
          <DemoBadge />
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Prototype Access
          </span>
        </div>
        <h1 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">
          Sign In to JanNigrani
        </h1>
        <p className="mt-2 text-sm text-slate-600">
          Choose your demonstration role below. Public road records remain open to everyone without login.
        </p>
      </div>

      {/* Already Signed In Banner */}
      {session && (
        <div className="mb-6 rounded-2xl border border-emerald-300 bg-emerald-50 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-2.5 text-sm text-emerald-950">
            <CheckCircle2 className="h-5 w-5 text-emerald-700 shrink-0 mt-0.5" />
            <div>
              <p className="font-bold">
                Signed in as {session.name} ({session.role === 'admin' ? 'Admin' : 'Citizen'})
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

      {/* Main Card */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
        {/* Role Switcher Tabs */}
        <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1 mb-6">
          <button
            type="button"
            onClick={() => handleRoleSwitch('citizen')}
            className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition cursor-pointer ${
              role === 'citizen'
                ? 'bg-navy-900 text-white shadow-xs'
                : 'text-slate-600 hover:text-navy-900'
            }`}
          >
            <User className="h-4 w-4" />
            People / Citizen
          </button>
          <button
            type="button"
            onClick={() => handleRoleSwitch('admin')}
            className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition cursor-pointer ${
              role === 'admin'
                ? 'bg-navy-900 text-white shadow-xs'
                : 'text-slate-600 hover:text-navy-900'
            }`}
          >
            <ShieldCheck className="h-4 w-4" />
            Admin
          </button>
        </div>

        {/* Prototype Notice */}
        <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-3 flex items-start gap-2.5 text-xs text-amber-950">
          <Info className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
          <span>
            <strong>Frontend Demo Only:</strong> No real government authentication or database is connected. Sessions are stored locally in your browser.
          </span>
        </div>

        {error && (
          <div className="mb-5 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
            {error}
          </div>
        )}

        {role === 'citizen' ? (
          <form onSubmit={handleCitizenSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="loginCitizenName"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
              >
                Your Name *
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  id="loginCitizenName"
                  type="text"
                  value={citizenName}
                  onChange={(e) => setCitizenName(e.target.value)}
                  placeholder="e.g. Priya Kulkarni"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="loginCitizenEmail"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
              >
                Email (Optional Demo Field)
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  id="loginCitizenEmail"
                  type="email"
                  value={citizenEmail}
                  onChange={(e) => setCitizenEmail(e.target.value)}
                  placeholder="citizen@example.in"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-500 transition cursor-pointer"
            >
              <LogIn className="h-4 w-4" />
              Continue as Citizen
            </button>

            <div className="pt-2 border-t border-slate-100 text-center">
              <button
                type="button"
                onClick={quickCitizenDemo}
                className="inline-flex items-center gap-1 text-xs font-semibold text-navy-900 hover:text-emerald-700 cursor-pointer"
              >
                1-Click Demo Citizen Sign-In (Aarav Deshmukh)
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={handleAdminSubmit} className="space-y-4">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs text-slate-700 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-semibold text-navy-900">Demo Admin Credentials:</p>
                <p className="font-mono text-[11px] text-slate-600">
                  {DEMO_ADMIN_CREDENTIALS.email} / {DEMO_ADMIN_CREDENTIALS.passcode}
                </p>
              </div>
              <button
                type="button"
                onClick={fillDemoAdmin}
                className="rounded-lg bg-navy-900 px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-navy-800 cursor-pointer"
              >
                Auto-Fill Demo
              </button>
            </div>

            <div>
              <label
                htmlFor="loginAdminEmail"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
              >
                Admin Email *
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  id="loginAdminEmail"
                  type="email"
                  value={adminEmail}
                  onChange={(e) => setAdminEmail(e.target.value)}
                  placeholder="admin@jannigrani.demo"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="loginAdminPasscode"
                className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5"
              >
                Demo Passcode *
              </label>
              <div className="relative">
                <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  id="loginAdminPasscode"
                  type="password"
                  value={adminPasscode}
                  onChange={(e) => setAdminPasscode(e.target.value)}
                  placeholder="Enter demo passcode"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-navy-900 px-5 py-3 text-sm font-semibold text-white hover:bg-navy-800 transition cursor-pointer"
            >
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              Sign In to Admin Demo Panel
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
