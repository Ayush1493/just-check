import { z } from "zod";
import { serviceOptions } from "../content/services";
import { industryOptions } from "../content/industries";

export const businessAgeOptions = ["Less than 1 year", "1–3 years", "3–5 years", "5–10 years", "10+ years"];
export const primaryGoalOptions = ["Generate more leads", "Increase sales", "Build brand awareness", "Launch a new product/project", "Improve online presence"];
export const runningAdsOptions = ["Yes", "No", "Not sure"];
export const budgetOptions = ["Below ₹10,000", "₹10,000–₹15,000", "₹15,000–₹25,000", "₹25,000–₹50,000", "₹50,000+", "Not decided yet"];
export const outcomeOptions = [
  "More qualified leads",
  "More sales/revenue",
  "Brand awareness",
  "Social media growth",
  "Website development",
  "More customer inquiries",
  "AI search / ChatGPT visibility",
];
export const timelineOptions = ["Immediately", "Within 7 days", "Within 15 days", "Within 30 days", "Just exploring"];

const oneOf = (opts: string[], msg: string) =>
  z.string().refine((v) => opts.includes(v), { message: msg });

const phone = z
  .string()
  .trim()
  .min(1, "Please enter your mobile number")
  .refine((v) => {
    const d = v.replace(/\D/g, "");
    return d.length >= 10 && d.length <= 13;
  }, "Please enter a valid mobile number");

const name = z.string().trim().min(2, "Please enter your full name").max(80);
const optionalText = (max = 120) => z.string().trim().max(max).optional().or(z.literal(""));

/** Hidden tracking/spam fields sent with every form. */
export const metaSchema = z.object({
  source_page: z.string().max(300).optional(),
  referrer: z.string().max(500).optional(),
  utm: z.record(z.string(), z.string().max(200)).optional(),
  hp: z.string().optional(), // honeypot: must stay empty
  started_at: z.number().optional(),
});

export const quickLeadSchema = z.object({
  name,
  phone,
  business_name: optionalText(),
  service: oneOf(serviceOptions, "Please select a service"),
  industry: oneOf(industryOptions, "Please select your industry"),
});

export const detailedStepSchemas = [
  // 1. Contact details
  z.object({
    name,
    phone,
    email: z.string().trim().email("Please enter a valid email address"),
    business_name: z.string().trim().min(2, "Please enter your business name").max(120),
    website: optionalText(200),
    city: z.string().trim().min(2, "Please enter your city").max(80),
  }),
  // 2. Business profile
  z.object({
    industry: oneOf(industryOptions, "Please select your industry"),
    business_age: oneOf(businessAgeOptions, "Please select an option"),
    primary_goal: oneOf(primaryGoalOptions, "Please select your primary goal"),
    running_ads: oneOf(runningAdsOptions, "Please select an option"),
  }),
  // 3. Services
  z.object({
    services: z.array(z.string()).min(1, "Please select at least one service"),
  }),
  // 4. Budget
  z.object({
    budget: oneOf(budgetOptions, "Please select a budget range"),
  }),
  // 5. Desired outcome
  z.object({
    outcomes: z.array(z.string()).min(1, "Please select at least one outcome"),
  }),
  // 6. Additional details
  z.object({
    details: z.string().trim().max(2000).optional().or(z.literal("")),
    timeline: oneOf(timelineOptions, "Please select a timeline"),
  }),
] as const;

export const detailedLeadSchema = z
  .object({
    ...detailedStepSchemas[0].shape,
    ...detailedStepSchemas[1].shape,
    ...detailedStepSchemas[3].shape,
    ...detailedStepSchemas[5].shape,
  })
  .extend({
    services: z.array(z.string().refine((v) => serviceOptions.includes(v))).min(1, "Please select at least one service"),
    outcomes: z.array(z.string().refine((v) => outcomeOptions.includes(v))).min(1, "Please select at least one outcome"),
  });

export type QuickLead = z.infer<typeof quickLeadSchema>;
export type DetailedLead = z.infer<typeof detailedLeadSchema>;
export type LeadMeta = z.infer<typeof metaSchema>;

export type LeadActionResult =
  | { ok: true }
  | { ok: false; error: string; fieldErrors?: Record<string, string> };

/** Flatten zod issues into { field: firstMessage }. */
export function fieldErrorsOf(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = String(issue.path[0] ?? "form");
    if (!out[key]) out[key] = issue.message;
  }
  return out;
}
