import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { firm } from "@/data/firm";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${firm.name}, describing how we collect, use, and protect personal data.`,
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" />
      <section className="bg-white py-20 dark:bg-navy-950">
        <Container className="max-w-3xl space-y-10 text-navy-800 dark:text-white/75">
          <p className="text-sm text-navy-500 dark:text-white/40">Last updated: 21 July 2026</p>

          <PolicySection title="1. Introduction">
            <p>
              {firm.legalName} (&ldquo;the Firm&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;) respects your
              privacy and is committed to protecting personal data in accordance with UAE Federal
              Decree-Law No. 45 of 2021 on the Protection of Personal Data (the &ldquo;PDPL&rdquo;) and,
              where applicable to DIFC or ADGM-related matters, the relevant free zone data protection
              regulations. This Privacy Policy explains how we collect, use, disclose, and safeguard
              information when you visit our website or engage our services.
            </p>
          </PolicySection>

          <PolicySection title="2. Information We Collect">
            <p>We may collect the following categories of information:</p>
            <ul className="list-disc space-y-1.5 pl-5">
              <li>Contact details you provide, such as your name, email address, phone number, and postal address.</li>
              <li>Information submitted through our contact, consultation booking, newsletter, or careers forms, including matter details and uploaded documents.</li>
              <li>Technical data such as IP address, browser type, device information, and pages visited, collected via cookies and similar technologies.</li>
              <li>Information provided during the course of an engagement, which is separately governed by our engagement letter and professional confidentiality obligations.</li>
            </ul>
          </PolicySection>

          <PolicySection title="3. How We Use Your Information">
            <ul className="list-disc space-y-1.5 pl-5">
              <li>To respond to enquiries and schedule consultations.</li>
              <li>To provide legal services under an engagement letter.</li>
              <li>To send newsletters or legal updates you have opted in to receive.</li>
              <li>To improve our website and understand how visitors use it.</li>
              <li>To comply with applicable legal, regulatory, and professional obligations, including anti-money laundering requirements.</li>
            </ul>
          </PolicySection>

          <PolicySection title="4. Legal Basis for Processing">
            <p>
              We process personal data on the basis of your consent, the necessity of processing to
              perform a contract with you (such as a legal services engagement), compliance with a legal
              obligation, or our legitimate interests in operating and improving our practice, always
              balanced against your rights under the PDPL.
            </p>
          </PolicySection>

          <PolicySection title="5. Sharing of Information">
            <p>
              We do not sell personal data. We may share information with correspondent counsel,
              experts, translators, or service providers engaged to support your matter, regulators or
              courts where required by law, and professional advisors bound by confidentiality
              obligations. Any such sharing is limited to what is necessary for the purpose described.
            </p>
          </PolicySection>

          <PolicySection title="6. Cookies">
            <p>
              Our website uses cookies to remember your preferences (such as dark mode and cookie
              consent choices) and to analyse site traffic. You can manage cookie preferences through
              your browser settings or the cookie banner presented on your first visit.
            </p>
          </PolicySection>

          <PolicySection title="7. Data Retention">
            <p>
              We retain personal data for as long as necessary to fulfil the purposes described in this
              policy, including any legal, accounting, or reporting requirements. Client file data is
              retained in accordance with our professional record-keeping obligations under UAE law.
            </p>
          </PolicySection>

          <PolicySection title="8. Your Rights">
            <p>
              Subject to applicable law, you may have the right to access, correct, or request deletion
              of your personal data, object to or restrict certain processing, and withdraw consent
              where processing is based on consent. To exercise these rights, contact us using the
              details below.
            </p>
          </PolicySection>

          <PolicySection title="9. Data Security">
            <p>
              We maintain administrative, technical, and physical safeguards designed to protect
              personal data against unauthorised access, alteration, disclosure, or destruction,
              consistent with the nature of the information we hold.
            </p>
          </PolicySection>

          <PolicySection title="10. Contact Us">
            <p>
              For questions about this Privacy Policy or to exercise your data protection rights,
              contact us at{" "}
              <a href={`mailto:${firm.email}`} className="font-semibold text-gold-600 underline dark:text-gold-400">
                {firm.email}
              </a>{" "}
              or by post at {firm.addressLines.join(", ")}.
            </p>
          </PolicySection>
        </Container>
      </section>
    </>
  );
}

function PolicySection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="font-serif-luxury text-xl font-semibold text-navy-950 dark:text-white">{title}</h2>
      <div className="mt-3 space-y-3 text-sm leading-relaxed">{children}</div>
    </div>
  );
}
