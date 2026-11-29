import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  User,
  LogIn,
  UserPlus,
  Mail,
  KeyRound,
  Info,
  ArrowRight,
  ShieldCheck,
} from 'lucide-react';
import { authenticateDemoUser, registerDemoUser } from '../utils/authDemo';
import { DemoBadge } from '../components/DemoBadge';

export function PeopleLoginPage({ onLogin }) {
  const [mode, setMode] = useState('login'); // 'login' | 'register'
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [passcode, setPasscode] = useState('');
  const [confirmPasscode, setConfirmPasscode] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSignIn = (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim() || !passcode) {
      setError('Please enter your email and passcode.');
      return;
    }
    const user = authenticateDemoUser({
      email,
      passcode,
      role: 'citizen',
    });
    if (!user) {
      setError(
        'Invalid demo citizen credentials. Use aarav.citizen@jannigrani.demo / citizen123 or register a new account.'
      );
      return;
    }
    onLogin({
      role: 'citizen',
      name: user.name,
      email: user.email,
      loggedInAt: new Date().toISOString(),
    });
    navigate('/projects');
  };

  const handleRegister = (e) => {
    e.preventDefault();
    setError('');
    if (name.trim().length < 2) {
      setError('Please enter your full name (at least 2 characters).');
      return;
    }
    if (!email.trim().includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (passcode.length < 4) {
      setError('Passcode must be at least 4 characters.');
      return;
    }
    if (passcode !== confirmPasscode) {
      setError('Passcodes do not match.');
      return;
    }

    const res = registerDemoUser({
      name,
      email,
      passcode,
      role: 'citizen',
    });
    if (res.error) {
      setError(res.error);
      return;
    }
    onLogin({
      role: 'citizen',
      name: res.user.name,
      email: res.user.email,
      loggedInAt: new Date().toISOString(),
    });
    navigate('/projects');
  };

  const handleQuickDemo = () => {
    onLogin({
      role: 'citizen',
      name: 'Aarav Deshmukh',
      email: 'aarav.citizen@jannigrani.demo',
      loggedInAt: new Date().toISOString(),
    });
    navigate('/projects');
  };

  return (
    <div className="mx-auto max-w-lg px-4 py-12 sm:px-6">
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 mb-3">
          <DemoBadge />
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Citizen Portal
          </span>
        </div>
        <h1 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">
          People / Citizen {mode === 'login' ? 'Sign In' : 'Register'}
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Access personalized citizen feedback and track Maharashtra road projects.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
        {/* Sign In / Register Switch */}
        <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1 mb-6">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError('');
            }}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-sm font-semibold transition cursor-pointer ${
              mode === 'login'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-navy-900'
            }`}
          >
            <LogIn className="h-4 w-4" />
            Sign In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setError('');
            }}
            className={`flex items-center justify-center gap-1.5 rounded-lg py-2 text-sm font-semibold transition cursor-pointer ${
              mode === 'register'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-navy-900'
            }`}
          >
            <UserPlus className="h-4 w-4" />
            Register
          </button>
        </div>

        <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-3 flex items-start gap-2.5 text-xs text-amber-950">
          <Info className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
          <span>
            <strong>Demo Only:</strong> Accounts are stored locally in your browser. No real government login is used.
          </span>
        </div>

        {error && (
          <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
            {error}
          </div>
        )}

        {mode === 'login' ? (
          <form onSubmit={handleSignIn} className="space-y-4">
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-3 text-xs text-slate-700 flex flex-wrap items-center justify-between gap-2">
              <div>
                <p className="font-semibold text-navy-900">Sample Citizen Account:</p>
                <p className="font-mono text-[11px] text-slate-600">
                  aarav.citizen@jannigrani.demo / citizen123
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEmail('aarav.citizen@jannigrani.demo');
                  setPasscode('citizen123');
                  setError('');
                }}
                className="rounded-lg bg-emerald-600 px-2.5 py-1.5 text-[11px] font-semibold text-white hover:bg-emerald-500 cursor-pointer"
              >
                Auto-Fill
              </button>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Email *
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="citizen@example.in"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Passcode *
              </label>
              <div className="relative">
                <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Enter your passcode"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-500 transition cursor-pointer"
            >
              <LogIn className="h-4 w-4" />
              Sign In as Citizen
            </button>

            <button
              type="button"
              onClick={handleQuickDemo}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-xs font-semibold text-navy-900 hover:bg-slate-100 transition cursor-pointer"
            >
              1-Click Demo Citizen Sign-In (Aarav Deshmukh)
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </form>
        ) : (
          <form onSubmit={handleRegister} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Full Name *
              </label>
              <div className="relative">
                <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="e.g. Priya Kulkarni"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Email *
              </label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="priya@example.in"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                  Passcode *
                </label>
                <input
                  type="password"
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Min 4 chars"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                  Confirm Passcode *
                </label>
                <input
                  type="password"
                  value={confirmPasscode}
                  onChange={(e) => setConfirmPasscode(e.target.value)}
                  placeholder="Repeat passcode"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-500 transition cursor-pointer"
            >
              <UserPlus className="h-4 w-4" />
              Register &amp; Continue
            </button>
          </form>
        )}

        <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
          <Link
            to="/register"
            className="font-semibold text-emerald-700 hover:underline"
          >
            Open Full Register Page
          </Link>
          <Link
            to="/login/admin"
            className="inline-flex items-center gap-1 font-semibold text-navy-900 hover:text-emerald-700"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            Admin Login Page
          </Link>
        </div>
      </div>
    </div>
  );
}
