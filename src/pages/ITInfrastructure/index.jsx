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

      {/* Support Plans — unchanged, same for all services */}
      <section className="section-padding bg-bg-subtle border-t border-border">
        <div className="container-xl">
          <SectionHeader
            tag="Support Plans"
            title="Flexible Support for Every Business"
            subtitle="Choose the level of managed support that fits your team size, complexity, and budget. All plans include our certified engineers and documented SLAs."
          />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SUPPORT_PLANS.map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={shouldReduce ? { duration: 0 } : { duration: 0.4, delay: i * 0.08 }}
                className={`relative rounded-lg p-6 flex flex-col justify-between border ${
                  plan.highlight
                    ? 'bg-accent text-white border-transparent'
                    : 'bg-bg border-border text-text-secondary shadow-sm'
                }`}
              >
                {plan.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3 py-0.5 bg-amber-400 text-amber-950 text-[9px] font-mono font-bold tracking-widest uppercase rounded">
                    Most Popular
                  </div>
                )}
                <div>
                  <h3
                    className={`font-headings font-bold text-lg ${plan.highlight ? 'text-white' : 'text-text-primary'}`}
                  >
                    {plan.name}
                  </h3>
                  <div className="flex items-baseline gap-0.5 mt-2 mb-4">
                    <span
                      className={`font-headings text-3xl font-bold ${plan.highlight ? 'text-white' : 'text-text-primary'}`}
                    >
                      {plan.price}
                    </span>
                    {plan.period && (
                      <span
                        className={`text-xs font-mono ml-1 ${plan.highlight ? 'text-white/80' : 'text-text-secondary/80'}`}
                      >
                        {plan.period}
                      </span>
                    )}
                  </div>
                  <p
                    className={`text-xs leading-relaxed mb-6 ${plan.highlight ? 'text-white/85' : 'text-text-secondary'}`}
                  >
                    {plan.description}
                  </p>
                  <ul className="space-y-2.5 mb-8 border-t border-current/10 pt-4">
                    {plan.features.map((f) => (
                      <li key={f} className="flex items-start gap-2">
                        <LucideIcons.Check
                          size={14}
                          strokeWidth={1.5}
                          className={`shrink-0 mt-0.5 ${plan.highlight ? 'text-white' : 'text-accent'}`}
                        />
                        <span
                          className={`text-xs leading-relaxed ${plan.highlight ? 'text-white/90' : 'text-text-secondary'}`}
                        >
                          {f}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
                <motion.div
                  whileHover={shouldReduce ? {} : { scale: 1.02 }}
                  whileTap={shouldReduce ? {} : { scale: 0.98 }}
                  transition={{ duration: 0.15 }}
                >
                  <Link
                    href="/contact"
                    className={`block text-center text-sm font-semibold py-2.5 px-4 rounded-lg transition-colors duration-150 ${
                      plan.highlight
                        ? 'bg-bg text-accent hover:opacity-90'
                        : 'bg-accent-subtle text-accent border border-accent/10 hover:bg-accent hover:text-white'
                    }`}
                  >
                    Get Started
                  </Link>
                </motion.div>
              </motion.div>
            ))}
          </div>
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
