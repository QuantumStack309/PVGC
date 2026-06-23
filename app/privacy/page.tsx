import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Privacy Policy — PVGC',
  description: 'PVGC privacy policy — how we collect, use, and protect your personal information.',
}

export default function PrivacyPage() {
  const year = new Date().getFullYear()

  return (
    <div className="bg-bg-primary min-h-screen">

      {/* Page header */}
      <div className="border-b border-border-light bg-bg-secondary">
        <div className="container-pvgc py-16 lg:py-20">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-body text-body-sm text-text-muted hover:text-text-primary transition-colors duration-200 mb-8 group"
          >
            <ArrowLeft size={14} className="group-hover:-translate-x-0.5 transition-transform duration-200" />
            Back to home
          </Link>
          <div className="flex items-center gap-3 mb-5">
            <span className="font-mono text-label-sm uppercase tracking-[0.18em] text-sage-dark">
              Legal
            </span>
            <span className="block w-6 h-px bg-sage" />
          </div>
          <h1
            className="font-heading font-bold text-text-primary leading-[1.06] tracking-[-0.028em]"
            style={{ fontSize: 'clamp(2rem, 4vw, 3.25rem)' }}
          >
            Privacy Policy
          </h1>
          <p className="font-mono text-mono-sm text-text-muted mt-4">
            Last updated: January 1, {year}
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="container-pvgc py-16 lg:py-24">
        <div className="max-w-3xl space-y-12">

          <section>
            <h2 className="font-heading font-semibold text-heading-sm text-text-primary mb-4 tracking-tight">
              1. Information We Collect
            </h2>
            <p className="font-body text-body-md text-text-secondary leading-relaxed mb-4">
              PVGC collects information you provide directly to us, such as when you submit an inquiry through our contact form, request a quote, or communicate with our team. This may include your name, company name, email address, phone number, and details about your testing requirements.
            </p>
            <p className="font-body text-body-md text-text-secondary leading-relaxed">
              We may also collect certain technical information automatically when you visit our website, including your IP address, browser type, operating system, referring URLs, and pages visited. This information is collected through standard web analytics tools.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-semibold text-heading-sm text-text-primary mb-4 tracking-tight">
              2. How We Use Your Information
            </h2>
            <p className="font-body text-body-md text-text-secondary leading-relaxed mb-4">
              We use the information we collect to respond to your inquiries and service requests, provide you with quotes and laboratory testing services, communicate with you about your projects and testing programs, improve our website and services, and comply with applicable legal obligations.
            </p>
            <p className="font-body text-body-md text-text-secondary leading-relaxed">
              PVGC does not sell, rent, or share your personal information with third parties for marketing purposes.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-semibold text-heading-sm text-text-primary mb-4 tracking-tight">
              3. Data Security
            </h2>
            <p className="font-body text-body-md text-text-secondary leading-relaxed">
              We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no method of transmission over the internet or method of electronic storage is 100% secure, and we cannot guarantee absolute security.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-semibold text-heading-sm text-text-primary mb-4 tracking-tight">
              4. Cookies
            </h2>
            <p className="font-body text-body-md text-text-secondary leading-relaxed">
              Our website may use cookies and similar tracking technologies to enhance your browsing experience and analyze site usage. You can control cookies through your browser settings. Disabling cookies may affect certain functionality of the site.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-semibold text-heading-sm text-text-primary mb-4 tracking-tight">
              5. Third-Party Services
            </h2>
            <p className="font-body text-body-md text-text-secondary leading-relaxed">
              Our website may contain links to third-party websites or integrate with third-party analytics services. We are not responsible for the privacy practices of these third parties. We encourage you to review their privacy policies before providing any personal information.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-semibold text-heading-sm text-text-primary mb-4 tracking-tight">
              6. Your Rights
            </h2>
            <p className="font-body text-body-md text-text-secondary leading-relaxed">
              Depending on your jurisdiction, you may have the right to access, correct, or delete your personal information that we hold. To exercise these rights or to ask questions about our privacy practices, please contact us directly at the address listed below.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-semibold text-heading-sm text-text-primary mb-4 tracking-tight">
              7. Contact Us
            </h2>
            <p className="font-body text-body-md text-text-secondary leading-relaxed mb-4">
              If you have any questions about this Privacy Policy or our data practices, please contact us at:
            </p>
            <div className="bg-bg-secondary border border-border-light rounded-xl p-6 inline-block">
              <p className="font-heading font-semibold text-text-primary mb-1">PVGC</p>
              <p className="font-body text-body-sm text-text-secondary">Advanced Geotechnical Laboratory</p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-1.5 font-body text-body-sm text-sage-dark hover:text-text-primary transition-colors duration-200 mt-3"
              >
                Send us a message →
              </Link>
            </div>
          </section>

          <div className="pt-8 border-t border-border-light">
            <p className="font-mono text-mono-sm text-text-muted">
              © {year} PVGC. All rights reserved.
            </p>
          </div>

        </div>
      </div>
    </div>
  )
}
