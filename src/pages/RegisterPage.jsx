import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  UserPlus,
  User,
  ShieldCheck,
  Mail,
  KeyRound,
  Info,
  ArrowRight,
  Eye,
  EyeOff,
} from 'lucide-react';
import { createDemoSession, registerDemoUser } from '../utils/authDemo';
import { DemoBadge } from '../components/DemoBadge';

export function RegisterPage({ onLogin }) {
  const [role, setRole] = useState('citizen');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [passcode, setPasscode] = useState('');
  const [confirmPasscode, setConfirmPasscode] = useState('');
  const [showPasscode, setShowPasscode] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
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

    setLoading(true);
    const res = await registerDemoUser({ name, email, passcode, role });
    setLoading(false);

    if (res.error) {
      setError(res.error);
      return;
    }

    onLogin(createDemoSession(res.user));
    navigate(res.user.role === 'admin' ? '/admin' : '/projects');
  };

  return (
    <div className="mx-auto max-w-lg px-4 py-12 sm:px-6">
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 mb-3">
          <DemoBadge />
          <span className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
            Create Demo Account
          </span>
        </div>
        <h1 className="text-2xl font-extrabold text-navy-900 sm:text-3xl">
          Register on JanNigrani
        </h1>
        <p className="mt-1.5 text-sm text-slate-600">
          Create a demonstration account for People / Citizen or Admin access.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
        <div className="grid grid-cols-2 gap-2 rounded-xl bg-slate-100 p-1 mb-6">
          <button
            type="button"
            onClick={() => setRole('citizen')}
            className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition cursor-pointer ${
              role === 'citizen'
                ? 'bg-emerald-600 text-white shadow-xs'
                : 'text-slate-600 hover:text-navy-900'
            }`}
          >
            <User className="h-4 w-4" />
            People / Citizen
          </button>
          <button
            type="button"
            onClick={() => setRole('admin')}
            className={`flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-semibold transition cursor-pointer ${
              role === 'admin'
                ? 'bg-navy-900 text-white shadow-xs'
                : 'text-slate-600 hover:text-navy-900'
            }`}
          >
            <ShieldCheck className="h-4 w-4" />
            Admin Demo
          </button>
        </div>

        <div className="mb-5 rounded-xl border border-amber-200 bg-amber-50 p-3 flex items-start gap-2.5 text-xs text-amber-950">
          <Info className="h-4 w-4 text-amber-700 shrink-0 mt-0.5" />
          <span>
            <strong>Prototype Registration:</strong> Your passcode is SHA-256 hashed and saved locally in your browser for demonstration only.
          </span>
        </div>

        {error && (
          <div className="mb-4 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2.5 text-xs font-medium text-rose-700">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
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
                placeholder={role === 'admin' ? 'e.g. PWD Demo Officer' : 'e.g. Priya Kulkarni'}
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
              Email Address *
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@example.in"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-3 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Passcode *
              </label>
              <div className="relative">
                <KeyRound className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type={showPasscode ? 'text' : 'password'}
                  value={passcode}
                  onChange={(e) => setPasscode(e.target.value)}
                  placeholder="Min 4 chars"
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-9 pr-9 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowPasscode((prev) => !prev)}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-700 cursor-pointer"
                  aria-label="Toggle passcode visibility"
                >
                  {showPasscode ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-slate-700 mb-1.5">
                Confirm Passcode *
              </label>
              <input
                type={showPasscode ? 'text' : 'password'}
                value={confirmPasscode}
                onChange={(e) => setConfirmPasscode(e.target.value)}
                placeholder="Repeat passcode"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm focus:border-emerald-500 focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className={`w-full inline-flex items-center justify-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white disabled:opacity-60 transition cursor-pointer ${
              role === 'admin'
                ? 'bg-navy-900 hover:bg-navy-800'
                : 'bg-emerald-600 hover:bg-emerald-500'
            }`}
          >
            <UserPlus className="h-4 w-4" />
            {loading
              ? 'Creating Account...'
              : `Create ${role === 'admin' ? 'Admin Demo' : 'Citizen'} Account`}
          </button>
        </form>

        <div className="mt-6 pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2 text-xs">
          <Link
            to="/login/people"
            className="inline-flex items-center gap-1 font-semibold text-emerald-700 hover:underline"
          >
            Already registered? Citizen Login
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <Link
            to="/login/admin"
            className="inline-flex items-center gap-1 font-semibold text-navy-900 hover:underline"
          >
            Admin Login
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
