export const firm = {
  name: "Emirates Elite Advocacy and Legal Consultants",
  shortName: "Emirates Elite",
  monogram: "EE",
  legalName: "Emirates Elite Advocacy and Legal Consultants",
  tagline: "Trusted Legal Excellence Across the UAE",
  founded: 2006,
  descriptionShort:
    "A full-service Dubai law firm advising governments, institutions, and private clients across the UAE and the wider Gulf.",
  addressLines: [
    "Dubai, United Arab Emirates",
    "Serving clients across Dubai and Abu Dhabi",
  ],
  phone: "+1 857-575-9408",
  phoneHref: "+18575759408",
  whatsapp: "+971 52 555 4980",
  whatsappHref: "971525554980",
  email: "edwardbraham0220@zohomail.com",
  consultationEmail: "edwardbraham0220@zohomail.com",
  careersEmail: "edwardbraham0220@zohomail.com",
  officeHours: [
    { days: "Sunday – Thursday", hours: "8:30 AM – 6:30 PM" },
    { days: "Friday", hours: "By appointment only" },
    { days: "Saturday", hours: "Closed" },
  ],
  social: {
    linkedin: "https://www.linkedin.com/company/emirates-elite-legal",
    instagram: "https://www.instagram.com/emirateselitelegal",
    twitter: "https://x.com/eelegal_ae",
    youtube: "https://www.youtube.com/@emirateselitelegal",
  },
  mapEmbedSrc: "https://www.google.com/maps?q=Dubai+United+Arab+Emirates&output=embed",
  mapsLink: "https://maps.google.com/?q=Dubai+United+Arab+Emirates",
  stats: [
    { label: "Years of Combined Practice", value: 20, suffix: "+" },
    { label: "Matters Successfully Resolved", value: 3400, suffix: "+" },
    { label: "Qualified Lawyers & Consultants", value: 46, suffix: "" },
    { label: "Jurisdictions Served", value: 18, suffix: "" },
  ],
};

export type Firm = typeof firm;
