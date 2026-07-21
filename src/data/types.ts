export type PracticeArea = {
  slug: string;
  name: string;
  shortDescription: string;
  icon: string;
  overview: string;
  services: string[];
  approach: string[];
  faqs: { question: string; answer: string }[];
  relatedSlugs: string[];
};

export type Lawyer = {
  slug: string;
  name: string;
  position: string;
  initials: string;
  bio: string[];
  education: string[];
  languages: string[];
  practiceAreaSlugs: string[];
  experienceYears: number;
  email: string;
  linkedin: string;
};

export type Testimonial = {
  id: string;
  quote: string;
  clientName: string;
  clientTitle: string;
  practiceAreaSlug: string;
  rating: number;
};

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  date: string;
  readMinutes: number;
  author: string;
  content: string[];
};

export type Faq = {
  question: string;
  answer: string;
  category: string;
};

export type CaseResult = {
  id: string;
  title: string;
  practiceAreaSlug: string;
  summary: string;
  outcome: string;
  value?: string;
};

export type Job = {
  slug: string;
  title: string;
  department: string;
  location: string;
  type: string;
  description: string;
  requirements: string[];
};
