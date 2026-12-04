import { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import {
  Landmark,
  Menu,
  X,
  LayoutDashboard,
  Route,
  IndianRupee,
  MessageSquareText,
  Scale,
  ShieldCheck,
  Home,
  LogIn,
  LogOut,
} from 'lucide-react';

const NAV_ITEMS = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/projects', label: 'Road Projects', icon: Route },
  { to: '/money-tracker', label: 'Money Tracker', icon: IndianRupee },
  { to: '/feedback', label: 'Citizen Feedback', icon: MessageSquareText },
  { to: '/rti-info', label: 'RTI Guide', icon: Scale },
  { to: '/admin', label: 'Admin Portal', icon: ShieldCheck },
];

export function Navbar({ session, onLogout }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur border-b border-slate-200 shadow-xs">
      <div className="bg-navy-950 text-slate-200 px-4 py-1.5 text-[11px] border-b border-navy-800">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
          <span className="inline-flex items-center gap-2 font-medium">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
            Maharashtra Public Road Infrastructure Transparency Portal
          </span>
          <span className="hidden sm:inline text-slate-400">
            Proactive Public Disclosure &bull; RTI Act, 2005 (Section 4)
          </span>
        </div>
      </div>

      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy-900 text-white shadow-sm group-hover:bg-navy-800 transition">
            <Landmark className="h-5 w-5 text-emerald-400" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-lg font-extrabold tracking-tight text-navy-900">
                JanNigrani
              </span>
              <span className="hidden sm:inline-block rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700 border border-emerald-200">
                RTI 2005
              </span>
            </div>
            <p className="text-[11px] text-slate-500 leading-none">
              Public Road Transparency Platform
            </p>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) =>
                `inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs xl:text-sm font-medium transition ${
                  isActive
                    ? 'bg-navy-900 text-white shadow-xs'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-navy-900'
                }`
              }
            >
              <Icon className="h-4 w-4" />
              {label}
            </NavLink>
          ))}

          {session ? (
            <div className="ml-2 flex items-center gap-2 border-l border-slate-200 pl-3">
              <span className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-50 border border-emerald-200 px-2.5 py-1.5 text-xs font-semibold text-emerald-800">
                <span className="max-w-[110px] truncate">{session.name}</span>
                <span className="rounded bg-emerald-600 px-1.5 py-0.5 text-[10px] font-bold uppercase text-white">
                  {session.role}
                </span>
              </span>
              <button
                type="button"
                onClick={onLogout}
                title="Sign Out"
                className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100 hover:text-rose-700 transition cursor-pointer"
              >
                <LogOut className="h-3.5 w-3.5" />
                Logout
              </button>
            </div>
          ) : (
            <NavLink
              to="/login"
              className={({ isActive }) =>
                `ml-2 inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-emerald-600 text-white shadow-xs'
                    : 'bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100'
                }`
              }
            >
              <LogIn className="h-4 w-4" />
              Sign In
            </NavLink>
          )}
        </nav>

        {/* Mobile menu button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
          aria-label="Toggle navigation menu"
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileOpen && (
        <nav className="border-t border-slate-200 bg-white px-4 py-3 lg:hidden">
          <div className="grid grid-cols-1 gap-1">
            {NAV_ITEMS.map(({ to, label, icon: Icon }) => (
              <NavLink
                key={to}
                to={to}
                end={to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                    isActive
                      ? 'bg-navy-900 text-white'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`
                }
              >
                <Icon className="h-4 w-4" />
                {label}
              </NavLink>
            ))}
            {session ? (
              <div className="mt-2 flex items-center justify-between border-t border-slate-100 pt-2 px-1">
                <span className="text-xs font-semibold text-emerald-800">
                  {session.name} ({session.role})
                </span>
                <button
                  type="button"
                  onClick={() => {
                    onLogout();
                    setMobileOpen(false);
                  }}
                  className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1.5 text-xs font-semibold text-slate-700"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Logout
                </button>
              </div>
            ) : (
              <NavLink
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="mt-1 flex items-center gap-2.5 rounded-lg bg-emerald-50 border border-emerald-200 px-3 py-2.5 text-sm font-semibold text-emerald-800"
              >
                <LogIn className="h-4 w-4" />
                Sign In (Citizen / Official)
              </NavLink>
            )}
          </div>
        </nav>
      )}
    </header>
  );
}
