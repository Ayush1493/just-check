"use client";

import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { ArrowRight, Loader2, Lock } from "lucide-react";
import { submitQuickLead } from "@/app/actions/lead";
import { industryOptions, serviceOptions } from "@/lib/leads/options";
import { getLeadMeta } from "../analytics/track";
import { Field, Honeypot, Select, TextInput } from "./fields";
import { cn, omit } from "@/lib/utils";

type Values = { name: string; phone: string; business_name: string; service: string; industry: string };

export function QuickInquiryForm({
  defaultService = "",
  defaultIndustry = "",
  idPrefix = "qi",
  compact = false,
  formName = "Quick inquiry form",
}: {
  defaultService?: string;
  defaultIndustry?: string;
  idPrefix?: string;
  compact?: boolean;
  /** Sent with the Book-Consultation tracking event, e.g. "Popup". */
  formName?: string;
}) {
  const router = useRouter();
  const [values, setValues] = useState<Values>({
    name: "",
    phone: "",
    business_name: "",
    service: defaultService,
    industry: defaultIndustry,
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");
  const [hp, setHp] = useState("");
  const [pending, startTransition] = useTransition();
  const submitted = useRef(false);
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const set = (k: keyof Values) => (e: { target: { value: string } }) => {
    setValues((v) => ({ ...v, [k]: e.target.value }));
    if (errors[k]) setErrors((prev) => omit(prev, k));
  };

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pending || submitted.current) return;
    submitted.current = true; // also blocks double clicks while validation loads
    setFormError("");
    // Validation code loads on first submit, keeping it out of every page's initial download.
    let schema: typeof import("@/lib/leads/schema");
    try {
      schema = await import("@/lib/leads/schema");
    } catch {
      submitted.current = false;
      setFormError("Something went wrong. Please check your connection and try again, or contact us on WhatsApp.");
      return;
    }
    const parsed = schema.quickLeadSchema.safeParse(values);
    if (!parsed.success) {
      submitted.current = false;
      setErrors(schema.fieldErrorsOf(parsed.error));
      return;
    }
    startTransition(async () => {
      const res = await submitQuickLead(parsed.data, { ...getLeadMeta(startedAt.current), hp });
      if (res.ok) {
        try {
          sessionStorage.setItem("advolv_lead", JSON.stringify({ type: "quick", form: formName, service: parsed.data.service, industry: parsed.data.industry, at: Date.now() }));
        } catch {
          /* ignore */
        }
        router.push("/thank-you");
      } else {
        submitted.current = false;
        setFormError(res.error);
        if (res.fieldErrors) setErrors(res.fieldErrors);
      }
    });
  };

  const id = (k: string) => `${idPrefix}-${k}`;

  return (
    <form onSubmit={onSubmit} noValidate className="relative space-y-4" aria-label="Quick business inquiry">
      <Honeypot value={hp} onChange={setHp} />
      <div className={cn("grid gap-4", !compact && "sm:grid-cols-2")}>
        <Field label="Full name" htmlFor={id("name")} error={errors.name} required>
          <TextInput id={id("name")} name="name" autoComplete="name" placeholder="Your name" value={values.name} onChange={set("name")} invalid={!!errors.name} />
        </Field>
        <Field label="Mobile / WhatsApp number" htmlFor={id("phone")} error={errors.phone} required>
          <TextInput
            id={id("phone")}
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+91 98XXX XXXXX"
            value={values.phone}
            onChange={set("phone")}
            invalid={!!errors.phone}
          />
        </Field>
      </div>
      <Field label="Business name" htmlFor={id("business")} error={errors.business_name}>
        <TextInput id={id("business")} name="business_name" autoComplete="organization" placeholder="Your business name" value={values.business_name} onChange={set("business_name")} />
      </Field>
      <div className={cn("grid gap-4", !compact && "sm:grid-cols-2")}>
        <Field label="Service interested in" htmlFor={id("service")} error={errors.service} required>
          <Select id={id("service")} name="service" options={serviceOptions} placeholder="Select a service" value={values.service} onChange={set("service")} invalid={!!errors.service} />
        </Field>
        <Field label="Industry" htmlFor={id("industry")} error={errors.industry} required>
          <Select id={id("industry")} name="industry" options={industryOptions} placeholder="Select your industry" value={values.industry} onChange={set("industry")} invalid={!!errors.industry} />
        </Field>
      </div>

      {formError && (
        <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-sm font-medium text-red-700">
          {formError}
        </p>
      )}

      <button
        type="submit"
        disabled={pending}
        className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3.5 font-semibold text-white shadow-[0_8px_24px_-8px_rgb(118_55_235/0.6)] transition hover:bg-brand-700 disabled:opacity-70"
      >
        {pending ? (
          <>
            <Loader2 className="h-5 w-5 animate-spin" /> Sending…
          </>
        ) : (
          <>
            Get Free Consultation <ArrowRight className="h-4 w-4" />
          </>
        )}
      </button>
      <p className="flex items-center justify-center gap-1.5 text-xs text-muted">
        <Lock className="h-3 w-3" /> Your details are safe with us. No spam, ever.
      </p>
    </form>
  );
}
