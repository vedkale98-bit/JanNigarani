import { Link } from 'react-router-dom';
import { Landmark, ExternalLink } from 'lucide-react';
import { DemoBadge } from './DemoBadge';

export function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300 mt-16 border-t border-navy-800">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          <div>
            <div className="flex items-center gap-2.5">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-navy-800 text-emerald-400">
                <Landmark className="h-5 w-5" />
              </div>
              <span className="text-lg font-bold text-white">JanNigrani</span>
              <DemoBadge />
            </div>
            <p className="mt-3 text-sm text-slate-400 leading-relaxed">
              A civic-tech prototype empowering citizens to inspect public road construction budgets, fund releases, and reported expenditure—inspired by the Right to Information Act, 2005.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Platform Sections
            </h3>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link to="/dashboard" className="hover:text-emerald-400 transition">
                  Financial Dashboard
                </Link>
              </li>
              <li>
                <Link to="/projects" className="hover:text-emerald-400 transition">
                  Maharashtra Road Projects
                </Link>
              </li>
              <li>
                <Link to="/money-tracker" className="hover:text-emerald-400 transition">
                  Public Money Tracker
                </Link>
              </li>
              <li>
                <Link to="/feedback" className="hover:text-emerald-400 transition">
                  Citizen Feedback Demo
                </Link>
              </li>
              <li>
                <Link to="/admin" className="hover:text-emerald-400 transition">
                  Admin Demo Panel
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white">
              Official RTI Resources
            </h3>
            <p className="mt-3 text-xs text-slate-400 leading-relaxed">
              This is a frontend demonstration prototype using fictional sample data. To file an actual RTI request in India, visit the official government portals:
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a
                href="https://rtionline.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-emerald-600 px-3 py-2 text-xs font-semibold text-white hover:bg-emerald-500 transition"
              >
                RTI Online Portal
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <Link
                to="/rti-info"
                className="inline-flex items-center gap-1.5 rounded-lg border border-navy-700 bg-navy-900 px-3 py-2 text-xs font-semibold text-slate-200 hover:bg-navy-800 transition"
              >
                Learn About RTI
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-navy-800 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            JanNigrani Prototype &bull; All records displayed are fictional DEMO DATA for educational &amp; hackathon demonstration.
          </p>
          <p>Inspired by Right to Information (RTI) Act, 2005</p>
        </div>
      </div>
    </footer>
  );
}
