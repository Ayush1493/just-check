import type { Faq } from "./services";

export type Industry = {
  slug: string;
  name: string;
  short: string;
  icon: "realestate" | "education" | "solar" | "manufacturing" | "cafe" | "other";
  summary: string;
  seoTitle: string;
  seoDescription: string;
  hero: { title: string; intro: string };
  challenges: { title: string; text: string }[];
  services: string[]; // service slugs
  approach: { title: string; text: string }[];
  faqs: Faq[];
};

export const industries: Industry[] = [
  {
    slug: "real-estate",
    name: "Real Estate",
    short: "Qualified property inquiries & site-visit leads.",
    icon: "realestate",
    summary: "Project marketing, broker and developer campaigns, and site-visit lead generation.",
    seoTitle: "Real Estate Marketing | Property Leads & Site Visits",
    seoDescription: "Real estate digital marketing for developers and brokers: qualified property inquiries, project launches and site-visit lead generation with Meta ads.",
    hero: {
      title: "Real Estate Marketing That Fills Your Site-Visit Calendar",
      intro: "From new project launches to resale inventory, we run campaigns that attract genuine buyers, not just curious clicks, and hand your sales team leads worth calling.",
    },
    challenges: [
      { title: "Low-quality leads", text: "Many inquiries, few genuine buyers with budget and intent." },
      { title: "Long decision cycles", text: "Buyers research for weeks; you need to stay visible throughout." },
      { title: "Competitive local markets", text: "Multiple projects target the same buyers in the same locations." },
    ],
    services: ["meta-advertising", "social-media-marketing", "website-development"],
    approach: [
      { title: "Project-specific campaigns", text: "Location, configuration and budget-based targeting for each project." },
      { title: "Qualifying lead forms", text: "Questions on budget, timeline and configuration to filter serious buyers." },
      { title: "Walkthrough reels & creatives", text: "Anchor-led reels and visuals that showcase amenities and location." },
      { title: "Retargeting to site visits", text: "Nurture engaged prospects until they book a visit." },
    ],
    faqs: [
      { question: "Do you work with brokers as well as developers?", answer: "Yes. We run campaigns for developers, channel partners and brokers, adapting the strategy to each." },
      { question: "Can you run campaigns for a specific project launch?", answer: "Yes. Launch campaigns with dedicated creatives and landing pages are one of our most common real estate engagements." },
    ],
  },
  {
    slug: "education",
    name: "Education",
    short: "Student inquiries & admission campaigns.",
    icon: "education",
    summary: "Admission campaigns, student inquiries and parent-focused targeting.",
    seoTitle: "Education Marketing | Admission & Student Inquiry Campaigns",
    seoDescription: "Digital marketing for schools, colleges, coaching institutes and ed-tech: admission campaigns, student inquiries and parent-focused targeting.",
    hero: {
      title: "Education Marketing That Drives Admissions",
      intro: "Whether you're a school, coaching institute or college, we reach students and parents at the right moment in the admission cycle with messaging that builds confidence in your institution.",
    },
    challenges: [
      { title: "Seasonal admission windows", text: "Most decisions happen in a short window, so you need to be ready before it opens." },
      { title: "Two audiences", text: "Students and parents care about different things and need different messaging." },
      { title: "Trust & reputation", text: "Families need proof of results, faculty and facilities before they enquire." },
    ],
    services: ["meta-advertising", "social-media-marketing", "website-development"],
    approach: [
      { title: "Admission-cycle planning", text: "Awareness before the season, lead generation during it, and follow-up after." },
      { title: "Parent-focused targeting", text: "Separate campaigns and creatives for parents and students." },
      { title: "Course-specific landing pages", text: "Clear details on courses, fees and outcomes with an easy inquiry form." },
      { title: "Social proof content", text: "Results, campus life and faculty content to build trust." },
    ],
    faqs: [
      { question: "Do you work with coaching institutes?", answer: "Yes. We work with schools, colleges, coaching institutes and training providers." },
      { question: "When should we start admission campaigns?", answer: "Ideally 4–8 weeks before your admission window opens, so awareness is built before lead generation begins." },
    ],
  },
  {
    slug: "solar",
    name: "Solar",
    short: "Solar customer inquiries & installation leads.",
    icon: "solar",
    summary: "Solar customer inquiries, installation lead generation and campaign support.",
    seoTitle: "Solar Marketing | Solar Installation Lead Generation",
    seoDescription: "Solar lead generation for installers and EPC companies: residential and commercial solar inquiries with targeted Meta campaigns and creatives.",
    hero: {
      title: "Solar Marketing That Generates Installation Leads",
      intro: "We help solar installers and EPC companies reach homeowners and businesses who are ready to cut electricity costs, with campaigns that explain savings, subsidies and trust clearly.",
    },
    challenges: [
      { title: "Education-heavy sale", text: "Buyers need to understand savings, subsidies and the process before enquiring." },
      { title: "Location-specific demand", text: "Leads are only valuable within your serviceable area." },
      { title: "Lead qualification", text: "Roof ownership, bill size and property type decide whether a lead is viable." },
    ],
    services: ["meta-advertising", "social-media-marketing", "website-development"],
    approach: [
      { title: "Savings-led creatives", text: "Clear explanations of bill savings and payback in simple language." },
      { title: "Service-area targeting", text: "Campaigns limited to the locations you actually install in." },
      { title: "Qualifying questions", text: "Electricity bill, property type and ownership captured in the lead form." },
      { title: "Trust content", text: "Installations, process explainers and customer stories (with permission)." },
    ],
    faqs: [
      { question: "Do you run campaigns for residential and commercial solar?", answer: "Yes. We separate residential and commercial campaigns because the audience and messaging are very different." },
      { question: "Can you target only my service area?", answer: "Yes. Campaigns are geo-targeted to the cities and pin codes you serve." },
    ],
  },
  {
    slug: "manufacturing",
    name: "Manufacturing",
    short: "B2B inquiries, buyers & distributor leads.",
    icon: "manufacturing",
    summary: "B2B inquiries, machinery buyers, distributor/dealer inquiries and business lead generation.",
    seoTitle: "Manufacturing Marketing | B2B Leads & Distributor Inquiries",
    seoDescription: "B2B digital marketing for manufacturers: machinery buyer inquiries, distributor and dealer leads, and LinkedIn & Meta campaigns.",
    hero: {
      title: "B2B Marketing for Manufacturers That Brings Real Buyers",
      intro: "We help manufacturers reach buyers, distributors and dealers with campaigns that showcase capability, build credibility and generate business inquiries your sales team can close.",
    },
    challenges: [
      { title: "Niche B2B audiences", text: "Your buyers are a small, specific group that generic campaigns miss." },
      { title: "Long sales cycles", text: "B2B deals take time and multiple touchpoints." },
      { title: "Showing capability online", text: "Products, machinery and processes are hard to communicate without strong content." },
    ],
    services: ["meta-advertising", "social-media-marketing", "website-development"],
    approach: [
      { title: "B2B audience targeting", text: "Business owners, procurement and industry-specific interest targeting." },
      { title: "Distributor & dealer campaigns", text: "Dedicated campaigns to grow your channel network." },
      { title: "Capability content", text: "Product, machinery and factory content for LinkedIn and Instagram." },
      { title: "Inquiry-ready website", text: "Product pages with clear specifications and quote request forms." },
    ],
    faqs: [
      { question: "Does Meta advertising work for B2B?", answer: "Yes, when targeting and creatives are B2B-specific. We often combine Meta with LinkedIn content for credibility." },
      { question: "Can you help us find distributors?", answer: "Yes. Distributor and dealer inquiry campaigns are a common manufacturing engagement for us." },
    ],
  },
  {
    slug: "cafe-restaurant",
    name: "Cafe & Restaurant",
    short: "Local awareness, footfall & reservations.",
    icon: "cafe",
    summary: "Local awareness, customer engagement, promotions and online inquiries/reservations.",
    seoTitle: "Cafe & Restaurant Marketing | Local Awareness & Footfall",
    seoDescription: "Social media and local advertising for cafes and restaurants: reels, promotions, local awareness campaigns and reservations.",
    hero: {
      title: "Cafe & Restaurant Marketing That Brings People Through the Door",
      intro: "Great food deserves to be seen. We create mouth-watering content and local campaigns that build awareness in your neighbourhood and turn followers into regulars.",
    },
    challenges: [
      { title: "Local competition", text: "New cafes and restaurants open nearby every month." },
      { title: "Constant content needs", text: "Menus, offers and events need fresh content all the time." },
      { title: "Turning followers into footfall", text: "Likes don't pay the bills; visits and orders do." },
    ],
    services: ["social-media-marketing", "meta-advertising", "website-development"],
    approach: [
      { title: "Food & ambience reels", text: "Short-form content that makes people want to visit." },
      { title: "Local radius campaigns", text: "Ads targeted to people within a few kilometres of your outlet." },
      { title: "Offers & events promotion", text: "Campaigns for launches, festivals, weekends and special menus." },
      { title: "Reservations & inquiries", text: "WhatsApp, call and booking links wherever applicable." },
    ],
    faqs: [
      { question: "Do you shoot food content at our outlet?", answer: "On-location shoots can be arranged as an add-on. Our packages also include AI-driven and design-based content." },
      { question: "Can ads target people near my restaurant only?", answer: "Yes. Local radius targeting focuses your budget on people who can actually visit." },
    ],
  },
  {
    slug: "other-industries",
    name: "Other Industries",
    short: "Strategies tailored to your business model.",
    icon: "other",
    summary: "Flexible solutions tailored to your business model and objective.",
    seoTitle: "Digital Marketing for Every Industry | Tailored Strategies",
    seoDescription: "Don't see your industry? Advolv Media tailors social media, Meta ads, AI visibility and website solutions to any business model and goal.",
    hero: {
      title: "Don't See Your Industry? We Tailor the Strategy to You",
      intro: "Every business is different. Whether you're in healthcare, retail, services, B2B or something else entirely, we build a marketing plan around your model, your customers and your goals.",
    },
    challenges: [
      { title: "Generic marketing", text: "One-size-fits-all campaigns ignore what makes your business unique." },
      { title: "Unclear starting point", text: "It's hard to know which channels and services to prioritise." },
      { title: "Limited budgets", text: "Every rupee needs to work hard, especially in the early months." },
    ],
    services: ["social-media-marketing", "meta-advertising", "chatgpt-business-listing-ads", "website-development"],
    approach: [
      { title: "Business discovery", text: "We start by understanding your customers, margins and sales process." },
      { title: "Channel selection", text: "We recommend the right mix of social, ads, website and AI visibility." },
      { title: "Test & learn", text: "Start focused, measure results and expand what works." },
      { title: "Transparent reporting", text: "Clear reporting so you always know where your money goes." },
    ],
    faqs: [
      { question: "Do you work with businesses outside these industries?", answer: "Yes. We've worked with 100+ clients across many sectors. Tell us about your business and we'll recommend an approach." },
    ],
  },
];

export const industryOptions = ["Real Estate", "Education", "Solar", "Manufacturing", "Cafe & Restaurant", "Other"];

export function getIndustry(slug: string) {
  return industries.find((i) => i.slug === slug);
}
