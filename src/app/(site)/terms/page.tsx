import type { Metadata } from "next";
import { getSettings } from "@/lib/data";
import { LegalPage } from "../legal-page";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: "Terms and conditions for using the Advolv Media website and services.",
  alternates: { canonical: "/terms" },
};

export default async function TermsPage() {
  const s = await getSettings();
  return (
    <LegalPage title="Terms & Conditions" href="/terms" updated="December 2026">
      <p>By using this website you agree to these terms. If you do not agree, please do not use the website.</p>
      <h2>Services & pricing</h2>
      <ul>
        <li>Package prices shown on this website are monthly agency fees and are subject to a written proposal or agreement.</li>
        <li>
          <strong>Ad spend is not included</strong> in any package. Advertising budgets are paid directly by the client to the
          advertising platform (e.g. Meta, Google).
        </li>
        <li>Additional reels, custom graphics or event coverage beyond package limits are charged separately per request.</li>
      </ul>
      <h2>No guaranteed results</h2>
      <p>
        Marketing results depend on many factors outside our control, including market conditions, offer, budget and platform
        algorithms. We do not guarantee specific lead volumes, sales, search rankings, or recommendations or placements by ChatGPT or any
        other AI assistant. Figures shown on this website describe past performance and are not a promise of future results.
      </p>
      <h2>Intellectual property</h2>
      <p>
        Website content, design and branding belong to {s.name} unless stated otherwise. Client logos and work samples are shown with
        permission and remain the property of their owners.
      </p>
      <h2>Limitation of liability</h2>
      <p>
        This website is provided &quot;as is&quot;. To the extent permitted by law, {s.name} is not liable for any indirect or
        consequential loss arising from use of the website.
      </p>
      <h2>Governing law</h2>
      <p>These terms are governed by the laws of India. [Add jurisdiction city before launch.]</p>
      <h2>Contact</h2>
      <p>
        Questions about these terms? Email <a href={`mailto:${s.email}`}>{s.email}</a> or call {s.phone}.
      </p>
    </LegalPage>
  );
}
