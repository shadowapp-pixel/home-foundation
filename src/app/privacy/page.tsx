import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Privacy Policy | Monarch Housing Partners",
  description:
    "How Monarch Housing Partners collects, uses, and protects information through monarchhp.org.",
};

const linkClass =
  "text-[#1D3557] font-medium underline underline-offset-2 hover:text-[#C8A96B] transition-colors";

const services = [
  { name: "Web3Forms", role: "Delivers contact form messages to our email" },
  { name: "Zeffy", role: "Processes donations and event registrations" },
  { name: "Google", role: "Provides website analytics and ad measurement" },
  { name: "Vercel", role: "Hosts our website" },
];

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mt-10">
      <h2
        className="text-2xl text-[#1D3557] mb-4"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        {title}
      </h2>
      <div className="space-y-4">{children}</div>
    </section>
  );
}

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkClass}>
      {children}
    </a>
  );
}

function EmailLink() {
  return (
    <a href="mailto:info@monarchhp.org" className={linkClass}>
      info@monarchhp.org
    </a>
  );
}

export default function PrivacyPage() {
  return (
    <>
      <section className="pt-28 pb-12 bg-[#1D3557]">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-center">
          <h1
            className="text-5xl lg:text-6xl text-white leading-tight mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            Privacy Policy
          </h1>
          <p className="text-white/70">Effective date: December 27, 2026</p>
        </div>
      </section>

      <div className="py-12 bg-[#FAFAF7]">
        <div className="max-w-3xl mx-auto px-6 lg:px-8 text-[#2F2F2F]/80 leading-relaxed">
          <p>
            Monarch Housing Partners is a Maryland nonprofit and 501(c)(3) organization. This
            policy explains what information we collect through monarchhp.org, how we use it, and
            the choices you have.
          </p>

          <Section title="Information you give us">
            <p>
              <strong>Contact form and email.</strong> When you use our contact form, we receive
              your first and last name, email address, chosen topic and message. If you email us,
              we receive your address and whatever you include.
            </p>
            <p>
              Please do not send Social Security numbers, bank details, medical information or
              other sensitive information through the form or by email.
            </p>
            <p>
              <strong>Donations and event registrations.</strong> Our donation and event links take
              you to Zeffy, a separate fundraising platform. Zeffy collects the information needed
              to process your gift or registration and shares supporter details with us, such as
              your name, contact information and gift amount. We do not receive your full card
              number.
            </p>
          </Section>

          <Section title="Information collected automatically">
            <p>When you visit, our site and the services it uses may collect:</p>
            <ul className="list-disc pl-6 space-y-2">
              <li>Pages viewed, links clicked and time spent on the site</li>
              <li>How you reached us, such as a search, an ad or another website</li>
              <li>Device and browser type, and approximate location</li>
              <li>IP address and basic request records used to deliver and protect the site</li>
            </ul>
          </Section>

          <Section title="Cookies, Google Analytics and Google Ads">
            <p>
              We use Google Analytics to understand how people find and use our site. We use Google
              Ads to measure whether our ads lead to visits and contact form submissions. These
              services use cookies and similar technology to collect information about your visit,
              and Google processes that information.
            </p>
            <p>
              Learn more at{" "}
              <ExternalLink href="https://policies.google.com/technologies/partner-sites">
                How Google uses information from sites or apps that use our services
              </ExternalLink>
              .
            </p>
          </Section>

          <Section title="How we use information">
            <ul className="list-disc pl-6 space-y-2">
              <li>Answer your questions and follow up on your inquiry</li>
              <li>Process and acknowledge donations and event registrations</li>
              <li>Understand and improve our website and outreach</li>
              <li>Keep the site secure and prevent spam</li>
              <li>Meet legal, tax and recordkeeping requirements</li>
            </ul>
          </Section>

          <Section title="Who receives information">
            <p>
              We do not sell, rent or trade your personal information. We share it only as
              described here:
            </p>
            <table className="w-full text-left text-sm border border-[#EAE6DD] bg-white">
              <thead>
                <tr className="border-b border-[#EAE6DD] text-[#1D3557]">
                  <th scope="col" className="px-4 py-3">Service</th>
                  <th scope="col" className="px-4 py-3">What it does for us</th>
                </tr>
              </thead>
              <tbody>
                {services.map((service) => (
                  <tr key={service.name} className="border-b border-[#EAE6DD] last:border-0">
                    <td className="px-4 py-3 font-medium">{service.name}</td>
                    <td className="px-4 py-3">{service.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p>
              We may also disclose information when the law requires it, or to protect the safety
              and rights of our organization and others.
            </p>
          </Section>

          <Section title="Your choices">
            <ul className="list-disc pl-6 space-y-2">
              <li>
                <strong>Cookies:</strong> block or delete cookies in your browser settings. The site
                will still work.
              </li>
              <li>
                <strong>Google Analytics:</strong> install Google&apos;s{" "}
                <ExternalLink href="https://tools.google.com/dlpage/gaoptout">
                  opt-out browser add-on
                </ExternalLink>
                .
              </li>
              <li>
                <strong>Google ads:</strong> manage the ads you see in{" "}
                <ExternalLink href="https://adssettings.google.com/">
                  Google&apos;s ad settings
                </ExternalLink>
                .
              </li>
              <li>
                <strong>Your information:</strong> email <EmailLink /> to ask what we hold about
                you, or to have it corrected or deleted. We may need to keep some records, such as
                donation records, to meet legal requirements.
              </li>
            </ul>
          </Section>

          <Section title="How long we keep information">
            <p>
              We keep messages and supporter records for as long as we need them to respond, run
              our programs and meet legal and tax requirements. The services listed above keep
              information under their own policies.
            </p>
          </Section>

          <Section title="Security">
            <p>
              We take reasonable steps to protect the information we hold. No website or email
              system is completely secure, so please share only what is needed.
            </p>
          </Section>

          <Section title="Children">
            <p>
              Our website is intended for adults. We do not knowingly collect personal information
              from children under 13. If you believe a child has sent us information, email us and
              we will delete it.
            </p>
          </Section>

          <Section title="Links to other websites">
            <p>
              Our site links to other websites, including Zeffy. Their own privacy policies apply
              when you use them.
            </p>
          </Section>

          <Section title="Changes to this policy">
            <p>
              We may update this policy as our website or services change. We will post the new
              version here with a new effective date.
            </p>
          </Section>

          <Section title="Contact us">
            <p>
              Questions about this policy or your information: <EmailLink />
            </p>
          </Section>
        </div>
      </div>
    </>
  );
}
