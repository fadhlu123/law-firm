import type { Job } from "./types";

export const jobs: Job[] = [
  {
    slug: "senior-associate-corporate-ma",
    title: "Senior Associate, Corporate & M&A",
    department: "Corporate",
    location: "Dubai, UAE",
    type: "Full-time",
    description:
      "We are looking for a senior associate with strong transactional experience to support our Corporate practice on M&A, restructuring, and cross-border structuring mandates for regional and international clients.",
    requirements: [
      "5–8 years' post-qualification experience in corporate/M&A, ideally including regional or Gulf transactions",
      "Qualified lawyer in a common law or UAE-recognised jurisdiction",
      "Fluent English required; Arabic strongly preferred",
      "Comfortable leading transaction workstreams with senior client contact",
    ],
  },
  {
    slug: "associate-commercial-litigation",
    title: "Associate, Commercial Litigation",
    department: "Disputes",
    location: "Dubai, UAE",
    type: "Full-time",
    description:
      "An opportunity to join our Commercial Litigation team working on high-value contractual, shareholder, and enforcement disputes before the UAE onshore courts and DIFC.",
    requirements: [
      "2–5 years' litigation experience, UAE court experience an advantage",
      "Strong legal research and drafting skills in English; Arabic drafting ability a plus",
      "Comfortable managing case files independently under partner supervision",
    ],
  },
  {
    slug: "arbitration-associate",
    title: "Associate, Arbitration",
    department: "Disputes",
    location: "Dubai, UAE",
    type: "Full-time",
    description:
      "Join our Arbitration group supporting DIAC, ICC, and LCIA proceedings across construction, energy, and general commercial disputes, working directly with our Head of Disputes.",
    requirements: [
      "3–6 years' arbitration or international disputes experience",
      "Experience with witness statement and expert evidence coordination",
      "Excellent written English; additional languages an advantage",
    ],
  },
  {
    slug: "immigration-paralegal",
    title: "Immigration & Corporate Mobility Paralegal",
    department: "Immigration",
    location: "Dubai, UAE",
    type: "Full-time",
    description:
      "Support our Immigration practice's growing Golden Visa and corporate mobility caseload, managing applications from intake through approval.",
    requirements: [
      "2+ years' experience in UAE immigration or corporate mobility",
      "Detail-oriented with strong case-tracking discipline",
      "Fluent English; Arabic or Hindi a plus for client communication",
    ],
  },
  {
    slug: "tax-compliance-associate",
    title: "Associate, Tax & Regulatory Compliance",
    department: "Tax & Compliance",
    location: "Dubai, UAE",
    type: "Full-time",
    description:
      "Support Corporate Tax, VAT, and regulatory compliance mandates for a diverse client base spanning free zone entities, financial institutions, and multinational groups.",
    requirements: [
      "2–4 years' UAE tax or regulatory compliance experience",
      "Familiarity with Federal Tax Authority and Central Bank/DFSA requirements",
      "Strong analytical and client-facing communication skills",
    ],
  },
  {
    slug: "legal-secretary-bilingual",
    title: "Bilingual Legal Secretary (Arabic/English)",
    department: "Business Support",
    location: "Dubai, UAE",
    type: "Full-time",
    description:
      "Provide dedicated administrative and document support to our Litigation and Family Law partners, including court filing coordination and client liaison.",
    requirements: [
      "3+ years' experience as a legal secretary in a UAE law firm",
      "Fluent written and spoken Arabic and English",
      "Strong organisational skills and discretion handling sensitive files",
    ],
  },
];

export function getJobBySlug(slug: string) {
  return jobs.find((job) => job.slug === slug);
}
