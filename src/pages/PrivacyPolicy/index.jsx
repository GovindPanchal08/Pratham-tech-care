import { motion } from 'framer-motion';
import { Shield, Lock, Eye, Database, Mail, Clock } from 'lucide-react';
import SEOHead from '../../components/common/SEOHead';
import PageHero from '../../components/common/PageHero';
import { SITE_CONFIG } from '../../constants/siteConfig';

const SECTIONS = [
  {
    icon: Database,
    title: '1. Information We Collect',
    content: [
      {
        subtitle: '1.1 Information You Provide to Us',
        text: 'When you contact us, request a quote, or engage our services, we may collect: your full name, company name and designation, email address and phone number, physical business address, details about your IT requirements, and any other information you voluntarily provide through contact forms or direct communication.',
      },
      {
        subtitle: '1.2 Information Collected Automatically',
        text: 'When you visit our website, we automatically collect certain technical information including: your IP address, browser type and version, operating system, referring URLs, pages viewed and time spent on each page, and general geographic location (country/city level). This is collected via cookies and similar tracking technologies.',
      },
      {
        subtitle: '1.3 Information from Third Parties',
        text: 'We may receive information about you from third-party sources such as business directories, LinkedIn, referral partners, or event organizers in connection with professional interactions.',
      },
    ],
  },
  {
    icon: Eye,
    title: '2. How We Use Your Information',
    content: [
      {
        subtitle: '2.1 To Provide Services',
        text: 'We use your information to respond to inquiries and provide requested IT solutions, prepare and deliver proposals and quotations, perform contracted services including infrastructure setup, networking, hardware support, AMC, surveillance systems, and software licensing, and to communicate service-related updates.',
      },
      {
        subtitle: '2.2 For Business Operations',
        text: 'Your information may be used to process payments and maintain billing records, send invoices and service reminders, schedule on-site visits or remote support sessions, and maintain service history for your account.',
      },
      {
        subtitle: '2.3 To Improve Our Services',
        text: 'We analyse aggregated, anonymized usage data to improve our website experience, understand which services are most relevant to our clients, and enhance the quality of our support and response processes.',
      },
      {
        subtitle: '2.4 Legal Compliance',
        text: 'We may process your information to comply with applicable laws and regulations in India, respond to lawful requests from government authorities, enforce our contractual agreements, and protect the rights, property, and safety of Pratham Techcare, our clients, and others.',
      },
    ],
  },
  {
    icon: Shield,
    title: '3. How We Share Your Information',
    content: [
      {
        subtitle: '3.1 Service Partners',
        text: 'We may share limited information with trusted third-party vendors and partners who assist in delivering our services — such as hardware suppliers, courier companies, or software distributors. These parties are obligated to keep your information confidential and use it solely for the purpose of fulfilling their role in our service delivery.',
      },
      {
        subtitle: '3.2 No Sale of Personal Data',
        text: 'We do not sell, rent, or trade your personal information to any third party for marketing or commercial purposes under any circumstances.',
      },
      {
        subtitle: '3.3 Legal Requirements',
        text: 'We may disclose your information if required to do so by law, court order, or governmental authority, or if we believe in good faith that disclosure is necessary to prevent harm or investigate suspected illegal activity.',
      },
    ],
  },
  {
    icon: Lock,
    title: '4. Data Security',
    content: [
      {
        subtitle: '4.1 Security Measures',
        text: 'Pratham Techcare takes reasonable and appropriate steps to protect your personal information from unauthorized access, disclosure, alteration, or destruction. Our internal data handling practices are designed to limit access to personal information to authorized personnel only.',
      },
      {
        subtitle: '4.2 Limitations',
        text: 'While we implement industry-standard security practices, no method of transmission over the internet or electronic storage is 100% secure. We cannot guarantee absolute security of your data. In the event of a data breach affecting your rights and freedoms, we will notify you as required by applicable law.',
      },
    ],
  },
  {
    icon: Clock,
    title: '5. Data Retention',
    content: [
      {
        subtitle: '5.1 Retention Period',
        text: 'We retain your personal information for as long as necessary to fulfil the purposes for which it was collected, including satisfying any legal, accounting, or reporting requirements. Client records and service histories are typically retained for a minimum of 5 years from the date of last service engagement, in line with standard business record-keeping practices in India.',
      },
      {
        subtitle: '5.2 Deletion Requests',
        text: 'You may request deletion of your personal information at any time by contacting us. We will honour your request to the extent permitted by law, provided that retaining the data is not required for ongoing legal obligations, dispute resolution, or enforcement of our agreements.',
      },
    ],
  },
  {
    icon: Mail,
    title: '6. Your Rights & Choices',
    content: [
      {
        subtitle: '6.1 Access & Correction',
        text: 'You have the right to access the personal information we hold about you and to request corrections if it is inaccurate or incomplete. To exercise this right, please contact us using the details below.',
      },
      {
        subtitle: '6.2 Opt-Out of Communications',
        text: 'If you no longer wish to receive service-related or marketing communications from us, you may opt out by sending an email to our contact address with the subject line "Unsubscribe." Please note that transactional communications related to active service agreements may not be opted out of.',
      },
      {
        subtitle: '6.3 Cookies',
        text: 'Most modern browsers allow you to control and disable cookies through their settings. Disabling cookies may limit certain functionality on our website, but will not prevent you from accessing our services.',
      },
    ],
  },
];

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: 'easeOut' } },
};

export default function PrivacyPolicyPage() {
  const lastUpdated = 'June 2026';

  return (
    <>
      <SEOHead
        title={`Privacy Policy — ${SITE_CONFIG.name}`}
        description="Pratham Techcare Privacy Policy — learn how we collect, use, protect and manage your personal information when you use our IT services."
        keywords="Pratham Techcare privacy policy, data protection, personal information IT company India"
      />

      <PageHero
        tag="Legal"
        title="Privacy Policy"
        subtitle="We value your privacy. This policy explains how Pratham Techcare collects, uses, and protects your personal information."
        breadcrumbs={[{ label: 'Privacy Policy' }]}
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
            <span className="font-semibold text-text-primary">Applies to:</span>{' '}
            {SITE_CONFIG.url}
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
              <span className="font-semibold text-text-primary">Pratham Techcare Private Limited</span>{' '}
              ("Pratham Techcare", "we", "us", or "our") is committed to protecting the privacy and
              confidentiality of your personal information. This Privacy Policy describes how we
              collect, use, disclose, and safeguard information when you visit our website at{' '}
              <a
                href={SITE_CONFIG.url}
                className="text-accent hover:underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                {SITE_CONFIG.url}
              </a>{' '}
              or engage with us for any of our IT services — including IT infrastructure, networking,
              hardware solutions, surveillance systems, software licensing, and AMC services.
            </p>
            <p className="text-sm text-text-secondary leading-relaxed mt-3">
              By using our website or services, you agree to the terms of this Privacy Policy. If
              you do not agree with any part of this policy, please discontinue use of our website
              and contact us to discuss your concerns.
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
                  {/* Section heading */}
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

            {/* Additional sections */}
            <motion.div variants={itemVariants}>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                  <Shield size={17} className="text-accent" />
                </div>
                <h2 className="font-headings text-lg font-bold text-text-primary">
                  7. Third-Party Links
                </h2>
              </div>
              <div className="border-l-2 border-border pl-5">
                <p className="text-sm text-text-secondary leading-relaxed">
                  Our website may contain links to third-party websites (such as our social media
                  profiles or partner portals). We are not responsible for the privacy practices of
                  those sites. We encourage you to review the privacy policies of any external
                  websites you visit.
                </p>
              </div>
            </motion.div>

            <motion.div variants={itemVariants}>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                  <Clock size={17} className="text-accent" />
                </div>
                <h2 className="font-headings text-lg font-bold text-text-primary">
                  8. Changes to This Policy
                </h2>
              </div>
              <div className="border-l-2 border-border pl-5">
                <p className="text-sm text-text-secondary leading-relaxed">
                  We may update this Privacy Policy periodically to reflect changes in our
                  practices, technology, legal requirements, or other factors. When we make material
                  changes, we will update the "Last Updated" date at the top of this page. We
                  encourage you to review this policy periodically. Continued use of our website or
                  services after any changes constitutes your acceptance of the updated policy.
                </p>
              </div>
            </motion.div>

            {/* Governing Law */}
            <motion.div variants={itemVariants}>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-9 h-9 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                  <Lock size={17} className="text-accent" />
                </div>
                <h2 className="font-headings text-lg font-bold text-text-primary">
                  9. Governing Law
                </h2>
              </div>
              <div className="border-l-2 border-border pl-5">
                <p className="text-sm text-text-secondary leading-relaxed">
                  This Privacy Policy is governed by and construed in accordance with the laws of
                  India, including the Information Technology Act, 2000 and the Information
                  Technology (Reasonable Security Practices and Procedures and Sensitive Personal
                  Data or Information) Rules, 2011. Any disputes shall be subject to the exclusive
                  jurisdiction of the courts in Mumbai, Maharashtra.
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
                  Questions or Concerns?
                </h3>
              </div>
              <p className="text-sm text-white/80 leading-relaxed mb-5">
                If you have any questions about this Privacy Policy, wish to exercise your data
                rights, or need to report a concern, please contact our privacy team:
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
