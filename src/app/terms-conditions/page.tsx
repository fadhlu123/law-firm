import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { firm } from "@/data/firm";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and Conditions governing use of the ${firm.name} website and engagement of our legal services.`,
};

export default function TermsConditionsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms & Conditions" />
      <section className="bg-white py-20 dark:bg-navy-950">
        <Container className="max-w-3xl space-y-10 text-navy-800 dark:text-white/75">
          <p className="text-sm text-navy-500 dark:text-white/40">Last updated: 21 July 2026</p>

          <PolicySection title="1. Acceptance of Terms">
            <p>
              These Terms & Conditions govern your use of the {firm.name} website. By accessing or
              using this website, you agree to be bound by these terms. If you do not agree, please
              discontinue use of the site.
            </p>
          </PolicySection>

          <PolicySection title="2. No Lawyer-Client Relationship">
            <p>
              Use of this website, including submission of a contact form, newsletter subscription, or
              consultation request, does not create a lawyer-client relationship between you and{" "}
              {firm.name}. A lawyer-client relationship is formed only upon our written confirmation of
              engagement and execution of an engagement letter setting out scope and fees.
            </p>
          </PolicySection>

          <PolicySection title="3. No Legal Advice">
            <p>
              Content on this website, including practice area descriptions, articles, and FAQs, is
              provided for general informational purposes only and does not constitute legal advice. UAE
              law, and its interpretation by courts and regulators, changes frequently; you should not
              rely on website content as a substitute for advice tailored to your specific circumstances.
            </p>
          </PolicySection>

          <PolicySection title="4. Confidentiality of Submissions">
            <p>
              Information submitted through our website forms is treated as confidential in accordance
              with our Privacy Policy. However, until a formal engagement is confirmed, submitting
              information through this website does not establish attorney-client privilege, and you
              should avoid sharing highly sensitive details before an engagement is confirmed.
            </p>
          </PolicySection>

          <PolicySection title="5. Intellectual Property">
            <p>
              All content on this website, including text, graphics, logos, and the firm&apos;s
              &ldquo;{firm.monogram}&rdquo; mark, is the property of {firm.legalName} or its licensors
              and is protected by applicable intellectual property laws. You may not reproduce,
              distribute, or create derivative works from this content without our prior written
              consent.
            </p>
          </PolicySection>

          <PolicySection title="6. Case Results and Testimonials">
            <p>
              Case results and testimonials published on this website reflect specific matters and
              client experiences. They are provided for illustrative purposes only and do not guarantee
              a similar outcome in any other matter, as each case depends on its own particular facts and
              circumstances.
            </p>
          </PolicySection>

          <PolicySection title="7. Limitation of Liability">
            <p>
              To the fullest extent permitted by applicable law, {firm.name} shall not be liable for any
              direct, indirect, incidental, or consequential damages arising from your use of, or
              inability to use, this website or its content.
            </p>
          </PolicySection>

          <PolicySection title="8. Third-Party Links">
            <p>
              This website may contain links to third-party websites, including social media platforms
              and Google Maps. We are not responsible for the content, accuracy, or privacy practices of
              any linked third-party site.
            </p>
          </PolicySection>

          <PolicySection title="9. Governing Law">
            <p>
              These Terms & Conditions are governed by the laws of the United Arab Emirates. Any dispute
              arising from your use of this website shall fall within the exclusive jurisdiction of the
              competent courts of Dubai, without prejudice to any arbitration agreement separately
              entered into as part of a client engagement.
            </p>
          </PolicySection>

          <PolicySection title="10. Changes to These Terms">
            <p>
              We may update these Terms & Conditions from time to time. Changes take effect upon
              publication on this website, and continued use of the site constitutes acceptance of the
              revised terms.
            </p>
          </PolicySection>

          <PolicySection title="11. Contact Us">
            <p>
              For questions about these Terms & Conditions, contact us at{" "}
              <a href={`mailto:${firm.email}`} className="font-semibold text-gold-600 underline dark:text-gold-400">
                {firm.email}
              </a>
              .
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
