import { useParams, Navigate, Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';

import SEOHead from '../../components/common/SEOHead';
import PageHero from '../../components/common/PageHero';
import SectionHeader from '../../components/common/SectionHeader';
import CTABanner from '../../components/sections/CTABanner';
import { SEO } from '../../constants/seo';
import {
  SERVICES,
  SUPPORT_PLANS,
  INFRASTRUCTURE_SERVICES,
  NETWORKING_SERVICES,
  HARDWARE_SERVICES,
  SECURITY_SERVICES,
  LICENSING_SERVICES,
  SUPPORT_SERVICES,
} from '../../constants/services';

function DynamicIcon({ name, size = 20, strokeWidth = 1.5, className }) {
  const IconComponent = LucideIcons[name] || LucideIcons.HelpCircle;
  return <IconComponent size={size} strokeWidth={strokeWidth} className={className} />;
}

// maps each service id -> its detail sub-services array
const DETAIL_MAP = {
  infrastructure: INFRASTRUCTURE_SERVICES,
  networking: NETWORKING_SERVICES,
  hardware: HARDWARE_SERVICES,
  security: SECURITY_SERVICES,
  licensing: LICENSING_SERVICES,
  support: SUPPORT_SERVICES,
};

// maps each service id -> its SEO key (adjust to match your SEO constants)
const SEO_MAP = {
  infrastructure: 'infrastructure',
  networking: 'networking',
  hardware: 'hardware',
  security: 'security',
  licensing: 'licensing',
  support: 'support',
};

export default function ServiceDetailPage() {
  const { slug } = useParams();
  console.log(slug);
  const shouldReduce = useReducedMotion();

  const service = SERVICES.find((s) => s.id === slug);
  const detailItems = DETAIL_MAP[slug];
  console.log(service);
  console.log(detailItems);

  // unknown slug → redirect to services index
  if (!service || !detailItems) {
    return <Navigate to="/services" replace />;
  }

  const seoKey = SEO_MAP[slug] || 'services';

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: shouldReduce ? 0 : 0.07 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
  };

  return (
    <>
      <SEOHead {...(SEO[seoKey] || SEO.services)} />

      <PageHero
        tag={service.title}
        title={service.heroTitle || service.title}
        subtitle={service.heroSubtitle || service.description}
        breadcrumbs={[{ label: 'Services', path: '/services' }, { label: service.title }]}
      />

      {/* Detail Services Grid — dynamic per service */}
      <section className="section-padding bg-bg">
        <div className="container-xl">
          <SectionHeader
            tag={`${service.title} Capabilities`}
            title="Every Layer Covered"
            subtitle={`Our ${service.title.toLowerCase()} practice covers the full range — from planning and deployment to ongoing optimization and support.`}
          />
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5"
          >
            {detailItems.map((item) => (
              <motion.div
                key={item.id}
                id={item.id}
                variants={itemVariants}
                className="card p-6 hover:border-accent group"
              >
                <div className="w-10 h-10 rounded-md bg-accent-subtle text-accent flex items-center justify-center mb-4">
                  <DynamicIcon name={item.icon} />
                </div>
                <h3 className="font-headings font-semibold text-text-primary text-base mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed mb-4">
                  {item.description}
                </p>
                <ul className="space-y-1.5 border-t border-border pt-4">
                  {item.specs.map((spec) => (
                    <li key={spec} className="flex items-center gap-2 text-xs text-text-secondary">
                      <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
                      {spec}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <CTABanner
        title={`Need a custom ${service.title.toLowerCase()} solution?`}
        subtitle="Our specialists work with you to design a solution that fits your exact requirements and budget."
        primaryLabel="Schedule a Discovery Call"
        secondaryLabel="View All Services"
        secondaryHref="/services"
      />
    </>
  );
}
