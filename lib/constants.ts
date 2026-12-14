// ─────────────────────────────────────────────────────────────────────────────
// PVGC — Site Constants & Content Data
// All structured content derived from geotechnical lab brochure
// ─────────────────────────────────────────────────────────────────────────────

// ─── Navigation ───────────────────────────────────────────────────────────────
// PVGC is now a two-sided marketplace (mine sites <-> accredited labs), not a
// single lab's own marketing site — the nav reflects both sides.

export const NAV_LINKS = [
  { label: 'For Mine Sites',   href: '/for-mine-sites'   },
  { label: 'For Labs',         href: '/for-laboratories' },
  { label: 'Post a Project',   href: '/post-project'     },
  { label: 'Register a Lab',   href: '/register-lab'     },
  { label: 'About',            href: '/about'            },
  { label: 'Contact',          href: '/contact'          },
] as const

// Reference links still used by Services/Industries/Projects (not in the main nav).
export const SECONDARY_NAV_LINKS = [
  { label: 'Services',   href: '/services'   },
  { label: 'Industries', href: '/industries' },
  { label: 'Projects',   href: '/projects'   },
] as const

// ─── Contact ─────────────────────────────────────────────────────────────────

export const CONTACT_INFO = {
  projectsEmail: 'projects@pvgc.ca',
  labsEmail:     'labs@pvgc.ca',
  email:         'projects@pvgc.ca', // default / generic contact
  phones:        ['+1 (647) 864-5112', '+(506) 451-5811'],
  address:       'Fredericton, NB, Canada',
}

// Where form-submission notification emails actually land. Kept separate
// from CONTACT_INFO above (which is the branded address shown publicly on
// the site) so the real inbox can be swapped without touching what visitors
// see. Every form (Contact, Post a Project, Register a Lab) sends here.
export const NOTIFICATION_EMAIL = 'het.vekariya51@gmail.com'

// ─── Network stats (marketplace-wide, not just PVGC's own lab) ───────────────
// NOTE: these are the network's own claimed figures (labs, countries, matches).
// Flag to the business owner: confirm these are real/current before publishing —
// unlike the ASTM/category counts (which are derived from this codebase), these
// describe business traction and must come from the owner, not be invented.

export const NETWORK_STATS = [
  { end: 150, suffix: '+', label: 'Registered Labs',     sub: 'Vetted global network' },
  { end: 22,  suffix: '+', label: 'Countries',           sub: 'Worldwide lab coverage' },
  { end: 340, suffix: '+', label: 'Projects Matched',    sub: 'Mine sites served' },
  { end: 24,  suffix: 'hr', label: 'Matching Time',      sub: 'Brief to lab proposals' },
] as const

// ─── How Matching Works ───────────────────────────────────────────────────────

export const HOW_IT_WORKS = [
  { step: '01', title: 'Post',       body: 'Mine site submits a project brief on pvgc.ca — sample count, test types, timeline.' },
  { step: '02', title: 'Match',      body: 'PVGC matches the brief to qualified, vetted labs from our global network.' },
  { step: '03', title: 'Get Tested', body: "Labs submit proposals, the site selects one, and testing begins — PVGC monitors quality throughout." },
] as const

// ─── For Mine Sites page ──────────────────────────────────────────────────────

export const MINE_SITE_STEPS = [
  { step: '01', title: 'Post Your Brief',     body: 'Tell us what you need tested — sample count, test types, timeline, location. Takes 5 minutes.' },
  { step: '02', title: 'Receive Proposals',   body: 'PVGC matches your brief to qualified, vetted labs in our network. Proposals arrive within 24 hours.' },
  { step: '03', title: 'Select & Start',      body: 'Compare proposals, choose your lab, and get to work. PVGC monitors quality through completion.' },
] as const

export const MINE_SITE_SECTORS = [
  { name: 'Tailings',    body: 'CSL determination, tailings characterization, and dam safety testing.' },
  { name: 'Exploration', body: 'Geotechnical index and strength testing for early-stage drill programs.' },
  { name: 'Open-Pit',    body: 'Slope stability, rock strength, and large-scale shear testing.' },
  { name: 'Underground', body: 'Ground support design data and rock mass characterization.' },
] as const

export const MINE_SITE_TRUST = [
  { title: 'ASTM Compliance',  body: 'Every lab in our network tests to current ASTM International standards.' },
  { title: 'ISO 17025 Network', body: 'Registered labs hold or are pursuing ISO 17025 accreditation.' },
  { title: 'PVGC Vetting',     body: 'We review credentials, equipment, and track record before any lab joins the network.' },
] as const

// ─── For Laboratories page ────────────────────────────────────────────────────

export const LAB_BENEFITS = [
  { title: 'Qualified Leads',   body: 'Mining project briefs matched to your specific test capabilities — not generic inquiries.' },
  { title: 'No Cold Outreach',  body: 'Leads come to you. No more chasing mine sites or bidding blind on RFPs.' },
  { title: 'Global Visibility', body: 'Appear in front of mine sites and mining companies worldwide, not just your local market.' },
] as const

export const LAB_REQUIREMENTS = [
  'ISO 17025 accreditation preferred (in-progress accepted)',
  'ASTM testing capability across at least one core category',
  'Minimum equipment list on file (triaxial, direct shear, consolidation, etc.)',
]

export const LAB_PRICING = [
  { title: 'Registration Fee',  value: 'CAD $500–$1,500/yr', body: 'Annual fee to appear in the network, includes a profile page on pvgc.ca.' },
  { title: 'Project Commission', value: '8–12%',             body: 'Paid only when you win a project through PVGC. Invoiced upon project start.' },
  { title: 'Featured Listing',  value: 'CAD $200–$500/mo',   body: 'Optional — premium placement at the top of search results for your specialties.' },
] as const

// ─── Project intake form options (Post a Project / Contact) ──────────────────

export const PROJECT_TYPES = [
  { value: 'tailings',       label: 'Tailings / Dam Safety' },
  { value: 'exploration',    label: 'Exploration' },
  { value: 'open-pit',       label: 'Open-Pit' },
  { value: 'underground',    label: 'Underground' },
  { value: 'infrastructure', label: 'Infrastructure / Site Works' },
  { value: 'other',          label: 'Other' },
]

export const PROJECT_TIMELINE_OPTIONS = [
  { value: 'immediate', label: 'Immediate (within 2 weeks)' },
  { value: '1-3mo',     label: '1 – 3 months' },
  { value: '3-6mo',     label: '3 – 6 months' },
  { value: '6plus',     label: '6+ months / Planning phase' },
]

// ─── Services Overview (navigation summary) ───────────────────────────────────

export const SERVICES_OVERVIEW = [
  { name: 'Strength & Stiffness',    slug: 'strength-stiffness'   },
  { name: '1-D Consolidation',       slug: 'consolidation'        },
  { name: 'Hydraulic Conductivity',  slug: 'hydraulic-conductivity'},
  { name: 'Filter Testing',          slug: 'filter-testing'       },
  { name: 'Unsaturated Soils',       slug: 'unsaturated-soils'    },
  { name: 'Rock Testing',            slug: 'rock-testing'         },
  { name: 'Index Testing',           slug: 'index-testing'        },
] as const

// ─── Full Service Categories ──────────────────────────────────────────────────

export interface ServiceItem {
  name: string
  astm?: string
}

export interface ServiceCategory {
  id:          string
  category:    string
  slug:        string
  description: string
  services:    ServiceItem[]
  highlight?:  boolean
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id:       'strength-stiffness',
    category: 'Strength & Stiffness',
    slug:     'strength-stiffness',
    description:
      'Comprehensive soil strength characterization for geotechnical design, liquefaction assessment, and tailings analysis using both standard and large-scale triaxial and shear test equipment.',
    highlight: true,
    services: [
      { name: 'Monotonic Triaxial (Standard & Large Scale)', astm: 'D4767, D7181, D2850, D2166' },
      { name: 'Cyclic Triaxial (Standard & Large Scale)',    astm: 'D5311'  },
      { name: 'Monotonic Direct Simple Shear',               astm: 'D6528'  },
      { name: 'Cyclic Direct Simple Shear',                  astm: 'D8296'  },
      { name: 'Direct Shear',                                astm: 'D3080'  },
      { name: 'Large Direct Shear',                          astm: 'D3080, D5321' },
      { name: 'Ring Shear',                                  astm: 'D7608, D6467' },
      { name: 'Resonant Column',                             astm: 'D4015'  },
    ],
  },
  {
    id:       'consolidation',
    category: '1-D Consolidation',
    slug:     'consolidation',
    description:
      'Settlement prediction and compressibility characterization of fine-grained soils under one-dimensional loading conditions.',
    services: [
      { name: '1-D Consolidation', astm: 'D2435, D4186, D4546' },
    ],
  },
  {
    id:       'hydraulic-conductivity',
    category: 'Hydraulic Conductivity',
    slug:     'hydraulic-conductivity',
    description:
      'Precise measurement of soil permeability across a wide range of pressures and boundary conditions for seepage and drainage analysis.',
    services: [
      { name: 'Flexible Wall Permeameter',            astm: 'D5084' },
      { name: 'High Pressure Flexible Wall Permeameter' },
      { name: 'Constant Head Permeameter',             astm: 'D2434' },
    ],
  },
  {
    id:       'filter-testing',
    category: 'Filter Testing',
    slug:     'filter-testing',
    description:
      'Specialized filter compatibility and internal erosion testing critical for dam design and earthwork structures.',
    services: [
      { name: 'Continuing Erosion Filter (CEF)' },
      { name: 'Filter Cohesion (Sandcastle)'    },
      { name: 'Pinhole Test', astm: 'D4647'     },
    ],
  },
  {
    id:       'unsaturated-soils',
    category: 'Unsaturated Soils',
    slug:     'unsaturated-soils',
    description:
      'Advanced testing capabilities for partially saturated soils, covering hydraulic and mechanical behavior above the water table.',
    services: [
      { name: 'Soil Water Characteristics Curve (SWCC)', astm: 'D6836' },
      { name: 'Hydraulic Conductivity of Unsaturated Soils', astm: 'D7664' },
      { name: 'Unsaturated Monotonic and Cyclic Triaxial' },
    ],
  },
  {
    id:       'rock-testing',
    category: 'Rock Testing',
    slug:     'rock-testing',
    description:
      'Full suite of intact rock and rock discontinuity testing, including a custom direct shear apparatus for joint characterization.',
    services: [
      { name: 'Triaxial Compressive Strength',          astm: 'D7012' },
      { name: 'Direct Shear of Discontinuities',        astm: 'D5607' },
      { name: 'Splitting Tensile Strength (Brazilian)', astm: 'D3967' },
      { name: 'Unconfined Compressive Strength',        astm: 'D7012' },
      { name: 'Point Load Index Test',                  astm: 'D5731' },
      { name: 'Leeb Hardness' },
    ],
  },
  {
    id:       'index-testing',
    category: 'Index Testing',
    slug:     'index-testing',
    description:
      'Essential soil classification and physical property testing to characterize material behaviour and support design parameters.',
    services: [
      { name: 'Moisture Content',              astm: 'D2216'       },
      { name: 'Grain Size Analysis',           astm: 'D6913, D7928'},
      { name: 'Atterberg Limits',              astm: 'D4318'       },
      { name: 'Specific Gravity',              astm: 'D854, C128'  },
      { name: 'Standard & Modified Proctor',   astm: 'D698, D1557' },
      { name: 'Maximum & Minimum Density',     astm: 'D4253, D4254'},
    ],
  },
]

// ─── Industries ───────────────────────────────────────────────────────────────

export const INDUSTRIES = [
  {
    id:          'mining',
    name:        'Mining & Tailings',
    description: 'Tailings dam characterization, CSL determination, and liquefaction assessments for safe tailings storage facility design.',
    icon:        'mountain',
  },
  {
    id:          'infrastructure',
    name:        'Infrastructure',
    description: 'Foundation investigations, settlement analysis, and slope stability testing for bridges, roads, and major infrastructure.',
    icon:        'bridge',
  },
  {
    id:          'environmental',
    name:        'Environmental',
    description: 'Contaminant transport modelling support, seepage analysis, and remediation design data for environmental engineering.',
    icon:        'leaf',
  },
  {
    id:          'construction',
    name:        'Construction',
    description: 'Compaction control, bearing capacity, and material classification for commercial and industrial construction projects.',
    icon:        'building',
  },
  {
    id:          'government',
    name:        'Government & Public',
    description: 'Regulatory-compliant testing for public infrastructure, dam safety reviews, and national standards compliance.',
    icon:        'landmark',
  },
  {
    id:          'junior-exploration',
    name:        'Junior & Exploration Mining',
    description: 'Right-sized geotechnical testing for companies with one active drill program — no minimum project size, fast turnaround.',
    icon:        'compass',
  },
  {
    id:          'energy',
    name:        'Energy & Resources',
    description: 'Geotechnical support for hydropower, oil & gas, renewable energy, and pipeline corridor investigations.',
    icon:        'zap',
  },
] as const

// ─── Stats / Key Numbers ─────────────────────────────────────────────────────

export const STATS = [
  { value: '40+',  label: 'ASTM Standards',   description: 'Fully accredited test methods' },
  { value: '7',    label: 'Test Categories',  description: 'Soil, rock, and hydraulic testing' },
  { value: '100%', label: 'ASTM Compliant',   description: 'Every test, every time'  },
  { value: '24hr', label: 'Reporting',        description: 'Fast-track available'    },
] as const

// ─── Differentiators / Why PVGC ──────────────────────────────────────────────

export const DIFFERENTIATORS = [
  {
    title:       'Tailings Specialization',
    description: 'Deep expertise in tailings characterization and critical state line determination — capabilities rarely found outside major research institutions.',
    icon:        'layers',
  },
  {
    title:       'Large-Scale Capabilities',
    description: 'Large-scale triaxial and direct shear equipment for testing coarse-grained materials and rockfill that standard lab apparatus cannot accommodate.',
    icon:        'maximize',
  },
  {
    title:       'Custom Apparatus',
    description: 'Custom-designed direct shear apparatus purpose-built for testing rock discontinuities with precision unmatched by commercial equipment.',
    icon:        'tool',
  },
  {
    title:       'ASTM Compliance',
    description: 'Every test performed strictly in accordance with current ASTM International standards, providing defensible data for regulatory submissions.',
    icon:        'badge-check',
  },
  {
    title:       'Integrated Reporting',
    description: 'Comprehensive data packages with professional interpretation — not just raw numbers but engineering insights your team can act on.',
    icon:        'file-text',
  },
  {
    title:       'Responsive Service',
    description: 'Direct access to senior geotechnical professionals throughout your project, from sample receipt through final deliverable.',
    icon:        'headphones',
  },
] as const

// ─── Featured ASTM Standards ─────────────────────────────────────────────────

export const FEATURED_ASTM = [
  'D4767', 'D7181', 'D5311', 'D6528', 'D8296',
  'D3080', 'D5321', 'D7608', 'D4015', 'D5084',
  'D7012', 'D5607', 'D4318', 'D6913', 'D4647',
] as const

// ─── Industry → Service Category map (for the Capability Finder) ─────────────
// Which test categories are most relevant to each industry. Mirrors the test
// lists already written out on the Industries page, just indexed by category
// slug so Services and Industries can cross-link each other.

export const INDUSTRY_SERVICE_MAP: Record<string, string[]> = {
  mining:          ['strength-stiffness', 'consolidation', 'index-testing'],
  infrastructure:  ['consolidation', 'strength-stiffness', 'index-testing', 'rock-testing'],
  environmental:   ['hydraulic-conductivity', 'filter-testing', 'unsaturated-soils', 'index-testing'],
  construction:    ['index-testing', 'consolidation'],
  government:      ['strength-stiffness', 'rock-testing', 'consolidation'],
  energy:          ['hydraulic-conductivity', 'rock-testing', 'strength-stiffness'],
  'junior-exploration': ['index-testing', 'strength-stiffness'],
}
