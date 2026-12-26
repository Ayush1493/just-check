export type Faq = { question: string; answer: string };

export type PricingPlan = {
  name: string;
  price: string;
  period: string;
  description: string;
  features: string[];
  highlight?: boolean;
  badge?: string;
  bonus?: string;
};

export type PricingBlock = {
  title: string;
  subtitle: string;
  plans: PricingPlan[];
  notes: string[];
  /** Heading for the notes box. Defaults to "Ad spend is not included". */
  notesTitle?: string;
};

export type Service = {
  slug: string;
  name: string;
  shortName: string;
  icon: "social" | "meta" | "chatgpt" | "web";
  tagline: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  hero: { title: string; intro: string };
  problems: { title: string; text: string }[];
  deliverables: { title: string; text: string }[];
  process: { title: string; text: string }[];
  outcomes: string[];
  disclaimer?: string;
  pricing?: PricingBlock;
  faqs: Faq[];
};

export const services: Service[] = [
  {
    slug: "social-media-marketing",
    name: "Social Media Marketing",
    shortName: "Social Media",
    icon: "social",
    tagline: "Build a brand people trust before they ever call you.",
    summary:
      "Strategy, content planning, posts, reels and page management across Instagram, Facebook, YouTube and LinkedIn, built to grow trust and inquiries.",
    seoTitle: "Social Media Marketing Agency | Posts, Reels & Page Management",
    seoDescription:
      "Advolv Media plans, creates and manages social media content for businesses: strategy, posts, reels, stories, page management and monthly reporting.",
    hero: {
      title: "Social Media Marketing That Builds Trust and Brings Inquiries",
      intro:
        "Consistent, well-designed social profiles are often the first thing a prospect checks. We plan, create and manage content that positions your business as the obvious choice, so your ads and sales conversations convert better.",
    },
    problems: [
      { title: "Inconsistent presence", text: "Inactive or poorly designed profiles erode audience trust before a prospect even reaches out." },
      { title: "Posting without a plan", text: "Random content that isn't tied to business goals rarely turns followers into customers." },
      { title: "No time to create", text: "Balancing scripting, shooting, editing and design with running a business isn't sustainable." },
      { title: "No clear reporting", text: "Without tracking, it's impossible to know what content is actually working." },
    ],
    deliverables: [
      { title: "Social media strategy", text: "Audience research, competitor positioning, content pillars and hooks tailored to your market." },
      { title: "Profile setup & optimization", text: "Bio layout, link-in-bio, highlight covers and complete profile infrastructure." },
      { title: "Content planning", text: "A monthly content calendar shared for your review before anything is published." },
      { title: "Creative posts", text: "High-quality, on-brand graphics and carousels designed to stop the scroll." },
      { title: "Engaging reels", text: "AI-driven, anchor-based and founder personal-branding reel formats." },
      { title: "Stories & festival wishes", text: "Interactive daily stories and festival creatives to stay top-of-mind." },
      { title: "Page management", text: "Scheduling and publishing across Instagram, Facebook, YouTube and LinkedIn." },
      { title: "Monthly reporting", text: "Clear reports on reach, engagement and growth, with recommendations for next month." },
    ],
    process: [
      { title: "Onboarding & audit", text: "Discovery call, asset collection and a review of your current profiles." },
      { title: "Strategy & research", text: "Competitor angles, content pillars and the audience hooks that matter." },
      { title: "Content production", text: "Scripting, design and editing, with your review before scheduled publishing." },
      { title: "Publish & improve", text: "We publish consistently, track performance and refine every month." },
    ],
    outcomes: ["Stronger brand credibility", "Consistent multi-platform presence", "Better-performing ad creatives", "More inbound inquiries"],
    pricing: {
      title: "Social Media Packages",
      subtitle: "Monthly growth plans for consistent, multi-platform brand building.",
      plans: [
        {
          name: "Starter",
          price: "₹25,000",
          period: "/ month",
          description: "For businesses building a consistent presence.",
          features: ["9 creative posts", "4 short-form reels", "4 stories (incl. festivals)", "Profile optimization", "Monthly content calendar", "Monthly report"],
        },
        {
          name: "Growth",
          price: "₹30,000",
          period: "/ month",
          description: "Our most popular plan for steady growth.",
          features: ["12 creative posts", "6 short-form reels", "8 stories (incl. festivals)", "Profile optimization", "Monthly content calendar", "Monthly report"],
          highlight: true,
          badge: "Recommended",
        },
        {
          name: "Pro / Enterprise",
          price: "₹35,000",
          period: "/ month",
          description: "For brands that want maximum visibility.",
          features: ["16 creative posts", "8 short-form reels", "10+ stories (incl. festivals)", "Profile optimization", "Monthly content calendar", "Monthly report"],
        },
      ],
      notes: [
        "All package pricing excludes ad spend. Ad budget is billed directly by Meta/Google to the client.",
        "Additional reels, custom graphics or event coverage beyond package limits are charged separately per request.",
      ],
    },
    faqs: [
      { question: "Which platforms do you manage?", answer: "We manage Instagram, Facebook, YouTube and LinkedIn. The right mix depends on where your customers spend time, which we decide together during strategy." },
      { question: "Will I approve content before it goes live?", answer: "Yes. We share a content calendar and creatives for your review before scheduled publishing." },
      { question: "Do you shoot videos on location?", answer: "Our packages include AI-driven and anchor-based reels. On-location shoots and event coverage can be added separately on request." },
      { question: "Is ad spend included in the package?", answer: "No. Package pricing covers strategy, content and management. Any ad budget is paid directly to Meta/Google by you." },
    ],
  },
  {
    slug: "meta-advertising",
    name: "Meta Advertising",
    shortName: "Meta Ads",
    icon: "meta",
    tagline: "Facebook & Instagram campaigns built for qualified leads.",
    summary:
      "Lead generation and sales campaigns on Facebook and Instagram, with audience strategy, creative testing, retargeting, tracking and transparent reporting.",
    seoTitle: "Meta Ads Agency | Facebook & Instagram Lead Generation",
    seoDescription:
      "Performance-focused Meta advertising: lead generation campaigns, audience strategy, creative testing, retargeting, pixel tracking and reporting by Advolv Media.",
    hero: {
      title: "Meta Advertising That Turns Ad Spend Into Qualified Leads",
      intro:
        "We plan, launch and continuously optimize Facebook and Instagram campaigns with one goal: verified, conversion-ready leads for your sales team, at a cost that makes sense for your business.",
    },
    problems: [
      { title: "Wasted ad spend", text: "Running ads without high-converting creatives leads to high cost-per-lead and low-quality leads." },
      { title: "Poor lead quality", text: "Lots of form fills but few genuine buyers, because targeting and qualification aren't set up properly." },
      { title: "No tracking", text: "Without pixel and conversion tracking, you can't tell which campaigns actually drive business." },
      { title: "Set-and-forget campaigns", text: "Campaigns that aren't tested and optimized weekly slowly get more expensive." },
    ],
    deliverables: [
      { title: "Lead & sales campaigns", text: "Campaign structures built around your objective: leads, messages, calls or sales." },
      { title: "Audience strategy", text: "Custom audiences, interest targeting and lookalike audiences based on your best customers." },
      { title: "Campaign setup & tracking", text: "Meta Pixel, conversion events, lead forms and funnels configured correctly." },
      { title: "Creative testing", text: "AI anchor reels and pain-point creatives, A/B tested to find winners." },
      { title: "Retargeting", text: "Bring back people who engaged but didn't convert, with tailored messaging." },
      { title: "Lead qualification", text: "Form questions and filters that separate serious buyers from casual browsers." },
      { title: "Continuous optimization", text: "Budget allocation, bid strategy and creative refreshes based on data." },
      { title: "Transparent reporting", text: "Periodic reports on spend, leads, cost per result and next steps." },
    ],
    process: [
      { title: "Understand", text: "Your offer, margins, ideal customer and what a qualified lead means for you." },
      { title: "Plan", text: "Campaign structure, audiences, creatives and tracking plan." },
      { title: "Launch", text: "Creatives produced, pixel and lead forms set up, campaigns go live." },
      { title: "Optimize & scale", text: "Weekly testing and optimization, then scaling what works." },
    ],
    outcomes: ["Lower cost per qualified lead", "Predictable lead flow", "Clear view of what's working", "Campaigns that scale with your business"],
    pricing: {
      title: "Meta Marketing Packages",
      subtitle: "Performance-focused packages to generate leads, improve targeting and scale.",
      plans: [
        {
          name: "Basic",
          price: "₹10,000",
          period: "/ month",
          description: "Ideal for businesses starting Meta lead generation.",
          features: ["1 AI anchor reel", "Creative images based on customer pain points", "Proper Meta Ads optimization", "Lead qualification"],
          bonus: "3-month benefit: 1 professional anchor/model video included.",
        },
        {
          name: "Intermediate",
          price: "₹15,000",
          period: "/ month",
          description: "For better targeting & remarketing.",
          features: ["2 AI anchor reels", "Creative images based on customer pain points", "Proper Meta Ads optimization", "Lead qualification", "Retargeting campaigns", "Lookalike audience targeting"],
          highlight: true,
          badge: "Popular",
          bonus: "3-month benefit: 2 professional anchor/model videos included.",
        },
        {
          name: "High",
          price: "₹20,000",
          period: "/ month",
          description: "For businesses ready to scale lead generation.",
          features: ["2 AI anchor reels", "Creative images based on customer pain points", "Advanced Meta Ads optimization", "Lead qualification", "Retargeting campaigns", "Lookalike audience targeting", "Campaign scaling", "A/B testing for ads & creatives"],
          bonus: "3-month benefit: 3 professional anchor/model videos included.",
        },
      ],
      notes: [
        "Ad spend is NOT included. Meta (Facebook & Instagram) ad spend is paid directly and separately by the client.",
        "Package pricing covers marketing management, content creation and campaign management services only.",
      ],
    },
    faqs: [
      { question: "How much should I spend on ads?", answer: "It depends on your industry, location and goals. We recommend a starting budget during the strategy call and adjust based on results." },
      { question: "Is ad spend included in your fees?", answer: "No. Our fee covers management, creatives and optimization. Ad spend is billed directly to you by Meta." },
      { question: "How soon will I see leads?", answer: "Campaigns usually start generating leads within the first days after launch. The first few weeks are used to test and optimize for quality and cost." },
      { question: "Do you guarantee a number of leads?", answer: "No honest agency can guarantee lead volume, as results depend on market, offer and budget. We do commit to transparent reporting and continuous optimization." },
      { question: "Will I own the ad account and data?", answer: "Yes. Campaigns run in your Meta Business account and you retain ownership of your ad account, pixel and lead data." },
    ],
  },
  {
    slug: "chatgpt-business-listing-ads",
    name: "ChatGPT Business Listing & Ads",
    shortName: "ChatGPT Listing & Ads",
    icon: "chatgpt",
    tagline: "Help your business get discovered in AI search.",
    summary:
      "AI visibility support: accurate business information, discoverability guidance and ChatGPT advertising management where available.",
    seoTitle: "ChatGPT Business Listing & Ads | AI Search Visibility",
    seoDescription:
      "Improve how your business appears in AI assistants like ChatGPT. Business information, AI discoverability support and ChatGPT ads management where available.",
    hero: {
      title: "Make Your Business Easier to Find in AI Search",
      intro:
        "More customers now ask AI assistants like ChatGPT for recommendations. We help make sure accurate, consistent information about your business is available, improve your discoverability, and manage ChatGPT advertising where it's available.",
    },
    problems: [
      { title: "Invisible in AI answers", text: "AI assistants rely on public information. If yours is thin or inconsistent, you're easy to overlook." },
      { title: "Inaccurate business details", text: "Outdated services, locations or contact details across the web confuse both people and AI." },
      { title: "A new, unfamiliar channel", text: "Most businesses don't know where to start with AI visibility or AI advertising." },
    ],
    deliverables: [
      { title: "Business profile information", text: "Accurate, consistent business details across your website and key public profiles." },
      { title: "Discoverability support", text: "Website content, structured data and FAQs that make your services clear to AI systems." },
      { title: "ChatGPT ads management", text: "Campaign setup and management on ChatGPT advertising where available for your business." },
      { title: "Guidance & reporting", text: "Clear guidance on what's in place, what changed and what to do next." },
    ],
    process: [
      { title: "Audit", text: "Review how your business information appears today across the web." },
      { title: "Fix & structure", text: "Correct inconsistencies and structure your content for AI understanding." },
      { title: "Advertise (optional)", text: "Set up ChatGPT ads where available and relevant to your goals." },
      { title: "Monitor", text: "Track changes and keep your information current." },
    ],
    outcomes: ["Consistent business information", "Clearer service descriptions", "Readiness for AI-driven search", "A new advertising channel where available"],
    pricing: {
      title: "ChatGPT Business & ChatGPT Ads Packages",
      subtitle: "AI visibility, business discovery and advertising support for growing brands.",
      plans: [
        {
          name: "Basic",
          price: "₹10,000",
          period: "/ month",
          description: "Best suited to small and local businesses beginning their AI visibility journey.",
          features: [
            "ChatGPT business profile setup guidance",
            "Business information optimization",
            "Business description & service optimization",
            "Location & contact information setup",
            "Business category & keyword optimization",
            "Basic AI search visibility strategy",
            "Monthly performance review",
          ],
        },
        {
          name: "Intermediate",
          price: "₹15,000",
          period: "/ month",
          description: "A balanced option for building a stronger AI and local discovery foundation.",
          features: [
            "Everything in Basic",
            "Advanced business information optimization",
            "Local SEO & keyword strategy",
            "Competitor visibility analysis",
            "Brand authority optimization",
            "ChatGPT discovery optimization",
            "AI search content strategy",
            "ChatGPT Ads campaign planning",
            "Monthly visibility & performance report",
          ],
          highlight: true,
          badge: "Balanced",
        },
        {
          name: "Advance",
          price: "₹20,000",
          period: "/ month",
          description: "For businesses seeking a more comprehensive strategy and ongoing support.",
          features: [
            "Everything in Intermediate",
            "Complete ChatGPT business optimization",
            "Advanced AI search visibility strategy",
            "Competitor & market research",
            "Advanced local & industry keyword strategy",
            "Brand positioning & authority strategy",
            "ChatGPT Ads campaign management (where available)",
            "Audience & campaign strategy",
            "Ad creative & copy strategy",
            "Campaign monitoring & optimization",
            "Monthly detailed performance report",
            "Priority support",
          ],
        },
      ],
      notes: [
        "All prices are monthly service fees charged by Advolv Media. Ad spend is excluded and payable separately to the advertising platform, where applicable.",
        "Third-party tools, subscriptions, production costs and additional services are not included unless agreed in writing.",
        "ChatGPT business discovery, visibility and advertising features may vary by region, product availability and account eligibility.",
        "Advolv Media does not guarantee rankings, placement, leads, sales or specific campaign outcomes.",
      ],
    },
    disclaimer:
      "Important: No one can guarantee how or whether ChatGPT or any AI assistant will recommend a business. This service covers business information, discoverability support and advertising management where available. It is not a guaranteed placement or ranking.",
    faqs: [
      { question: "Can you guarantee my business will be recommended by ChatGPT?", answer: "No. AI assistants decide their own answers, and no one can guarantee placement. We improve the accuracy and clarity of your information and manage ads where available." },
      { question: "What is included in a ChatGPT business listing?", answer: "We focus on making accurate, consistent business information available: services, location, contact details and FAQs, on your website and key public profiles." },
      { question: "Are ChatGPT ads available for every business?", answer: "Availability depends on the platform's current advertising program and eligibility rules. We'll tell you clearly what's possible for your business." },
      { question: "How much do the ChatGPT packages cost?", answer: "Basic is ₹10,000/month, Intermediate ₹15,000/month and Advance ₹20,000/month. These are service fees only; any advertising budget paid to the platform is separate." },
    ],
  },
  {
    slug: "website-development",
    name: "Website Development",
    shortName: "Websites",
    icon: "web",
    tagline: "Fast, mobile-first websites built to convert visitors.",
    summary:
      "Business websites and landing pages with responsive design, lead forms, integrations and analytics, built to turn visitors into inquiries.",
    seoTitle: "Website Development | Business Websites & Landing Pages",
    seoDescription:
      "Responsive business websites and high-converting landing pages with lead forms, WhatsApp integration, analytics and tracking, by Advolv Media.",
    hero: {
      title: "Websites and Landing Pages Built to Generate Leads",
      intro:
        "Your website should do more than look good. We build fast, mobile-first websites and landing pages with clear messaging, lead forms and tracking, so every visitor has an easy path to becoming a customer.",
    },
    problems: [
      { title: "Outdated or slow website", text: "A slow, dated site loses visitors (and ad budget) within seconds." },
      { title: "No clear call to action", text: "Visitors don't know what to do next, so they leave without contacting you." },
      { title: "Not mobile-friendly", text: "Most of your traffic is on mobile, and a poor mobile experience costs inquiries." },
      { title: "No tracking", text: "Without analytics and conversion tracking, you can't improve what you can't measure." },
    ],
    deliverables: [
      { title: "Business websites", text: "Multi-page websites that clearly explain your services and build trust." },
      { title: "Landing pages", text: "Focused campaign pages designed for ad traffic and conversions." },
      { title: "Responsive design", text: "Tested on mobile, tablet and desktop for a smooth experience everywhere." },
      { title: "Lead forms & WhatsApp", text: "Inquiry forms, click-to-call and WhatsApp buttons that send leads straight to you." },
      { title: "Integrations", text: "CRM, email notifications and third-party tools connected where needed." },
      { title: "Analytics & tracking", text: "Google Analytics 4, Tag Manager and Meta Pixel with conversion events." },
      { title: "SEO foundations", text: "Page titles, meta descriptions, clean URLs, sitemap and structured data." },
      { title: "Maintenance (optional)", text: "Ongoing updates, backups and improvements as a separate scope if needed." },
    ],
    process: [
      { title: "Discover", text: "Goals, audience, pages and content you need." },
      { title: "Structure & design", text: "Page structure, wireframes and visual design for your review." },
      { title: "Build", text: "Development, forms, integrations and tracking setup." },
      { title: "Test & launch", text: "Cross-device testing, speed checks and go-live with handover." },
    ],
    outcomes: ["A professional online presence", "More inquiries from the same traffic", "Better results from paid ads", "Measurable performance"],
    pricing: {
      title: "Website Development Packages",
      subtitle: "One-time pricing for a fast, mobile-first website built to bring in inquiries.",
      notesTitle: "Good to know",
      plans: [
        {
          name: "Starter",
          price: "₹9,999",
          period: "one-time",
          description: "For small businesses that need a clean, professional online presence.",
          features: [
            "Up to 5 pages (e.g. Home, About, Services, Gallery, Contact)",
            "Mobile-responsive design",
            "Inquiry form with email notifications",
            "Click-to-call & WhatsApp chat button",
            "Google Maps & social media links",
            "Basic on-page SEO (titles, meta tags, sitemap)",
            "SSL (https) setup",
          ],
          bonus: "1 month of free post-launch support.",
        },
        {
          name: "Business",
          price: "₹19,999",
          period: "one-time",
          description: "For growing businesses that want a site that generates and tracks leads.",
          features: [
            "Up to 12 pages",
            "Custom design matched to your brand",
            "Lead forms connected to email, Google Sheets or WhatsApp",
            "Blog / updates section you can edit yourself",
            "1 conversion-focused landing page for ads",
            "Google Analytics 4 & Meta Pixel setup",
            "On-page SEO for every page + Google Business Profile linking",
            "Speed optimization",
          ],
          highlight: true,
          badge: "Recommended",
          bonus: "3 months of free post-launch support.",
        },
        {
          name: "Premium",
          price: "₹34,999",
          period: "one-time",
          description: "For brands that need a fully custom site, advanced features and integrations.",
          features: [
            "Up to 25 pages",
            "Fully custom UI/UX with animations",
            "Admin panel to manage content & leads",
            "Integrations: payment gateway, booking or CRM",
            "Up to 3 campaign landing pages",
            "Conversion tracking with GA4, Tag Manager & Meta Pixel events",
            "Advanced SEO with structured data (schema)",
            "Priority support",
          ],
          bonus: "3 months of free post-launch support & maintenance.",
        },
      ],
      notes: [
        "Prices are one-time development fees.",
        "Domain, hosting, paid plugins/themes and third-party subscriptions or fees (e.g. payment gateway charges) are billed separately.",
        "Website content and images are provided by the client; additional pages and features beyond the package can be quoted separately.",
        "After the free support period, ongoing maintenance is available as an optional monthly plan.",
      ],
    },
    faqs: [
      { question: "How long does a website take?", answer: "A landing page typically takes 1–2 weeks and a business website 3–6 weeks, depending on pages, content readiness and feedback rounds." },
      { question: "Will I be able to update the website?", answer: "Yes. We can build with an editable content system and show your team how to make updates." },
      { question: "Do you provide hosting and domain?", answer: "We can guide you on hosting and domain setup or work with your existing provider. Costs for third-party services are billed separately." },
      { question: "Is maintenance included?", answer: "Every package includes a free post-launch support period (1 month on Starter, 3 months on Business and Premium). After that, maintenance can be added as an optional monthly plan." },
      { question: "How much does a website cost?", answer: "Starter is ₹9,999 for up to 5 pages, Business is ₹19,999 for up to 12 pages and Premium is ₹34,999 for up to 25 pages with custom features. All are one-time fees; domain and hosting are separate." },
    ],
  },
];

export { serviceOptions } from "../leads/options";
import { serviceOptions as _serviceOptions } from "../leads/options";
if (services.some((s) => !_serviceOptions.includes(s.name))) {
  throw new Error("serviceOptions in src/lib/leads/options.ts is out of date with the services list.");
}

export function getService(slug: string) {
  return services.find((s) => s.slug === slug);
}
