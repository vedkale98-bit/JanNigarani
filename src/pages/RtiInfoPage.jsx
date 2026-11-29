import {
  Scale,
  FileText,
  ExternalLink,
  CheckCircle2,
  ClipboardList,
  Clock,
} from 'lucide-react';

const REQUESTABLE_RECORDS = [
  'Approved Detailed Project Reports (DPR) and technical sanction copies',
  'e-Tender notices, bid comparison sheets, and contractor work orders',
  'Fund release orders, contractor running bills, and Measurement Book (MB) extracts',
  'Third-party quality control test reports (core cutting, bitumen grade, concrete strength)',
  'Defect Liability Period (DLP) terms and completion certificates',
  'Reasons for project delays, time extensions, or cost revisions',
];

const FILING_STEPS = [
  {
    step: '1. Identify the Public Authority',
    detail:
      'Determine whether the road falls under State PWD, MSRDC, Municipal Corporation (e.g. PMC, BMC, NMC), MMRDA, or Zilla Parishad.',
  },
  {
    step: '2. Draft Specific Questions',
    detail:
      'Mention the exact road stretch, financial year, or work order number if known. Ask for certified copies of documents rather than vague opinions.',
  },
  {
    step: '3. Submit Online or via Post',
    detail:
      'File online through the official RTI portal (Central or Maharashtra State RTI portal) or send a written application to the Public Information Officer (PIO) with the prescribed ₹10 fee.',
  },
  {
    step: '4. Track the 30-Day Response Window',
    detail:
      'Under Section 7(1) of the RTI Act, 2005, the PIO is required to provide the information within 30 days (or 48 hours if life/liberty is concerned).',
  },
];

export function RtiInfoPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="rounded-2xl bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 p-8 sm:p-10 text-white shadow-md mb-10">
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 border border-emerald-400/30 px-3 py-1 text-xs font-semibold text-emerald-300 mb-4">
          <Scale className="h-4 w-4" />
          Right to Information Act, 2005
        </div>
        <h1 className="text-2xl font-extrabold sm:text-4xl">
          Know Your Right to Information
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-300 max-w-3xl leading-relaxed">
          The Right to Information (RTI) Act, 2005 empowers every Indian citizen to request records from public authorities, promoting transparency and accountability in government spending—including public road construction.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href="https://rtionline.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-semibold text-white hover:bg-emerald-500 transition shadow-sm"
          >
            Visit Official RTI Online Portal
            <ExternalLink className="h-4 w-4" />
          </a>
          <a
            href="https://rti.gov.in/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/15 transition"
          >
            RTI Act Official Resources (rti.gov.in)
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* What is RTI & Proactive Disclosure */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 mb-10">
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-navy-900 flex items-center gap-2 mb-3">
            <FileText className="h-5 w-5 text-emerald-600" />
            What is the RTI Act, 2005?
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Enacted in 2005, the RTI Act establishes a practical regime for citizens to secure access to information under the control of public authorities. Under <strong>Section 4</strong>, departments are also encouraged to proactively publish budgets, contracts, and public works data so citizens don&apos;t even need to file a formal request.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-navy-900 flex items-center gap-2 mb-3">
            <Clock className="h-5 w-5 text-sky-600" />
            Why Road Transparency Matters
          </h2>
          <p className="text-sm text-slate-600 leading-relaxed">
            Road construction accounts for a major share of municipal and state infrastructure budgets. Transparent access to approved costs, released tranches, contractor identities, and defect liability periods helps citizens verify quality and prevent cost overruns.
          </p>
        </div>
      </div>

      {/* What Information Can Be Requested */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm mb-10">
        <h2 className="text-xl font-bold text-navy-900 flex items-center gap-2 mb-4">
          <ClipboardList className="h-5 w-5 text-emerald-600" />
          What Road Project Records Can Citizens Request?
        </h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {REQUESTABLE_RECORDS.map((item, idx) => (
            <div
              key={idx}
              className="flex items-start gap-2.5 rounded-xl bg-slate-50 p-3.5 border border-slate-100"
            >
              <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
              <span className="text-sm text-slate-700">{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* How Citizens Can Request Government Records */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
        <h2 className="text-xl font-bold text-navy-900 mb-6">
          How Citizens Can Request Government Records
        </h2>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {FILING_STEPS.map((item, idx) => (
            <div
              key={idx}
              className="rounded-xl border border-slate-200 bg-slate-50/70 p-5"
            >
              <h3 className="text-sm font-bold text-navy-900">{item.step}</h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed">
                {item.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
