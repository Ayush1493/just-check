// Dropdown and choice lists for the enquiry forms. Kept free of other imports so the
// forms stay small in the browser (no service/industry page content, no validation library).

/** Must match the service names in src/lib/content/services.ts (checked at build time there). */
export const serviceOptions = [
  "Social Media Marketing",
  "Meta Advertising",
  "ChatGPT Business Listing & Ads",
  "Website Development",
  "Complete Digital Marketing",
];
export const industryOptions = ["Real Estate", "Education", "Solar", "Manufacturing", "Cafe & Restaurant", "Other"];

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
