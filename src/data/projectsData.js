export const STORAGE_KEY = 'jannigrani_demo_projects_v1';

export const PHOTO_PRESETS = [
  {
    label: 'Asphalt Paving & Road Roller',
    url: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1000&q=80',
  },
  {
    label: 'Completed Highway Stretch',
    url: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=1000&q=80',
  },
  {
    label: 'Highway Widening & Earthwork',
    url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=80',
  },
  {
    label: 'Flyover & Concrete Bridge Work',
    url: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1000&q=80',
  },
  {
    label: 'Urban Road Resurfacing',
    url: 'https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?auto=format&fit=crop&w=1000&q=80',
  },
];

export const INITIAL_PROJECTS = [
  {
    id: 'MH-PUN-2025-001',
    roadName: 'Narhe to Dhayari Road',
    location: 'Narhe - Dhayari Phata Corridor, Sinhagad Road Belt',
    district: 'Pune',
    department: 'Public Works Department (PWD)',
    contractorName: 'ABC Infrastructure',
    contractorContact: 'contact@abcinfra-demo.in | Reg: MH-PWD-4412 (DEMO)',
    approvedBudget: 5000000,
    fundsReleased: 3500000,
    reportedExpenditure: 2000000,
    startDate: '2025-01-15',
    expectedCompletionDate: '2026-03-30',
    status: 'In Progress',
    progress: 60,
    lengthKm: 3.8,
    workType: '4-Lane Concrete & Asphalt Widening with Stormwater Drains',
    description:
      'Widening and resurfacing of the heavily congested Narhe to Dhayari link road, including reinforced concrete side gutters, pedestrian footpaths, and LED street lighting.',
    photos: [
      {
        url: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1000&q=80',
        caption: 'Bituminous macadam laying near Dhayari Phata (DEMO DATA)',
        date: '2025-09-12',
      },
      {
        url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=80',
        caption: 'Sub-base compaction and side drain excavation (DEMO DATA)',
        date: '2025-06-24',
      },
    ],
    timeline: [
      { phase: 'Tender Published & Awarded', date: '2024-12-10', completed: true },
      { phase: 'Utility Shifting & Excavation', date: '2025-02-20', completed: true },
      { phase: 'Stormwater Drain & Sub-base', date: '2025-07-15', completed: true },
      { phase: 'Asphalt Surfacing & Markings', date: '2026-01-30', completed: false },
      { phase: 'Final Quality Audit & Handover', date: '2026-03-30', completed: false },
    ],
    documents: [
      { title: 'Tender Notice (e-Tender MH/PWD/2024/891)', status: 'Available (DEMO)', refNo: 'TN-PUN-891' },
      { title: 'Work Order & Schedule B', status: 'Available (DEMO)', refNo: 'WO-PUN-2025-14' },
      { title: 'Completion Certificate', status: 'Pending Completion', refNo: 'CC-PENDING' },
    ],
  },
  {
    id: 'MH-NAG-2024-014',
    roadName: 'Wardha Road to MIHAN Bypass Link',
    location: 'Chinchbhavan to MIHAN SEZ Gate 2',
    district: 'Nagpur',
    department: 'Maharashtra State Road Development Corp (MSRDC)',
    contractorName: 'Vidarbha Highway Builders Pvt. Ltd.',
    contractorContact: 'info@vidarbhahighways-demo.in | Reg: MH-MSRDC-1092 (DEMO)',
    approvedBudget: 18500000,
    fundsReleased: 18500000,
    reportedExpenditure: 17900000,
    startDate: '2024-03-01',
    expectedCompletionDate: '2025-11-30',
    status: 'Completed',
    progress: 100,
    lengthKm: 6.4,
    workType: '6-Lane Cement Concrete Arterial Road',
    description:
      'High-durability cement concrete arterial connector linking Wardha Road with MIHAN logistics hub, designed for heavy freight traffic with median plantation.',
    photos: [
      {
        url: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=1000&q=80',
        caption: 'Completed 6-lane carriageway with thermoplastic markings (DEMO DATA)',
        date: '2025-11-18',
      },
      {
        url: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1000&q=80',
        caption: 'Approach culvert and median kerb installation (DEMO DATA)',
        date: '2025-04-09',
      },
    ],
    timeline: [
      { phase: 'Tender Published & Awarded', date: '2024-01-22', completed: true },
      { phase: 'Earthwork & Granular Sub-base', date: '2024-06-15', completed: true },
      { phase: 'PQC Concrete Slab Pouring', date: '2025-05-10', completed: true },
      { phase: 'Road Signage & Streetlights', date: '2025-10-12', completed: true },
      { phase: 'Final Quality Audit & Handover', date: '2025-11-25', completed: true },
    ],
    documents: [
      { title: 'Tender Notice (MSRDC/NGP/2024/112)', status: 'Available (DEMO)', refNo: 'TN-NAG-112' },
      { title: 'Work Order & Technical Sanction', status: 'Available (DEMO)', refNo: 'WO-NAG-2024-09' },
      { title: 'Completion & Third-Party Audit Certificate', status: 'Issued (DEMO)', refNo: 'CC-NAG-2025-77' },
    ],
  },
  {
    id: 'MH-NSK-2025-008',
    roadName: 'Trimbak Road to Satpur MIDC Connector',
    location: 'Mahatma Nagar to Satpur Industrial Estate',
    district: 'Nashik',
    department: 'Nashik Municipal Corporation (NMC)',
    contractorName: 'Godavari Civil Works LLP',
    contractorContact: 'projects@godavaricivil-demo.in | Reg: MH-ULB-2231 (DEMO)',
    approvedBudget: 9200000,
    fundsReleased: 6000000,
    reportedExpenditure: 4400000,
    startDate: '2025-02-10',
    expectedCompletionDate: '2026-04-15',
    status: 'In Progress',
    progress: 52,
    lengthKm: 4.1,
    workType: 'Industrial Corridor Strengthening & Drainage',
    description:
      'Strengthening and widening of the Satpur MIDC approach road to eliminate monsoon waterlogging and support daily industrial commuter traffic.',
    photos: [
      {
        url: 'https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?auto=format&fit=crop&w=1000&q=80',
        caption: 'Road roller compaction on Satpur stretch (DEMO DATA)',
        date: '2025-10-03',
      },
    ],
    timeline: [
      { phase: 'Tender Published & Awarded', date: '2025-01-05', completed: true },
      { phase: 'Stormwater Box Culvert Work', date: '2025-05-20', completed: true },
      { phase: 'WMM & Bituminous Base Course', date: '2025-11-01', completed: false },
      { phase: 'Final Surfacing & Handover', date: '2026-04-15', completed: false },
    ],
    documents: [
      { title: 'Tender Notice (NMC/ENG/2025/044)', status: 'Available (DEMO)', refNo: 'TN-NSK-044' },
      { title: 'Work Order', status: 'Available (DEMO)', refNo: 'WO-NSK-2025-21' },
      { title: 'Completion Certificate', status: 'Pending Completion', refNo: 'CC-PENDING' },
    ],
  },
  {
    id: 'MH-THN-2024-021',
    roadName: 'Ghodbunder Service Road Rehabilitation',
    location: 'Kasarvadavali to Owala Junction',
    district: 'Thane',
    department: 'MMRDA',
    contractorName: 'Konkan Metro & Roads Consortium',
    contractorContact: 'desk@konkanroads-demo.in | Reg: MH-MMRDA-7781 (DEMO)',
    approvedBudget: 24000000,
    fundsReleased: 15000000,
    reportedExpenditure: 11200000,
    startDate: '2024-05-12',
    expectedCompletionDate: '2025-12-20',
    status: 'Delayed',
    progress: 45,
    lengthKm: 5.2,
    workType: 'Service Road Concretization & Utility Ducting',
    description:
      'Rehabilitation of Ghodbunder service lanes with underground utility ducts. Delayed due to pending high-tension cable shifting and monsoon restrictions.',
    photos: [
      {
        url: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1000&q=80',
        caption: 'Concrete median & utility duct trenching near Owala (DEMO DATA)',
        date: '2025-08-19',
      },
    ],
    timeline: [
      { phase: 'Tender Published & Awarded', date: '2024-04-02', completed: true },
      { phase: 'Utility Duct Excavation', date: '2024-09-10', completed: true },
      { phase: 'Concrete Carriageway Laying', date: '2025-08-30', completed: false },
      { phase: 'Final Handover (Revised)', date: '2026-05-30', completed: false },
    ],
    documents: [
      { title: 'Tender Notice (MMRDA/THN/2024/309)', status: 'Available (DEMO)', refNo: 'TN-THN-309' },
      { title: 'Work Order & Extension Notice', status: 'Available (DEMO)', refNo: 'WO-THN-2024-58' },
      { title: 'Completion Certificate', status: 'Pending Completion', refNo: 'CC-PENDING' },
    ],
  },
  {
    id: 'MH-CSN-2025-003',
    roadName: 'Jalna Road to Shendra DMIC Feeder',
    location: 'Chikalthana Airport Stretch to Shendra MIDC',
    district: 'Chhatrapati Sambhajinagar',
    department: 'Public Works Department (PWD)',
    contractorName: 'Marathwada Infra Solutions',
    contractorContact: 'office@marathwadainfra-demo.in | Reg: MH-PWD-5504 (DEMO)',
    approvedBudget: 12500000,
    fundsReleased: 12500000,
    reportedExpenditure: 12150000,
    startDate: '2024-06-01',
    expectedCompletionDate: '2025-10-15',
    status: 'Completed',
    progress: 100,
    lengthKm: 7.0,
    workType: '4-Lane Divided Highway Resurfacing',
    description:
      'Complete resurfacing and shoulder stabilization connecting Chikalthana to the Shendra industrial node, improving freight transit time.',
    photos: [
      {
        url: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=1000&q=80',
        caption: 'Finished 4-lane highway stretch with reflective studs (DEMO DATA)',
        date: '2025-10-10',
      },
    ],
    timeline: [
      { phase: 'Tender Published & Awarded', date: '2024-04-25', completed: true },
      { phase: 'Milling & Base Strengthening', date: '2024-11-18', completed: true },
      { phase: 'Bituminous Concrete Layer', date: '2025-07-22', completed: true },
      { phase: 'Final Inspection & Handover', date: '2025-10-12', completed: true },
    ],
    documents: [
      { title: 'Tender Notice (PWD/CSN/2024/198)', status: 'Available (DEMO)', refNo: 'TN-CSN-198' },
      { title: 'Work Order', status: 'Available (DEMO)', refNo: 'WO-CSN-2024-33' },
      { title: 'Completion Certificate', status: 'Issued (DEMO)', refNo: 'CC-CSN-2025-19' },
    ],
  },
  {
    id: 'MH-KOP-2025-011',
    roadName: 'Rankala Lake Ring Road & Kalamba Link',
    location: 'Rankala Padpath to Kalamba Ring Road',
    district: 'Kolhapur',
    department: 'Kolhapur Municipal Corporation (KMC)',
    contractorName: 'Sahyadri Constructions',
    contractorContact: 'info@sahyadriconst-demo.in | Reg: MH-ULB-3108 (DEMO)',
    approvedBudget: 6800000,
    fundsReleased: 4500000,
    reportedExpenditure: 3900000,
    startDate: '2025-03-05',
    expectedCompletionDate: '2026-02-28',
    status: 'In Progress',
    progress: 68,
    lengthKm: 2.9,
    workType: 'Urban Asphalt Road, Cycle Track & Pedestrian Paving',
    description:
      'Upgradation of the Rankala-Kalamba urban corridor with dedicated pedestrian walkways, permeable paver shoulders, and rainwater harvesting pits.',
    photos: [
      {
        url: 'https://images.unsplash.com/photo-1581094288338-2314dddb7ece?auto=format&fit=crop&w=1000&q=80',
        caption: 'Surface paving and kerb alignment near Kalamba (DEMO DATA)',
        date: '2025-11-02',
      },
    ],
    timeline: [
      { phase: 'Tender Published & Awarded', date: '2025-02-01', completed: true },
      { phase: 'Drainage & Footpath Kerbs', date: '2025-06-30', completed: true },
      { phase: 'Asphalt Wearing Course', date: '2025-12-15', completed: false },
      { phase: 'Final Handover', date: '2026-02-28', completed: false },
    ],
    documents: [
      { title: 'Tender Notice (KMC/RD/2025/017)', status: 'Available (DEMO)', refNo: 'TN-KOP-017' },
      { title: 'Work Order', status: 'Available (DEMO)', refNo: 'WO-KOP-2025-04' },
      { title: 'Completion Certificate', status: 'Pending Completion', refNo: 'CC-PENDING' },
    ],
  },
  {
    id: 'MH-SOL-2025-019',
    roadName: 'Akkalkot Road Rural Connectivity Upgrade',
    location: 'Kumbhari Phata to Valsang Village Border',
    district: 'Solapur',
    department: 'Zilla Parishad Rural Roads (PMGSY)',
    contractorName: 'Deccan Earthmovers & Contractors',
    contractorContact: 'deccan.earth-demo@example.in | Reg: MH-ZP-6120 (DEMO)',
    approvedBudget: 4200000,
    fundsReleased: 1500000,
    reportedExpenditure: 650000,
    startDate: '2025-09-01',
    expectedCompletionDate: '2026-08-30',
    status: 'Tender Approved',
    progress: 15,
    lengthKm: 5.6,
    workType: 'All-Weather Rural Blacktop Road & Culverts',
    description:
      'Upgrading unpaved agricultural market access road to an all-weather bituminous road with three box culverts for monsoon drainage.',
    photos: [
      {
        url: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=80',
        caption: 'Initial site grading and survey pegs (DEMO DATA)',
        date: '2025-10-20',
      },
    ],
    timeline: [
      { phase: 'Tender Published & Awarded', date: '2025-08-12', completed: true },
      { phase: 'Site Clearance & Embankment', date: '2025-11-30', completed: false },
      { phase: 'Culvert Construction', date: '2026-03-15', completed: false },
      { phase: 'Bituminous Surfacing', date: '2026-08-30', completed: false },
    ],
    documents: [
      { title: 'Tender Notice (ZP/SOL/PMGSY/2025/09)', status: 'Available (DEMO)', refNo: 'TN-SOL-009' },
      { title: 'Work Order', status: 'Available (DEMO)', refNo: 'WO-SOL-2025-18' },
      { title: 'Completion Certificate', status: 'Pending Completion', refNo: 'CC-PENDING' },
    ],
  },
  {
    id: 'MH-SAT-2024-006',
    roadName: 'Satara to Kaas Plateau Approach Road',
    location: 'Yavateshwar Ghat Section (KM 4 to KM 12)',
    district: 'Satara',
    department: 'Public Works Department (PWD)',
    contractorName: 'Western Ghats Infra Pvt. Ltd.',
    contractorContact: 'wg.infra-demo@example.in | Reg: MH-PWD-3890 (DEMO)',
    approvedBudget: 11000000,
    fundsReleased: 11000000,
    reportedExpenditure: 10650000,
    startDate: '2024-02-15',
    expectedCompletionDate: '2025-08-20',
    status: 'Completed',
    progress: 100,
    lengthKm: 8.0,
    workType: 'Ghat Road Strengthening, Retaining Walls & Crash Barriers',
    description:
      'Eco-sensitive ghat road strengthening with stone-masonry retaining walls, W-beam crash barriers, and hairpin bend mirrors.',
    photos: [
      {
        url: 'https://images.unsplash.com/photo-1515162816999-a0c47dc192f7?auto=format&fit=crop&w=1000&q=80',
        caption: 'Completed ghat stretch with safety barriers (DEMO DATA)',
        date: '2025-08-10',
      },
    ],
    timeline: [
      { phase: 'Tender Published & Awarded', date: '2024-01-10', completed: true },
      { phase: 'Retaining Wall Masonry', date: '2024-09-25', completed: true },
      { phase: 'Asphalt Resurfacing', date: '2025-05-18', completed: true },
      { phase: 'Crash Barriers & Handover', date: '2025-08-18', completed: true },
    ],
    documents: [
      { title: 'Tender Notice (PWD/SAT/2024/052)', status: 'Available (DEMO)', refNo: 'TN-SAT-052' },
      { title: 'Work Order', status: 'Available (DEMO)', refNo: 'WO-SAT-2024-11' },
      { title: 'Completion Certificate', status: 'Issued (DEMO)', refNo: 'CC-SAT-2025-44' },
    ],
  },
  {
    id: 'MH-AMR-2025-015',
    roadName: 'Badnera Road Flyover Approach & Service Lane',
    location: 'Rajapeth Square to Badnera Naka',
    district: 'Amravati',
    department: 'Maharashtra State Road Development Corp (MSRDC)',
    contractorName: 'Apex Urban Projects Ltd.',
    contractorContact: 'amravati@apexurban-demo.in | Reg: MH-MSRDC-4910 (DEMO)',
    approvedBudget: 15600000,
    fundsReleased: 9800000,
    reportedExpenditure: 7400000,
    startDate: '2025-01-20',
    expectedCompletionDate: '2026-06-30',
    status: 'In Progress',
    progress: 55,
    lengthKm: 3.4,
    workType: 'Flyover Approach Ramp & Service Road Paving',
    description:
      'Construction of reinforced earth approach ramps and paved service lanes along Badnera Road to ease city-center bottleneck.',
    photos: [
      {
        url: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1000&q=80',
        caption: 'Approach pier cap and ramp earthwork (DEMO DATA)',
        date: '2025-10-28',
      },
    ],
    timeline: [
      { phase: 'Tender Published & Awarded', date: '2024-12-18', completed: true },
      { phase: 'Foundation & Pier Work', date: '2025-06-10', completed: true },
      { phase: 'RE Wall & Ramp Filling', date: '2026-01-25', completed: false },
      { phase: 'Deck Wearing Coat & Handover', date: '2026-06-30', completed: false },
    ],
    documents: [
      { title: 'Tender Notice (MSRDC/AMR/2024/204)', status: 'Available (DEMO)', refNo: 'TN-AMR-204' },
      { title: 'Work Order', status: 'Available (DEMO)', refNo: 'WO-AMR-2025-03' },
      { title: 'Completion Certificate', status: 'Pending Completion', refNo: 'CC-PENDING' },
    ],
  },
  {
    id: 'MH-RAT-2024-027',
    roadName: 'Chiplun to Guhagar Coastal Highway Stretch',
    location: 'Rampur Phata to Margtamhane',
    district: 'Ratnagiri',
    department: 'Public Works Department (PWD)',
    contractorName: 'Konkan Coastal Infra LLP',
    contractorContact: 'ratnagiri@konkancoastal-demo.in | Reg: MH-PWD-8823 (DEMO)',
    approvedBudget: 8400000,
    fundsReleased: 5200000,
    reportedExpenditure: 3800000,
    startDate: '2024-11-01',
    expectedCompletionDate: '2025-12-15',
    status: 'Delayed',
    progress: 40,
    lengthKm: 6.1,
    workType: 'Coastal Highway Resurfacing & Slope Protection',
    description:
      'Resurfacing and landslide slope protection along the Chiplun-Guhagar corridor. Progress slowed during heavy Konkan monsoon.',
    photos: [
      {
        url: 'https://images.unsplash.com/photo-1590486803833-1c5dc8ddd4c8?auto=format&fit=crop&w=1000&q=80',
        caption: 'Slope stabilization and road base preparation (DEMO DATA)',
        date: '2025-09-29',
      },
    ],
    timeline: [
      { phase: 'Tender Published & Awarded', date: '2024-10-05', completed: true },
      { phase: 'Slope Gabion Wall Work', date: '2025-04-15', completed: true },
      { phase: 'Bituminous Resurfacing', date: '2026-01-20', completed: false },
      { phase: 'Final Audit & Handover', date: '2026-03-31', completed: false },
    ],
    documents: [
      { title: 'Tender Notice (PWD/RAT/2024/141)', status: 'Available (DEMO)', refNo: 'TN-RAT-141' },
      { title: 'Work Order', status: 'Available (DEMO)', refNo: 'WO-RAT-2024-41' },
      { title: 'Completion Certificate', status: 'Pending Completion', refNo: 'CC-PENDING' },
    ],
  },
];

export const MONTHLY_EXPENDITURE_TRENDS = [
  { month: 'Jan 2025', released: 8200000, expenditure: 5400000 },
  { month: 'Feb 2025', released: 9500000, expenditure: 6800000 },
  { month: 'Mar 2025', released: 12400000, expenditure: 9900000 },
  { month: 'Apr 2025', released: 10800000, expenditure: 8700000 },
  { month: 'May 2025', released: 11200000, expenditure: 9400000 },
  { month: 'Jun 2025', released: 6400000, expenditure: 4900000 },
  { month: 'Jul 2025', released: 5800000, expenditure: 4300000 },
  { month: 'Aug 2025', released: 7100000, expenditure: 5600000 },
  { month: 'Sep 2025', released: 9900000, expenditure: 8100000 },
  { month: 'Oct 2025', released: 13100000, expenditure: 11200000 },
  { month: 'Nov 2025', released: 10600000, expenditure: 9600000 },
];

export const PROJECT_STATUSES = [
  'Tender Approved',
  'In Progress',
  'Delayed',
  'Completed',
];

export function loadProjects() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_PROJECTS;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_PROJECTS;
  } catch {
    return INITIAL_PROJECTS;
  }
}

export function saveProjects(projects) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  } catch {
    // Ignore storage quota errors in demo mode
  }
}

export function resetProjectsStorage() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore
  }
  return INITIAL_PROJECTS;
}
