import type { Metadata } from "next";
import { getSettings } from "@/lib/data";
import { LegalPage } from "../legal-page";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Advolv Media collects, uses and protects personal information submitted through this website.",
  alternates: { canonical: "/privacy-policy" },
};

export default async function PrivacyPage() {
  const s = await getSettings();
  return (
    <LegalPage title="Privacy Policy" href="/privacy-policy" updated="December 2026">
      <p>
        This Privacy Policy explains how {s.name} (&quot;we&quot;, &quot;us&quot;, &quot;our&quot;) collects, uses and protects
        information you provide when you use this website.
      </p>
      <h2>Information we collect</h2>
      <ul>
        <li>
          <strong>Information you submit:</strong> name, mobile/WhatsApp number, email address, business name, website, city, industry,
          service requirements, budget range, goals and any details you share through our inquiry forms.
        </li>
        <li>
          <strong>Technical information:</strong> the page you submitted from, campaign parameters (such as UTM tags), browser type and a
          one-way hashed form of your IP address used for spam prevention.
        </li>
        <li>
          <strong>Cookies & analytics:</strong> if you accept cookies, we use Google Analytics 4, Google Tag Manager and Meta Pixel to
          understand website usage and measure advertising. These do not load if you decline.
        </li>
      </ul>
      <h2>How we use your information</h2>
      <ul>
        <li>To respond to your inquiry and provide a consultation or proposal.</li>
        <li>To contact you by phone, WhatsApp or email about your requirements.</li>
        <li>To improve our website, services and advertising.</li>
        <li>To prevent spam and abuse of our forms.</li>
      </ul>
      <p>We do not sell your personal information.</p>
      <h2>Sharing</h2>
      <p>
        We share information only with service providers that help us operate this website and respond to inquiries (for example
        hosting, database, email delivery and analytics providers), and where required by law.
      </p>
      <h2>Data retention & security</h2>
      <p>
        Inquiry data is stored securely with access limited to authorised team members. We keep it only as long as necessary for the
        purposes above or as required by law.
      </p>
      <h2>Your choices</h2>
      <p>
        You can request access to, correction of or deletion of your personal information, and withdraw cookie consent by clearing your
        browser&apos;s site data. Contact us at <a href={`mailto:${s.email}`}>{s.email}</a>.
      </p>
      <h2>Contact</h2>
      <p>
        {s.name}
        <br />
        {s.address && (
          <>
            {s.address}
            <br />
          </>
        )}
        {s.phone} · {s.email}
      </p>
    </LegalPage>
  );
}
