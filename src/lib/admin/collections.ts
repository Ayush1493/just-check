/**
 * Content collections managed in /admin. Plain data (no functions) so it can
 * be shared by Server Components, Server Actions and Client Components.
 */
import { services } from "../content/services";
import { industries } from "../content/industries";
import { industryOptions } from "../content/industries";
import { serviceOptions } from "../content/services";

export type FieldType =
  | "text"
  | "slug"
  | "textarea"
  | "markdown"
  | "image"
  | "images"
  | "tags"
  | "boolean"
  | "number"
  | "metrics"
  | "select"
  | "url";

export type FieldDef = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  options?: string[];
  help?: string;
  placeholder?: string;
  full?: boolean; // span both columns
};

export type CollectionKey = "posts" | "case-studies" | "testimonials" | "logos" | "faqs";

export type Collection = {
  key: CollectionKey;
  table: string;
  tag: string;
  label: string;
  singular: string;
  description: string;
  titleField: string;
  subtitleField?: string;
  imageField?: string;
  slugFrom?: string;
  order: { column: string; ascending: boolean }[];
  previewPath?: string; // e.g. /blog/:slug
  fields: FieldDef[];
};

export const faqPageOptions = [
  "home",
  ...services.map((s) => `service:${s.slug}`),
  ...industries.map((i) => `industry:${i.slug}`),
];

export const collections: Record<CollectionKey, Collection> = {
  posts: {
    key: "posts",
    table: "posts",
    tag: "posts",
    label: "Blog Posts",
    singular: "Post",
    description: "Articles shown on /blog. Write in Markdown.",
    titleField: "title",
    subtitleField: "excerpt",
    imageField: "cover_url",
    slugFrom: "title",
    order: [{ column: "created_at", ascending: false }],
    previewPath: "/blog/:slug",
    fields: [
      { name: "title", label: "Title", type: "text", required: true, full: true },
      { name: "slug", label: "URL slug", type: "slug", help: "Leave empty to generate from the title." },
      { name: "author", label: "Author", type: "text", placeholder: "Advolv Media" },
      { name: "excerpt", label: "Excerpt", type: "textarea", help: "Short summary shown on the blog list.", full: true },
      { name: "cover_url", label: "Cover image", type: "image", full: true },
      { name: "content", label: "Content", type: "markdown", required: true, full: true },
      { name: "tags", label: "Tags", type: "tags", help: "Comma separated, e.g. Meta Ads, Lead Generation" },
      { name: "seo_title", label: "SEO title", type: "text", help: "Optional. Defaults to the title." },
      { name: "seo_description", label: "SEO description", type: "textarea", full: true },
      { name: "published", label: "Published", type: "boolean" },
    ],
  },
  "case-studies": {
    key: "case-studies",
    table: "case_studies",
    tag: "case-studies",
    label: "Case Studies",
    singular: "Case Study",
    description: "Portfolio projects. Only publish verified results with client permission.",
    titleField: "title",
    subtitleField: "client",
    imageField: "cover_url",
    slugFrom: "title",
    order: [
      { column: "sort_order", ascending: true },
      { column: "created_at", ascending: false },
    ],
    previewPath: "/work/:slug",
    fields: [
      { name: "title", label: "Title", type: "text", required: true, full: true },
      { name: "slug", label: "URL slug", type: "slug", help: "Leave empty to generate from the title." },
      { name: "client", label: "Client name", type: "text", help: "Only with permission." },
      { name: "industry", label: "Industry", type: "select", options: industryOptions },
      { name: "period", label: "Measurement period", type: "text", placeholder: "e.g. Jan – Mar 2026" },
      { name: "summary", label: "Summary", type: "textarea", full: true },
      { name: "cover_url", label: "Cover image", type: "image", full: true },
      { name: "services", label: "Services provided", type: "tags", help: `Comma separated, e.g. ${serviceOptions.slice(0, 2).join(", ")}`, full: true },
      { name: "objective", label: "Objective", type: "markdown", full: true },
      { name: "strategy", label: "Strategy", type: "markdown", full: true },
      { name: "results", label: "Results", type: "markdown", full: true },
      { name: "metrics", label: "Key metrics", type: "metrics", help: "Verified numbers only, e.g. 'Leads generated' → '1,250'.", full: true },
      { name: "gallery", label: "Gallery images", type: "images", full: true },
      { name: "sort_order", label: "Sort order", type: "number" },
      { name: "featured", label: "Featured on homepage", type: "boolean" },
      { name: "published", label: "Published", type: "boolean" },
    ],
  },
  testimonials: {
    key: "testimonials",
    table: "testimonials",
    tag: "testimonials",
    label: "Testimonials",
    singular: "Testimonial",
    description: "Genuine client feedback only, with permission to publish.",
    titleField: "name",
    subtitleField: "company",
    imageField: "avatar_url",
    order: [{ column: "sort_order", ascending: true }],
    fields: [
      { name: "name", label: "Client name", type: "text", required: true },
      { name: "role", label: "Role / title", type: "text" },
      { name: "company", label: "Company", type: "text" },
      { name: "video_url", label: "Video testimonial URL", type: "url", placeholder: "https://youtube.com/…" },
      { name: "quote", label: "Testimonial", type: "textarea", required: true, full: true },
      { name: "avatar_url", label: "Photo", type: "image", full: true },
      { name: "sort_order", label: "Sort order", type: "number" },
      { name: "published", label: "Published", type: "boolean" },
    ],
  },
  logos: {
    key: "logos",
    table: "client_logos",
    tag: "client-logos",
    label: "Client Logos",
    singular: "Logo",
    description: "Logos shown in “Trusted by”. Only add logos approved for public display.",
    titleField: "name",
    subtitleField: "website",
    imageField: "logo_url",
    order: [{ column: "sort_order", ascending: true }],
    fields: [
      { name: "name", label: "Client name", type: "text", required: true },
      { name: "website", label: "Website", type: "url" },
      { name: "logo_url", label: "Logo", type: "image", required: true, full: true },
      { name: "sort_order", label: "Sort order", type: "number" },
      { name: "published", label: "Published", type: "boolean" },
    ],
  },
  faqs: {
    key: "faqs",
    table: "faqs",
    tag: "faqs",
    label: "FAQs",
    singular: "FAQ",
    description: "Adding published FAQs for a page replaces that page's built-in FAQs.",
    titleField: "question",
    subtitleField: "page",
    order: [
      { column: "page", ascending: true },
      { column: "sort_order", ascending: true },
    ],
    fields: [
      { name: "page", label: "Page", type: "select", options: faqPageOptions, required: true },
      { name: "sort_order", label: "Sort order", type: "number" },
      { name: "question", label: "Question", type: "text", required: true, full: true },
      { name: "answer", label: "Answer", type: "textarea", required: true, full: true },
      { name: "published", label: "Published", type: "boolean" },
    ],
  },
};
