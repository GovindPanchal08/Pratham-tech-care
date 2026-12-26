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
  INFRASTRUCTURE_SERVICES,
  NETWORKING_SERVICES,
  HARDWARE_SERVICES,
  SECURITY_SERVICES,
  LICENSING_SERVICES,
  SUPPORT_SERVICES,
  LAPTOP_REPAIR_SERVICES,
} from '../../constants/services';

function DynamicIcon({ name, size = 20, strokeWidth = 1.6, className }) {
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
  'laptop-repair': LAPTOP_REPAIR_SERVICES,
};

// maps each service id -> its SEO key
const SEO_MAP = {
  infrastructure: 'infrastructure',
  networking: 'networking',
  hardware: 'hardware',
  security: 'security',
  licensing: 'licensing',
  support: 'support',
  'laptop-repair': 'laptopRepair',
};

function ServiceCoverage({ coverage, shouldReduce }) {
  const locations = coverage?.locations || [];
  if (!coverage || locations.length === 0) return null;

  return (
    <section className="py-16 sm:py-20 bg-bg-subtle border-t border-border overflow-x-hidden">
      <div className="container-xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left: Editorial Overview & SLA Specs */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduce ? 0 : 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={
              shouldReduce ? { duration: 0 } : { duration: 0.45, ease: [0.16, 1, 0.3, 1] }
            }
            className="lg:col-span-4"
          >
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-accent mb-3">
              Service Coverage
            </p>
            <h2 className="font-headings text-2xl sm:text-3xl font-extrabold text-text-primary tracking-tight leading-tight">
              {coverage.title}
            </h2>
            <p className="mt-3 text-sm text-text-secondary leading-relaxed">
              {coverage.subtitle}
            </p>

            <dl className="mt-6 border-y border-border/80 divide-y divide-border/80 text-sm">
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-xs font-medium text-text-secondary">Delivery Mode</dt>
                <dd className="text-xs font-semibold text-text-primary text-right">
                  {coverage.mode}
                </dd>
              </div>
              <div className="py-3 flex items-center justify-between gap-4">
                <dt className="text-xs font-medium text-text-secondary">Target SLA</dt>
                <dd className="text-xs font-semibold text-accent text-right">{coverage.sla}</dd>
              </div>
            </dl>
          </motion.div>

          {/* Right: Location Directory Grid */}
          <motion.div
            initial={{ opacity: 0, y: shouldReduce ? 0 : 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={
              shouldReduce
                ? { duration: 0 }
                : { duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }
            }
            className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3"
          >
            {locations.map((loc) => (
              <Link
                key={loc}
                to="/contact"
                className="group flex items-center justify-between gap-3 rounded-xl border border-border bg-bg px-4 py-3.5 hover:border-accent/50 hover:shadow-sm transition-all duration-200"
              >
                <div className="flex items-center gap-2 min-w-0">
                  <LucideIcons.MapPin
                    size={14}
                    strokeWidth={1.75}
                    className="text-accent shrink-0"
                  />
                  <span className="font-headings text-sm font-bold text-text-primary group-hover:text-accent transition-colors duration-200 truncate">
                    {loc}
                  </span>
                </div>

                <LucideIcons.ArrowUpRight
                  size={14}
                  className="text-text-secondary/40 group-hover:text-accent group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200 shrink-0"
                />
              </Link>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default function ServiceDetailPage() {
  const { slug } = useParams();
  const shouldReduce = useReducedMotion();

  const service = SERVICES.find((s) => s.id === slug);
  const detailItems = DETAIL_MAP[slug];

  // unknown slug → redirect to services index
  if (!service || !detailItems) {
    return <Navigate to="/services" replace />;
  }

  const seoKey = SEO_MAP[slug] || 'services';
  const otherServices = SERVICES.filter((s) => s.id !== slug);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: { staggerChildren: shouldReduce ? 0 : 0.07 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduce ? 0 : 18 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduce ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <>
      <SEOHead {...(SEO[seoKey] || SEO.services)} />

      <PageHero
        tag={service.title}
        title={service.heroTitle || service.title}
        subtitle={service.heroSubtitle || service.description}
        breadcrumbs={[{ label: 'Services', path: '/services' }, { label: service.title }]}
        bgImage={service.image}
      />

      {/* Detail Services Grid — dynamic per service */}
      <section className="section-padding bg-bg overflow-x-hidden">
        <div className="container-xl">
          <SectionHeader
            tag={`${service.title} Capabilities`}
            title="Every Layer Covered"
            subtitle={`Our ${service.title.toLowerCase()} practice covers the full range — from planning and deployment to ongoing optimization and support.`}
          />

          <motion.div
            key={slug}
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.05 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {detailItems.map((item, idx) => (
              <motion.div
                key={item.id}
                id={item.id}
                variants={itemVariants}
                className="group relative flex flex-col rounded-2xl border border-border bg-bg p-6 sm:p-7 transition-all duration-300 hover:border-accent/40 hover:shadow-card-lg hover:-translate-y-1 overflow-hidden"
              >
                {/* Top hover accent line */}
                <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-accent/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Icon & Index */}
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-xl bg-accent/10 border border-accent/15 text-accent flex items-center justify-center group-hover:bg-accent group-hover:text-white transition-colors duration-200">
                    <DynamicIcon name={item.icon} size={20} />
                  </div>
                  <span className="font-mono text-xs font-semibold tracking-widest text-text-secondary/50 group-hover:text-accent transition-colors duration-200">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                </div>

                {/* Title & Description */}
                <h3 className="font-headings font-bold text-text-primary text-lg leading-snug mb-2.5 group-hover:text-accent transition-colors duration-200">
                  {item.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed mb-6">
                  {item.description}
                </p>

                {/* Specs Checklist */}
                <div className="mt-auto pt-4 border-t border-border/70">
                  <p className="text-[10px] font-semibold tracking-widest uppercase text-text-secondary/65 mb-2.5">
                    Key Deliverables
                  </p>
                  <ul className="space-y-2">
                    {item.specs.map((spec) => (
                      <li
                        key={spec}
                        className="flex items-start gap-2.5 text-xs sm:text-[13px] text-text-primary/85 leading-snug"
                      >
                        <span className="w-4 h-4 rounded-md bg-accent/10 flex items-center justify-center shrink-0 mt-0.5">
                          <LucideIcons.Check
                            size={10}
                            className="text-accent"
                            strokeWidth={2.5}
                          />
                        </span>
                        <span>{spec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Service Coverage */}
      <ServiceCoverage
        key={slug}
        coverage={service.coverage}
        shouldReduce={shouldReduce}
      />

      {/* Explore Other Services Strip */}
      <section className="py-14 sm:py-16 bg-bg border-t border-border">
        <div className="container-xl">
          <div className="max-w-2xl mx-auto text-center mb-8">
            <p className="text-[11px] font-semibold tracking-[0.18em] uppercase text-accent mb-2.5">
              More Services
            </p>
            <h2 className="font-headings text-2xl sm:text-3xl font-extrabold text-text-primary tracking-tight">
              Explore Other Solutions
            </h2>
          </div>

          <div className="max-w-4xl mx-auto flex flex-wrap items-center justify-center gap-2.5 sm:gap-3">
            {otherServices.map((other) => (
              <Link
                key={other.id}
                to={other.path}
                className="group inline-flex items-center gap-2 px-4 py-2 rounded-full bg-bg-subtle/70 border border-border text-xs sm:text-sm font-medium text-text-primary hover:border-accent/50 hover:text-accent transition-colors duration-200"
              >
                <DynamicIcon name={other.icon} size={14} className="text-accent shrink-0" />
                <span>{other.title}</span>
              </Link>
            ))}
          </div>

          <div className="mt-6 text-center">
            <Link
              to="/services"
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-accent hover:underline"
            >
              View all services
              <LucideIcons.ArrowRight size={13} />
            </Link>
          </div>
        </div>
      </section>

      <CTABanner
        title={`Need a custom ${service.title.toLowerCase()}?`}
        subtitle="Our specialists work with you to design a solution that fits your exact requirements and budget."
        primaryLabel="Schedule a Discovery Call"
        secondaryLabel="View All Services"
        secondaryHref="/services"
      />
    </>
  );
}
