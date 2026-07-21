import type { Lawyer } from "./types";

export const lawyers: Lawyer[] = [
  {
    slug: "edward-braham",
    name: "Edward Braham",
    position: "Founding & Managing Partner",
    initials: "EB",
    bio: [
      "Edward founded the firm in 2006 after nearly a decade advising multinational corporations on market entry, corporate structuring, and privatisation transactions across the Gulf. He leads the firm's Corporate and Banking & Finance practices and chairs the management committee.",
      "He is regularly retained by sovereign and quasi-sovereign clients on transactions requiring both deep local regulatory knowledge and international transaction discipline.",
    ],
    education: [
      "LL.M., Banking & Finance Law, London School of Economics",
      "LL.B. (Hons), University of Bristol",
    ],
    languages: ["English", "Arabic"],
    practiceAreaSlugs: ["corporate-law", "banking-finance", "compliance-regulatory"],
    experienceYears: 22,
    email: "edwardbraham0220@zohomail.com",
    linkedin: "https://www.linkedin.com/in/edward-braham-example",
  },
  {
    slug: "elizabeth-reeves",
    name: "Elizabeth Reeves",
    position: "Senior Partner, Head of Disputes",
    initials: "ER",
    bio: [
      "Elizabeth co-founded the firm after a decade in London litigation practice and now leads the Commercial Litigation and Arbitration groups. She has appeared as counsel in DIAC, ICC, and LCIA arbitrations across the energy, construction, and financial services sectors.",
      "She also sits as an arbitrator on regional institutional panels, giving her a rare dual perspective as both advocate and adjudicator.",
    ],
    education: [
      "Bar Vocational Course, Inns of Court School of Law, London",
      "M.A. Jurisprudence, University of Oxford",
    ],
    languages: ["English", "French"],
    practiceAreaSlugs: ["commercial-litigation", "arbitration", "construction-law"],
    experienceYears: 24,
    email: "e.reeves@emirateselitelegal.ae",
    linkedin: "https://www.linkedin.com/in/elizabeth-reeves-example",
  },
  {
    slug: "mariam-al-suwaidi",
    name: "Mariam Al Suwaidi",
    position: "Partner, Head of Family Law",
    initials: "MS",
    bio: [
      "Mariam leads the Family Law and Inheritance & Wills practices, advising both Emirati and expatriate families on sensitive matrimonial, custody, and succession matters. She was among the first practitioners in Dubai to advise extensively under the Civil Personal Status Law for non-Muslims.",
      "Clients value her calm, discreet approach to matters that are often as emotionally difficult as they are legally complex.",
    ],
    education: [
      "LL.M., Family & Personal Status Law, Sorbonne University Abu Dhabi",
      "Bachelor of Laws, Dubai University College",
    ],
    languages: ["Arabic", "English"],
    practiceAreaSlugs: ["family-law", "inheritance-wills", "civil-litigation"],
    experienceYears: 15,
    email: "m.alsuwaidi@emirateselitelegal.ae",
    linkedin: "https://www.linkedin.com/in/mariam-alsuwaidi-example",
  },
  {
    slug: "james-whitfield",
    name: "James Whitfield",
    position: "Partner, Real Estate & Construction",
    initials: "JW",
    bio: [
      "James advises developers, contractors, and institutional investors on the full real estate and construction lifecycle, from land acquisition through FIDIC contract negotiation and final account disputes.",
      "Before joining the firm, he practised construction law in Hong Kong and Sydney, giving him a broad comparative view of how major infrastructure disputes are actually won.",
    ],
    education: [
      "LL.B. (Hons), University of Melbourne",
      "Diploma in International Construction Contracts, King's College London",
    ],
    languages: ["English"],
    practiceAreaSlugs: ["real-estate-law", "construction-law", "arbitration"],
    experienceYears: 17,
    email: "j.whitfield@emirateselitelegal.ae",
    linkedin: "https://www.linkedin.com/in/james-whitfield-example",
  },
  {
    slug: "omar-al-farsi",
    name: "Omar Al Farsi",
    position: "Partner, Criminal Defense",
    initials: "OF",
    bio: [
      "Omar leads the Criminal Defense practice, representing individuals and corporates in financial crime, cybercrime, and general criminal proceedings before the Dubai and Abu Dhabi public prosecution and courts.",
      "He is known among clients for being reachable within the hour when a detention or urgent interrogation summons arises — a responsiveness he treats as core to the practice, not an accommodation.",
    ],
    education: [
      "Bachelor of Laws, Sharia & Law, Cairo University",
      "Advanced Certificate in Financial Crime, International Compliance Association",
    ],
    languages: ["Arabic", "English"],
    practiceAreaSlugs: ["criminal-defense", "compliance-regulatory", "civil-litigation"],
    experienceYears: 18,
    email: "o.alfarsi@emirateselitelegal.ae",
    linkedin: "https://www.linkedin.com/in/omar-alfarsi-example",
  },
  {
    slug: "priya-nandakumar",
    name: "Priya Nandakumar",
    position: "Senior Associate, Immigration & Corporate Mobility",
    initials: "PN",
    bio: [
      "Priya manages Golden Visa and corporate immigration mandates for individuals and employers, including large-scale sponsorship programmes for multinational relocations into the UAE.",
      "She previously worked in-house at a Dubai-based conglomerate managing mobility for over 4,000 employees, which shapes her practical, deadline-driven approach to visa strategy.",
    ],
    education: [
      "LL.M., International Business Law, University of Dubai",
      "Bachelor of Laws, National Law University, India",
    ],
    languages: ["English", "Hindi", "Tamil"],
    practiceAreaSlugs: ["immigration-law", "golden-visa", "business-setup-uae"],
    experienceYears: 11,
    email: "p.nandakumar@emirateselitelegal.ae",
    linkedin: "https://www.linkedin.com/in/priya-nandakumar-example",
  },
  {
    slug: "faisal-al-zaabi",
    name: "Faisal Al Zaabi",
    position: "Partner, Tax & Regulatory",
    initials: "FZ",
    bio: [
      "Faisal leads the firm's Tax Law and Compliance & Regulatory practices, guiding clients through UAE Corporate Tax registration, VAT structuring, and Central Bank and DFSA regulatory requirements.",
      "He worked previously with a Big Four tax advisory practice in Dubai before moving into legal practice, giving clients advice that is workable at the audit and filing level, not just theoretically sound.",
    ],
    education: [
      "LL.M., Tax Law, New York University",
      "Bachelor of Laws, American University in Dubai",
    ],
    languages: ["Arabic", "English"],
    practiceAreaSlugs: ["tax-law", "compliance-regulatory", "banking-finance"],
    experienceYears: 14,
    email: "f.alzaabi@emirateselitelegal.ae",
    linkedin: "https://www.linkedin.com/in/faisal-alzaabi-example",
  },
  {
    slug: "sofia-carvalho",
    name: "Sofia Carvalho",
    position: "Senior Associate, IP, Trade & Maritime",
    initials: "SC",
    bio: [
      "Sofia advises brand owners, shipping operators, and trading companies on intellectual property enforcement, customs and trade compliance, and maritime disputes arising from the UAE's Gulf shipping routes.",
      "She has led GCC-wide trademark filing programmes for consumer brands entering the region and regularly liaises directly with UAE Customs on counterfeit seizure matters.",
    ],
    education: [
      "LL.M., Intellectual Property Law, Queen Mary University of London",
      "Bachelor of Laws, Universidade de Lisboa",
    ],
    languages: ["English", "Portuguese", "Spanish"],
    practiceAreaSlugs: ["intellectual-property", "international-trade", "maritime-law"],
    experienceYears: 9,
    email: "s.carvalho@emirateselitelegal.ae",
    linkedin: "https://www.linkedin.com/in/sofia-carvalho-example",
  },
];

export function getLawyerBySlug(slug: string) {
  return lawyers.find((lawyer) => lawyer.slug === slug);
}
