// ─────────────────────────────────────────────────────────────────────────────
// PVGC — Site Constants & Content Data
// All structured content derived from geotechnical lab brochure
// ─────────────────────────────────────────────────────────────────────────────

// ─── Navigation ───────────────────────────────────────────────────────────────

export const NAV_LINKS = [
  { label: 'Services',   href: '/services'   },
  { label: 'Industries', href: '/industries' },
  { label: 'Projects',   href: '/projects'   },
  { label: 'About',      href: '/about'      },
  { label: 'Contact',    href: '/contact'    },
] as const

// ─── Contact ─────────────────────────────────────────────────────────────────

export const CONTACT_INFO = {
  email:   'het.vekariya51@gmail.com',
  phones:  ['+1 (647) 864-5112', '+(506) 451-5811'],
  address: 'Fredericton, NB, Canada',
}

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
}
