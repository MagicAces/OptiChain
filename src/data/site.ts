/**
 * Central content for the OptiChain Consulting site.
 * Edit copy here — components read from this file so text lives in one place.
 */
import {
  Search,
  FileText,
  GraduationCap,
  BadgeCheck,
  TrendingDown,
  ShieldCheck,
  Gauge,
  FileCheck,
  Scale,
  type LucideIcon,
} from 'lucide-react'

export const site = {
  name: 'OptiChain',
  full: 'OptiChain Consulting',
  tagline: 'Empowering Supply Chains. Enabling Growth.',
  location: 'Accra, Ghana',
  email: 'matilda.bemps@gmail.com',
  // Optional: paste a free Web3Forms access key (https://web3forms.com — enter
  // the email above, no account needed) to make the contact form deliver real
  // emails. Leave blank to fall back to opening the visitor's mail app.
  web3formsKey: 'ff32c095-cc04-4a84-88a1-5b20cc1c3d3c',
}

export const nav = [
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Value', href: '#value' },
  { label: 'Process', href: '#process' },
  { label: 'Team', href: '#team' },
  { label: 'Contact', href: '#contact' },
]

/** Companies where the founders built their track record. */
export const heritage = [
  'Kosmos Energy',
  'Hess Ghana',
  'Aker Energy',
  'TechnipFMC',
  'Eni Ghana',
]

export interface Stat {
  value: number
  suffix?: string
  prefix?: string
  label: string
}
export const stats: Stat[] = [
  { value: 20, suffix: '+', label: 'Years combined expertise' },
  { value: 5, label: 'Global energy majors' },
  { value: 100, suffix: '%', label: 'Compliance-first delivery' },
  { value: 4, label: 'Core advisory practices' },
]

export interface Service {
  icon: LucideIcon
  title: string
  blurb: string
  points: string[]
}
export const services: Service[] = [
  {
    icon: Search,
    title: 'Procurement & Contracting Advisory',
    blurb:
      'Sharpen sourcing strategy and de-risk every contract, from first tender to final signature.',
    points: [
      'Strategic sourcing & tender management',
      'Supplier evaluation and onboarding',
      'Contract drafting, negotiation & compliance',
      'Procurement process optimization',
    ],
  },
  {
    icon: FileText,
    title: 'Tendering, Procurement & Sourcing',
    blurb:
      'Run transparent, defensible tenders that stand up to scrutiny and deliver measurable value.',
    points: [
      'End-to-end tendering processes',
      'Transparent supplier evaluation frameworks',
      'Cost and risk analysis for major projects',
    ],
  },
  {
    icon: GraduationCap,
    title: 'Supply Chain Training & Capability',
    blurb:
      'Build in-house teams that operate to international standards — long after we leave the room.',
    points: [
      'Customized procurement & logistics training',
      'Contract management & local-content workshops',
      'Coaching for SMEs entering supply networks',
    ],
  },
  {
    icon: BadgeCheck,
    title: 'Business Permits & Licensing Support',
    blurb:
      'Land in Ghana compliant from day one, with the right permits and the right relationships.',
    points: [
      'Advisory for setting up operations in Ghana',
      'Business registration, permits & compliance',
      'Liaison with local regulatory authorities',
    ],
  },
]

export interface Strength {
  icon: LucideIcon
  title: string
  body: string
}
export const strengths: Strength[] = [
  {
    icon: TrendingDown,
    title: 'Cost savings',
    body: 'Reduce procurement costs by identifying and delivering sustainable savings opportunities.',
  },
  {
    icon: ShieldCheck,
    title: 'Compliance & risk',
    body: 'Ensure regulatory compliance while minimizing audit findings and procurement risks.',
  },
  {
    icon: Gauge,
    title: 'Supplier performance',
    body: 'Improve supplier performance through effective monitoring, evaluation, and accountability.',
  },
  {
    icon: FileCheck,
    title: 'Contract governance',
    body: 'Strengthen contract governance to reduce disputes and enhance contract outcomes.',
  },
  {
    icon: Scale,
    title: 'Transparency & trust',
    body: 'Deliver transparent procurement processes that build stakeholder trust and confidence.',
  },
]

export interface Step {
  no: string
  title: string
  body: string
}
export const process: Step[] = [
  {
    no: '01',
    title: 'Discover',
    body: 'We map your procurement landscape, contracts, and compliance exposure to find where value leaks.',
  },
  {
    no: '02',
    title: 'Design',
    body: 'We architect sourcing strategies, tender frameworks, and setup roadmaps tailored to Ghana’s market.',
  },
  {
    no: '03',
    title: 'Deliver',
    body: 'We execute alongside your team — negotiating, onboarding suppliers, and securing permits.',
  },
  {
    no: '04',
    title: 'Develop',
    body: 'We transfer capability so your people run a compliant, efficient supply chain independently.',
  },
]

export interface Founder {
  name: string
  role: string
  photo: string
  bio: string
  companies: string[]
}
export const founders: Founder[] = [
  {
    name: 'Matilda Ogolo',
    role: 'Co-Founder & Lead Consultant',
    photo: `${import.meta.env.BASE_URL}team/matilda.jpg`,
    bio: 'A seasoned Supply Chain & Procurement Specialist with extensive oil-and-gas experience. Matilda has held strategic roles across major energy operators, with expertise spanning strategic sourcing, vendor management, contract negotiation, and logistics optimization.',
    companies: ['Kosmos Energy', 'Hess Ghana', 'Aker Energy', 'TechnipFMC'],
  },
  {
    name: 'Vivian Adu Amankwa',
    role: 'Co-Founder & Partner Consultant',
    photo: `${import.meta.env.BASE_URL}team/vivian.jpg`,
    bio: 'An accomplished Contracting and Supply Chain Professional with years of experience in the energy sector. Vivian brings deep knowledge of procurement contracting, supplier relationship management, and process governance that keeps complex projects efficient and compliant.',
    companies: ['Eni Ghana', 'TechnipFMC Ghana'],
  },
]
