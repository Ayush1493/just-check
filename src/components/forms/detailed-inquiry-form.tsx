"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { ArrowLeft, ArrowRight, Check, Loader2, Lock, Send } from "lucide-react";
import { submitDetailedLead } from "@/app/actions/lead";
import {
  budgetOptions,
  businessAgeOptions,
  industryOptions,
  outcomeOptions,
  primaryGoalOptions,
  runningAdsOptions,
  serviceOptions,
  timelineOptions,
} from "@/lib/leads/options";
// Step validation runs on every "Next" click, so it loads with this form (only on the Contact page).
import { detailedStepSchemas, fieldErrorsOf } from "@/lib/leads/schema";
import { getLeadMeta } from "../analytics/track";
import { ChoiceGroup, Field, Honeypot, Select, TextInput } from "./fields";
import { cn, omit } from "@/lib/utils";

const steps = [
  { title: "Contact details", short: "Contact" },
  { title: "Business profile", short: "Business" },
  { title: "Services required", short: "Services" },
  { title: "Monthly budget", short: "Budget" },
  { title: "Desired outcome", short: "Goals" },
  { title: "Additional details", short: "Details" },
];

type Values = {
  name: string;
  phone: string;
  email: string;
  business_name: string;
  website: string;
  city: string;
  industry: string;
  business_age: string;
  primary_goal: string;
  running_ads: string;
  services: string[];
  budget: string;
  outcomes: string[];
  details: string;
  timeline: string;
};

const initial: Values = {
  name: "",
  phone: "",
  email: "",
  business_name: "",
  website: "",
  city: "",
  industry: "",
  business_age: "",
  primary_goal: "",
  running_ads: "",
  services: [],
  budget: "",
  outcomes: [],
  details: "",
  timeline: "",
};

export function DetailedInquiryForm() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Values>(initial);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [hp, setHp] = useState("");
  const [pending, startTransition] = useTransition();
  const submitted = useRef(false);
  const startedAt = useRef(0);
  const topRef = useRef<HTMLDivElement>(null);

  // Prefill from links like /contact?service=Meta%20Advertising&plan=Growth
  useEffect(() => {
    startedAt.current = Date.now();
    const sp = new URLSearchParams(window.location.search);
    const service = sp.get("service");
    const plan = sp.get("plan");
    if (service && serviceOptions.includes(service)) {
      // One-time prefill from the URL (an external source) after hydration.
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setValues((v) => ({
        ...v,
        services: [service],
        details: plan ? `Interested in the ${plan} package for ${service}.` : v.details,
      }));
    }
  }, []);

  const set = <K extends keyof Values>(k: K, v: Values[K]) => {
    setValues((prev) => ({ ...prev, [k]: v }));
    if (errors[k]) setErrors((prev) => omit(prev, k));
  };
  const input = (k: keyof Values) => (e: { target: { value: string } }) => set(k, e.target.value as never);

  const validateStep = (i: number) => {
    const parsed = detailedStepSchemas[i].safeParse(values);
    if (!parsed.success) {
      setErrors(fieldErrorsOf(parsed.error));
      return false;
    }
    setErrors({});
    return true;
  };

  const go = (i: number) => {
    setStep(i);
    setFormError("");
    requestAnimationFrame(() => topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" }));
  };

  const next = () => {
    if (validateStep(step)) go(step + 1);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (step < steps.length - 1) return next();
    if (pending || submitted.current) return;
    for (let i = 0; i < steps.length; i++) {
      if (!validateStep(i)) {
        go(i);
        return;
      }
    }
    submitted.current = true;
    startTransition(async () => {
      const res = await submitDetailedLead(values, { ...getLeadMeta(startedAt.current), hp });
      if (res.ok) {
        try {
          sessionStorage.setItem("advolv_lead", JSON.stringify({ type: "detailed", form: "Detailed inquiry form", service: values.services.join(", "), at: Date.now() }));
        } catch {
          /* ignore */
        }
        router.push("/thank-you");
      } else {
        submitted.current = false;
        setFormError(res.error);
        if (res.fieldErrors) {
          setErrors(res.fieldErrors);
          const firstStep = detailedStepSchemas.findIndex((s) => Object.keys(res.fieldErrors!).some((k) => k in s.shape));
          if (firstStep >= 0) go(firstStep);
        }
      }
    });
  };

  const progress = ((step + 1) / steps.length) * 100;

  return (
    <form onSubmit={onSubmit} noValidate className="relative" aria-label="Detailed business requirement form">
      <div ref={topRef} className="scroll-mt-28" />
      <Honeypot value={hp} onChange={setHp} />

      {/* Progress */}
      <div className="mb-8">
        <div className="flex items-center justify-between text-sm">
          <p className="font-semibold text-ink">
            Step {step + 1} of {steps.length}: <span className="text-brand-700">{steps[step].title}</span>
          </p>
          <p className="text-muted">{Math.round(progress)}%</p>
        </div>
        <div className="mt-3 h-2 overflow-hidden rounded-full bg-brand-100" role="progressbar" aria-valuenow={Math.round(progress)} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-full rounded-full bg-gradient-to-r from-brand-500 to-brand-700 transition-all duration-500" style={{ width: `${progress}%` }} />
        </div>
        <ol className="mt-4 hidden justify-between sm:flex">
          {steps.map((s, i) => (
            <li key={s.short}>
              <button
                type="button"
                onClick={() => i < step && go(i)}
                disabled={i > step}
                className={cn(
                  "flex items-center gap-1.5 text-xs font-medium",
                  i < step ? "cursor-pointer text-brand-700" : i === step ? "text-ink" : "text-muted/60",
                )}
              >
                <span
                  className={cn(
                    "flex h-5 w-5 items-center justify-center rounded-full text-[10px] font-bold",
                    i < step ? "bg-brand-600 text-white" : i === step ? "bg-brand-100 text-brand-700 ring-2 ring-brand-500" : "bg-brand-50 text-muted",
                  )}
                >
                  {i < step ? <Check className="h-3 w-3" strokeWidth={3} /> : i + 1}
                </span>
                {s.short}
              </button>
            </li>
          ))}
        </ol>
      </div>

      <div key={step} className="animate-fade-up space-y-5">
        {step === 0 && (
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Full name" htmlFor="d-name" error={errors.name} required>
              <TextInput id="d-name" autoComplete="name" value={values.name} onChange={input("name")} invalid={!!errors.name} placeholder="Your name" />
            </Field>
            <Field label="Mobile number" htmlFor="d-phone" error={errors.phone} required>
              <TextInput id="d-phone" type="tel" inputMode="tel" autoComplete="tel" value={values.phone} onChange={input("phone")} invalid={!!errors.phone} placeholder="+91 98XXX XXXXX" />
            </Field>
            <Field label="Email address" htmlFor="d-email" error={errors.email} required>
              <TextInput id="d-email" type="email" autoComplete="email" value={values.email} onChange={input("email")} invalid={!!errors.email} placeholder="you@business.com" />
            </Field>
            <Field label="Business name" htmlFor="d-business" error={errors.business_name} required>
              <TextInput id="d-business" autoComplete="organization" value={values.business_name} onChange={input("business_name")} invalid={!!errors.business_name} placeholder="Your business name" />
            </Field>
            <Field label="Website URL" htmlFor="d-website" error={errors.website}>
              <TextInput id="d-website" type="url" inputMode="url" value={values.website} onChange={input("website")} placeholder="https://" />
            </Field>
            <Field label="City / location" htmlFor="d-city" error={errors.city} required>
              <TextInput id="d-city" autoComplete="address-level2" value={values.city} onChange={input("city")} invalid={!!errors.city} placeholder="e.g. Ahmedabad" />
            </Field>
          </div>
        )}

        {step === 1 && (
          <>
            <div className="grid gap-5 sm:grid-cols-2">
              <Field label="Industry" htmlFor="d-industry" error={errors.industry} required>
                <Select id="d-industry" options={industryOptions} placeholder="Select your industry" value={values.industry} onChange={input("industry")} invalid={!!errors.industry} />
              </Field>
              <Field label="How long has the business operated?" htmlFor="d-age" error={errors.business_age} required>
                <Select id="d-age" options={businessAgeOptions} placeholder="Select" value={values.business_age} onChange={input("business_age")} invalid={!!errors.business_age} />
              </Field>
            </div>
            <Field label="Primary business goal" error={errors.primary_goal} required>
              <ChoiceGroup name="primary_goal" options={primaryGoalOptions} value={values.primary_goal} onChange={(v) => set("primary_goal", v as string)} invalid={!!errors.primary_goal} />
            </Field>
            <Field label="Currently running digital ads?" error={errors.running_ads} required>
              <ChoiceGroup name="running_ads" options={runningAdsOptions} value={values.running_ads} onChange={(v) => set("running_ads", v as string)} invalid={!!errors.running_ads} columns={3} />
            </Field>
          </>
        )}

        {step === 2 && (
          <Field label="Select all services you need" error={errors.services} required>
            <ChoiceGroup name="services" multiple options={serviceOptions} value={values.services} onChange={(v) => set("services", v as string[])} invalid={!!errors.services} />
          </Field>
        )}

        {step === 3 && (
          <Field label="Monthly agency / service budget" hint="This excludes advertising spend, which is paid directly to Meta/Google." error={errors.budget} required>
            <ChoiceGroup name="budget" options={budgetOptions} value={values.budget} onChange={(v) => set("budget", v as string)} invalid={!!errors.budget} columns={3} />
          </Field>
        )}

        {step === 4 && (
          <Field label="What outcomes do you want? (select all that apply)" error={errors.outcomes} required>
            <ChoiceGroup name="outcomes" multiple options={outcomeOptions} value={values.outcomes} onChange={(v) => set("outcomes", v as string[])} invalid={!!errors.outcomes} />
          </Field>
        )}

        {step === 5 && (
          <>
            <Field label="Describe your business requirements" htmlFor="d-details" error={errors.details}>
              <textarea
                id="d-details"
                rows={5}
                maxLength={2000}
                className="input resize-y"
                value={values.details}
                onChange={input("details")}
                placeholder="Tell us about your products/services, target customers, current challenges and goals…"
              />
            </Field>
            <Field label="Preferred start timeline" error={errors.timeline} required>
              <ChoiceGroup name="timeline" options={timelineOptions} value={values.timeline} onChange={(v) => set("timeline", v as string)} invalid={!!errors.timeline} columns={3} />
            </Field>
          </>
        )}
      </div>

      {formError && (
        <p role="alert" className="mt-6 rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {formError}
        </p>
      )}

      <div className="mt-8 flex items-center justify-between gap-3 border-t border-brand-100 pt-6">
        {step > 0 ? (
          <button type="button" onClick={() => go(step - 1)} className="inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-sm font-semibold text-brand-700 hover:bg-brand-50">
            <ArrowLeft className="h-4 w-4" /> Back
          </button>
        ) : (
          <span className="flex items-center gap-1.5 text-xs text-muted">
            <Lock className="h-3 w-3" /> Secure & confidential
          </span>
        )}
        {step < steps.length - 1 ? (
          <button type="submit" className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-700">
            Continue <ArrowRight className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="submit"
            disabled={pending}
            className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_24px_-8px_rgb(118_55_235/0.6)] transition hover:bg-brand-700 disabled:opacity-70"
          >
            {pending ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" /> Submitting…
              </>
            ) : (
              <>
                Submit Your Business Inquiry <Send className="h-4 w-4" />
              </>
            )}
          </button>
        )}
      </div>
    </form>
  );
}
