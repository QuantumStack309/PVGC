import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export const metadata: Metadata = {
  title: 'Terms of Use — PVGC',
  description: 'PVGC terms of use — governing your access to and use of the PVGC website.',
}

export default function TermsPage() {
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
            Terms of Use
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
              1. Acceptance of Terms
            </h2>
            <p className="font-body text-body-md text-text-secondary leading-relaxed">
              By accessing and using the PVGC website (pvgc.com), you accept and agree to be bound by these Terms of Use. If you do not agree to these terms, please do not use our website. PVGC reserves the right to update these terms at any time, and your continued use of the site constitutes acceptance of any changes.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-semibold text-heading-sm text-text-primary mb-4 tracking-tight">
              2. Use of the Website
            </h2>
            <p className="font-body text-body-md text-text-secondary leading-relaxed mb-4">
              This website is provided for informational purposes related to PVGC geotechnical laboratory services. You agree to use this site only for lawful purposes and in a manner consistent with all applicable laws and regulations.
            </p>
            <p className="font-body text-body-md text-text-secondary leading-relaxed">
              You may not use the site to transmit any harmful, offensive, or disruptive content; attempt to gain unauthorized access to any systems; or engage in any activity that could damage, disable, or impair the website or its infrastructure.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-semibold text-heading-sm text-text-primary mb-4 tracking-tight">
              3. Intellectual Property
            </h2>
            <p className="font-body text-body-md text-text-secondary leading-relaxed">
              All content on this website — including text, graphics, logos, technical descriptions, and ASTM methodology summaries — is the property of PVGC and is protected by applicable copyright and intellectual property laws. You may not reproduce, distribute, or create derivative works from any content on this site without prior written permission from PVGC.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-semibold text-heading-sm text-text-primary mb-4 tracking-tight">
              4. Technical Content Disclaimer
            </h2>
            <p className="font-body text-body-md text-text-secondary leading-relaxed">
              Technical descriptions, test methodologies, and laboratory capabilities described on this website are provided for general information only. They do not constitute professional engineering advice. All laboratory services are governed by formal service agreements and applicable ASTM International standards. Results and turnaround times may vary by project.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-semibold text-heading-sm text-text-primary mb-4 tracking-tight">
              5. Limitation of Liability
            </h2>
            <p className="font-body text-body-md text-text-secondary leading-relaxed">
              To the fullest extent permitted by law, PVGC shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of, or inability to use, this website or any information contained herein. PVGC makes no representations or warranties of any kind, express or implied, about the completeness or accuracy of website content.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-semibold text-heading-sm text-text-primary mb-4 tracking-tight">
              6. External Links
            </h2>
            <p className="font-body text-body-md text-text-secondary leading-relaxed">
              This website may contain links to third-party websites for your convenience. PVGC does not endorse or assume responsibility for the content, privacy practices, or accuracy of any linked external sites. Your use of third-party websites is at your own risk.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-semibold text-heading-sm text-text-primary mb-4 tracking-tight">
              7. Governing Law
            </h2>
            <p className="font-body text-body-md text-text-secondary leading-relaxed">
              These Terms of Use are governed by and construed in accordance with applicable laws. Any disputes arising from these terms or your use of the website shall be subject to the exclusive jurisdiction of the appropriate courts.
            </p>
          </section>

          <section>
            <h2 className="font-heading font-semibold text-heading-sm text-text-primary mb-4 tracking-tight">
              8. Contact
            </h2>
            <p className="font-body text-body-md text-text-secondary leading-relaxed mb-4">
              For questions about these Terms of Use, please contact us:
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

          <div className="pt-8 border-t border-border-light flex flex-wrap items-center justify-between gap-4">
            <p className="font-mono text-mono-sm text-text-muted">
              © {year} PVGC. All rights reserved.
            </p>
            <Link
              href="/privacy"
              className="font-body text-body-xs text-text-muted hover:text-text-secondary transition-colors duration-200"
            >
              Privacy Policy
            </Link>
          </div>

        </div>
      </div>
    </div>
  )
}
