export type Post = {
  id: string;
  slug: string;
  title: string;
  excerpt: string | null;
  content: string;
  cover_url: string | null;
  tags: string[] | null;
  author: string | null;
  seo_title: string | null;
  seo_description: string | null;
  published: boolean;
  published_at: string | null;
  created_at: string;
  updated_at: string;
};

export type Metric = { label: string; value: string };

export type CaseStudy = {
  id: string;
  slug: string;
  title: string;
  client: string | null;
  industry: string | null;
  summary: string | null;
  objective: string | null;
  services: string[] | null;
  strategy: string | null;
  results: string | null;
  metrics: Metric[] | null;
  period: string | null;
  cover_url: string | null;
  gallery: string[] | null;
  published: boolean;
  featured: boolean;
  sort_order: number;
  created_at: string;
};

export type Testimonial = {
  id: string;
  name: string;
  role: string | null;
  company: string | null;
  quote: string;
  avatar_url: string | null;
  video_url: string | null;
  published: boolean;
  sort_order: number;
};

export type ClientLogo = {
  id: string;
  name: string;
  logo_url: string;
  website: string | null;
  published: boolean;
  sort_order: number;
};

export type FaqRow = {
  id: string;
  page: string;
  question: string;
  answer: string;
  published: boolean;
  sort_order: number;
};

export type LeadStatus = "new" | "contacted" | "qualified" | "won" | "lost" | "spam";

export type Lead = {
  id: string;
  created_at: string;
  form_type: "quick" | "detailed";
  status: LeadStatus;
  name: string;
  phone: string;
  email: string | null;
  business_name: string | null;
  website: string | null;
  city: string | null;
  industry: string | null;
  business_age: string | null;
  primary_goal: string | null;
  running_ads: string | null;
  services: string[] | null;
  budget: string | null;
  outcomes: string[] | null;
  details: string | null;
  timeline: string | null;
  source_page: string | null;
  referrer: string | null;
  utm: Record<string, string> | null;
  notes: string | null;
};
