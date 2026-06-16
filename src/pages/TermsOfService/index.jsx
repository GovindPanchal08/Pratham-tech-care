import { motion } from 'framer-motion';
import { FileText, Briefcase, AlertTriangle, Scale, XCircle, RefreshCw, Mail } from 'lucide-react';
import SEOHead from '../../components/common/SEOHead';
import PageHero from '../../components/common/PageHero';
import { SITE_CONFIG } from '../../constants/siteConfig';

const SECTIONS = [
  {
    icon: Briefcase,
    title: '1. Services Provided',
    content: [
      {
        subtitle: '1.1 Scope of Services',
        text: 'Pratham Techcare provides IT infrastructure solutions, networking services, IT hardware procurement and support, surveillance and access control systems, software licensing, and Annual Maintenance Contract (AMC) services. The specific scope, deliverables, timelines, and pricing for any engagement are defined in a separate written Agreement, Purchase Order, or Statement of Work agreed upon between Pratham Techcare and the Client.',
      },
      {
        subtitle: '1.2 Service Eligibility',
        text: 'Our services are available to businesses, organizations, and individuals operating in India. By engaging our services, you represent that you have the legal authority to enter into a binding agreement on behalf of yourself or the organization you represent.',
      },
      {
        subtitle: '1.3 Changes to Service Scope',
        text: 'Any changes to the agreed scope of services must be requested in writing and will be subject to a revised quotation and mutual written approval before implementation. Pratham Techcare reserves the right to decline scope changes that are not technically feasible or commercially viable.',
      },
    ],
  },
  {
    icon: FileText,
    title: '2. Quotations, Payments & Invoicing',
    content: [
      {
        subtitle: '2.1 Quotations',
        text: 'All quotations provided by Pratham Techcare are valid for 15 days from the date of issue unless otherwise stated. Quotations are not binding proposals; a service engagement is only confirmed upon receipt of a signed Purchase Order or written acceptance and an advance payment where applicable.',
      },
      {
        subtitle: '2.2 Payment Terms',
        text: 'Payment terms are as specified in the individual invoice or service agreement. Unless otherwise agreed in writing, payments are due within 30 days of the invoice date. For project-based engagements, advance payments of up to 50% may be required prior to commencement of work.',
      },
      {
        subtitle: '2.3 Late Payments',
        text: 'Outstanding balances not paid within the agreed period may attract an interest charge of 18% per annum (1.5% per month) calculated from the due date until the date of full payment. Pratham Techcare reserves the right to suspend services on accounts with overdue balances after providing written notice.',
      },
      {
        subtitle: '2.4 Taxes',
        text: 'All prices are exclusive of applicable Goods and Services Tax (GST) unless explicitly stated otherwise. GST and any other applicable taxes will be charged at the prevailing statutory rates and shown separately on invoices.',
      },
    ],
  },
  {
    icon: Scale,
    title: '3. Intellectual Property',
    content: [
      {
        subtitle: '3.1 Ownership',
        text: 'All intellectual property rights in tools, methodologies, processes, templates, and proprietary systems developed or used by Pratham Techcare remain the exclusive property of Pratham Techcare. Clients receive a non-exclusive, non-transferable right to use deliverables solely for their internal business operations.',
      },
      {
        subtitle: '3.2 Third-Party Software',
        text: 'Software products procured as part of our services (such as operating systems, antivirus solutions, productivity suites, or other licensed software) are subject to the end-user license agreements (EULAs) of the respective software vendors. Clients are responsible for complying with all applicable software license terms.',
      },
      {
        subtitle: '3.3 Client Data',
        text: 'All data, files, and systems belonging to the Client remain the property of the Client. Pratham Techcare will not retain, copy, or transfer Client data beyond what is necessary to perform the contracted services, and will take reasonable precautions to protect Client data during service delivery.',
      },
    ],
  },
  {
    icon: AlertTriangle,
    title: '4. Warranties & Disclaimers',
    content: [
      {
        subtitle: '4.1 Service Warranty',
        text: 'Pratham Techcare warrants that services will be performed by qualified technicians in a professional manner consistent with industry standards. For hardware-related services, any manufacturer warranty on procured components passes through to the Client as per the terms of the respective manufacturer.',
      },
      {
        subtitle: '4.2 No Guarantee of Uninterrupted Service',
        text: 'Pratham Techcare does not guarantee that IT systems, networks, or third-party services will be free from interruptions, errors, or security vulnerabilities. We make no warranty that any specific outcome (such as a particular system uptime percentage) will be achieved unless explicitly committed to in writing in a separate Service Level Agreement (SLA).',
      },
      {
        subtitle: '4.3 Third-Party Products',
        text: 'Pratham Techcare is not the manufacturer of third-party hardware or software products it procures on behalf of Clients. To the extent permitted by law, Pratham Techcare disclaims all warranties relating to third-party products beyond those provided by the respective manufacturers or vendors.',
      },
    ],
  },
  {
    icon: XCircle,
    title: '5. Limitation of Liability',
    content: [
      {
        subtitle: '5.1 Limitation',
        text: "To the maximum extent permitted by applicable law, Pratham Techcare's total cumulative liability to any Client for any claim arising out of or related to these Terms or the services provided shall not exceed the total fees paid by the Client to Pratham Techcare in the three (3) months immediately preceding the event giving rise to the claim.",
      },
      {
        subtitle: '5.2 Exclusion of Consequential Damages',
        text: 'Pratham Techcare shall not be liable for any indirect, incidental, special, consequential, or punitive damages, including but not limited to: loss of profits, loss of data, business interruption, or loss of goodwill, even if Pratham Techcare has been advised of the possibility of such damages.',
      },
      {
        subtitle: '5.3 Force Majeure',
        text: 'Pratham Techcare shall not be held liable for delays or failures in performance resulting from causes beyond our reasonable control, including but not limited to: natural disasters, acts of government, internet or power outages, supply chain disruptions, labour disputes, or pandemic-related restrictions.',
      },
    ],
  },
  {
    icon: RefreshCw,
    title: '6. AMC & Support Contracts',
    content: [
      {
        subtitle: '6.1 AMC Coverage',
        text: 'Annual Maintenance Contracts cover preventive maintenance visits, breakdown support (as specified in the contract), and priority response times as agreed. AMC services do not cover damage caused by misuse, accidents, power surges, natural disasters, or third-party interference unless a separate agreement is in place.',
      },
      {
        subtitle: '6.2 Renewal',
        text: 'AMC contracts are for a fixed term, typically one year. Renewal invoices will be issued at least 30 days before the contract expiry date. Services will be suspended if renewal fees are not received before the contract expiry date.',
      },
      {
        subtitle: '6.3 Cancellation',
        text: 'Either party may terminate an AMC contract by providing 30 days written notice. No refund will be issued for the unexpired portion of an AMC contract unless Pratham Techcare is the party initiating termination without cause.',
      },
    ],
  },
];

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};

export default function TermsOfServicePage() {
  const lastUpdated = 'June 2026';

  return (
    <>
      <SEOHead
        title={`Terms of Service — ${SITE_CONFIG.name}`}
        description="Pratham Techcare Terms of Service — the legal terms governing use of our IT services, including payments, warranties, liability, and dispute resolution."
        keywords="Pratham Techcare terms of service, IT services agreement India, service terms conditions"
      />

      <PageHero
        tag="Legal"
        title="Terms of Service"
        subtitle="These terms govern your use of Pratham Techcare's services and establish the rules of our professional relationship."
        breadcrumbs={[{ label: 'Terms of Service' }]}
      />

      {/* Effective date banner */}
      <div className="bg-bg-subtle border-b border-border">
        <div className="container-xl py-3 flex flex-wrap items-center gap-x-6 gap-y-1">
          <span className="text-xs text-text-secondary">
            <span className="font-semibold text-text-primary">Effective Date:</span> June 1, 2026
          </span>
          <span className="text-xs text-text-secondary">
            <span className="font-semibold text-text-primary">Last Updated:</span> {lastUpdated}
          </span>
          <span className="text-xs text-text-secondary">
            <span className="font-semibold text-text-primary">Jurisdiction:</span> Mumbai,
            Maharashtra, India
          </span>
        </div>
      </div>

      <section className="section-padding bg-bg">
        <div className="container-xl max-w-4xl">

          {/* Intro */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mb-12 p-6 rounded-2xl border border-border bg-bg-subtle"
          >
            <p className="text-sm text-text-secondary leading-relaxed">
              Please read these Terms of Service ("Terms") carefully before engaging{' '}
              <span className="font-semibold text-text-primary">
                Pratham Techcare Private Limited
              </span>{' '}
              ("Pratham Techcare", "we", "us", or "our") for any IT services. These Terms apply to
              all clients and users who access our website at{' '}
              <a
                href={SITE_CONFIG.url}
                className="text-accent hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                {SITE_CONFIG.url}
              </a>{' '}
              or engage us for IT services.
            </p>
            <p className="text-sm text-text-secondary leading-relaxed mt-3">
              By requesting a quotation, signing a Purchase Order, or otherwise engaging our
              services, you acknowledge that you have read, understood, and agree to be bound by
              these Terms. If you do not agree, please do not engage our services. Where a separate
              written agreement exists between you and Pratham Techcare, that agreement shall take
              precedence over these Terms to the extent of any conflict.
            </p>
          </motion.div>

          {/* Content Sections */}
          <motion.div
            initial="hidden"
            animate="visible"
            variants={{ visible: { transition: { staggerChildren: 0.08 } } }}
            className="space-y-10"
          >
            {SECTIONS.map((section) => {
              const Icon = section.icon;
              return (
                <motion.div key={section.title} variants={itemVariants}>
                  <div className="flex items-center gap-3 mb-5">
                    <div className="w-9 h-9 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                      <Icon size={17} className="text-accent" />
                    </div>
                    <h2 className="font-headings text-lg font-bold text-text-primary">
                      {section.title}
                    </h2>
                  </div>

                  <div className="space-y-5 pl-1">
                    {section.content.map((item) => (
                      <div key={item.subtitle} className="border-l-2 border-border pl-5">
                        <h3 className="font-headings font-semibold text-text-primary text-sm mb-1.5">
                          {item.subtitle}
                        </h3>
                        <p className="text-sm text-text-secondary leading-relaxed">{item.text}</p>
                      </div>
                    ))}
                  </div>
                </motion.div>
              );
            })}

            {/* Confidentiality */}
            <motion.div variants={itemVariants}>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                  <FileText size={17} className="text-accent" />
                </div>
                <h2 className="font-headings text-lg font-bold text-text-primary">
                  7. Confidentiality
                </h2>
              </div>
              <div className="space-y-5 pl-1">
                <div className="border-l-2 border-border pl-5">
                  <p className="text-sm text-text-secondary leading-relaxed">
                    Both parties agree to keep confidential all proprietary information, trade
                    secrets, business plans, technical data, and other non-public information shared
                    in the course of the service engagement. This obligation of confidentiality
                    survives the termination of any service agreement for a period of 3 years.
                    Confidentiality obligations do not apply to information that is publicly
                    available, independently developed, or required to be disclosed by law.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Governing Law */}
            <motion.div variants={itemVariants}>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                  <Scale size={17} className="text-accent" />
                </div>
                <h2 className="font-headings text-lg font-bold text-text-primary">
                  8. Governing Law & Dispute Resolution
                </h2>
              </div>
              <div className="space-y-5 pl-1">
                <div className="border-l-2 border-border pl-5">
                  <h3 className="font-headings font-semibold text-text-primary text-sm mb-1.5">
                    8.1 Governing Law
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    These Terms and any disputes arising from or related to the services provided
                    shall be governed by and construed in accordance with the laws of India. The
                    courts of Mumbai, Maharashtra shall have exclusive jurisdiction to adjudicate
                    any disputes.
                  </p>
                </div>
                <div className="border-l-2 border-border pl-5">
                  <h3 className="font-headings font-semibold text-text-primary text-sm mb-1.5">
                    8.2 Dispute Resolution
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">
                    In the event of a dispute, both parties agree to first attempt resolution
                    through good-faith negotiation for a period of 30 days. If the dispute cannot
                    be resolved through negotiation, either party may seek resolution through
                    arbitration under the Arbitration and Conciliation Act, 1996 (India), with the
                    arbitration to be conducted in Mumbai by a mutually agreed-upon sole arbitrator.
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Changes */}
            <motion.div variants={itemVariants}>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                  <RefreshCw size={17} className="text-accent" />
                </div>
                <h2 className="font-headings text-lg font-bold text-text-primary">
                  9. Changes to These Terms
                </h2>
              </div>
              <div className="border-l-2 border-border pl-5">
                <p className="text-sm text-text-secondary leading-relaxed">
                  Pratham Techcare reserves the right to update or modify these Terms at any time.
                  Updated Terms will be posted on this page with a revised "Last Updated" date.
                  Material changes will be communicated to active clients via email or written
                  notice. Continued use of our services after any such changes constitutes your
                  acceptance of the revised Terms.
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Contact Box */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-14 p-8 rounded-2xl bg-accent text-white relative overflow-hidden"
          >
            <div
              className="absolute inset-0 opacity-10 pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                backgroundSize: '28px 28px',
              }}
            />
            <div className="relative">
              <div className="flex items-center gap-2 mb-3">
                <Mail size={18} />
                <h3 className="font-headings font-bold text-white text-base">
                  Questions About These Terms?
                </h3>
              </div>
              <p className="text-sm text-white/80 leading-relaxed mb-5">
                If you have any questions or concerns about these Terms of Service, please reach out
                to us before engaging our services.
              </p>
              <div className="space-y-1 text-sm text-white/90">
                <p>
                  <span className="text-white/60">Company: </span>
                  {SITE_CONFIG.name}
                </p>
                <p>
                  <span className="text-white/60">Email: </span>
                  <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-white underline">
                    {SITE_CONFIG.email}
                  </a>
                </p>
                <p>
                  <span className="text-white/60">Phone: </span>
                  {SITE_CONFIG.phone}
                </p>
                <p>
                  <span className="text-white/60">Address: </span>
                  {SITE_CONFIG.address.line1}, {SITE_CONFIG.address.line2}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
