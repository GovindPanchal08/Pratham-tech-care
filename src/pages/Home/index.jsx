import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import SEOHead from '../../components/common/SEOHead';
import SectionHeader from '../../components/common/SectionHeader';
import CTABanner from '../../components/sections/CTABanner';
import { SEO } from '../../constants/seo';
import { SERVICES } from '../../constants/services';
import { CLIENTS, INDUSTRIES } from '../../constants/clients';
import RepairShowcase from '../../components/ui/RepairShowcase';
import heroBg from '../../assets/hero-bg.jpg';
import heroBgMobile from '../../assets/hero-bg-mobile.jpg';

const PROCESS = [
  {
    step: '01',
    title: 'Understand',
    desc: 'We assess your business requirements and existing IT challenges.',
  },
  {
    step: '02',
    title: 'Plan',
    desc: 'We recommend practical and cost-effective technology solutions.',
  },
  {
    step: '03',
    title: 'Implement',
    desc: 'We deploy infrastructure, hardware, networking, and security systems efficiently.',
  },
  {
    step: '04',
    title: 'Support',
    desc: 'We provide ongoing technical support and AMC services to keep your operations running smoothly.',
  },
];

const DynamicIcon = ({ name, size = 20, className = '' }) => {
  const IconComponent = LucideIcons[name];
  if (!IconComponent) {
    return <LucideIcons.HelpCircle size={size} className={className} />;
  }

  return <IconComponent size={size} className={className} />;
};

function Hero() {
  const shouldReduce = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduce ? 0 : 0.07,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
  };

  return (
    <section className="relative bg-bg py-10 sm:py-16 lg:py-24 overflow-hidden">
      {/* Responsive Background Image (portrait on mobile, landscape on md+) */}
      <picture aria-hidden="true" className="pointer-events-none">
        <source media="(min-width: 768px)" srcSet={heroBg} />
        <img
          src={heroBgMobile}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center md:object-right"
        />
      </picture>

      {/* Left-side linear opacity fade into bg */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-bg via-bg/85 to-bg/50 sm:via-bg/80 sm:to-bg/30 lg:from-bg lg:via-bg/85 lg:to-transparent"
      />

      {/* Bottom fade so the image blends seamlessly without a hard box edge */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-20 sm:h-28 lg:h-36 bg-gradient-to-t from-bg via-bg/70 to-transparent"
      />

      <div className="relative container-xl">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-16 items-center"
        >
          <div className="lg:col-span-7 flex flex-col justify-center text-left min-w-0">
            {/* Title */}
            <motion.h1
              variants={itemVariants}
              className="font-headings text-2xl sm:text-4xl lg:text-5xl font-extrabold text-text-primary tracking-tight leading-[1.12] sm:leading-[1.1] mb-4 sm:mb-6 text-balance"
            >
              Empowering Businesses Through{' '}
              <span className="text-accent">Reliable IT Solutions</span>.
            </motion.h1>

            {/* Subtext */}
            <motion.p
              variants={itemVariants}
              className="text-sm sm:text-base text-text-secondary leading-relaxed max-w-xl mb-6 sm:mb-8 font-sans"
            >
              Helping organizations stay connected, secure, and productive through dependable
              technology services and expert technical support. We take the complexity out of IT, so
              businesses can focus on what matters most — growth and success.
            </motion.p>

            {/* Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 mb-8 sm:mb-10"
            >
              <Link to="/contact" className="btn-primary rounded-full w-full sm:w-auto justify-center">
                Get a Free Consultation
              </Link>
              <Link
                to="/services"
                className="btn-secondary text-secondary bg-secondary/20 border-secondary rounded-full bg-transparent w-full sm:w-auto justify-center"
              >
                Explore Services
              </Link>
            </motion.div>

            {/* Stats Row */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-2 sm:grid-cols-4 gap-x-4 gap-y-5 sm:gap-4 pt-4 sm:pt-8"
            >
              <div className="min-w-0">
                <div className="font-display text-2xl sm:text-3xl font-semibold text-text-primary tabular-nums">
                  75+
                </div>
                <div className="text-[11px] sm:text-xs font-semibold text-text-secondary mt-1">
                  Projects
                </div>
              </div>
              <div className="min-w-0">
                <div className="font-display text-2xl sm:text-3xl font-semibold text-text-primary tabular-nums">
                  10+
                </div>
                <div className="text-[11px] sm:text-xs font-semibold text-text-secondary mt-1 leading-snug">
                  Years of Director&apos;s Experience
                </div>
              </div>
              <div className="min-w-0">
                <div className="font-display text-2xl sm:text-3xl font-semibold text-text-primary tabular-nums">
                  99.9%
                </div>
                <div className="text-[11px] sm:text-xs font-semibold text-text-secondary mt-1">
                  Uptime
                </div>
              </div>
              <div className="min-w-0">
                <div className="font-display text-2xl sm:text-3xl font-semibold text-text-primary tabular-nums">
                  25+
                </div>
                <div className="text-[11px] sm:text-xs font-semibold text-text-secondary mt-1">
                  Clients
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function ServicesGrid() {
  const shouldReduce = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduce ? 0 : 0.08,
      },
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
    <section className="section-padding bg-bg">
      <div className="container-xl">
        <SectionHeader
          tag="What We Do"
          title="Complete Technology Solutions for Modern Businesses"
          subtitle="From infrastructure design to fully managed support—we handle your entire IT ecosystem so you can focus on growing your business."
        />
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {SERVICES.filter((service) => service.id !== 'laptop-repair').map((service) => (
            <motion.div key={service.id} variants={itemVariants} className="h-full">
              <Link
                to={service.path}
                className="group flex flex-col h-full rounded-2xl border border-border bg-bg overflow-hidden transition-all duration-300 hover:border-accent/40 hover:shadow-card-lg hover:-translate-y-1"
              >
                {/* Service Photo */}
                <div className="relative aspect-[16/10] w-full overflow-hidden bg-bg-subtle border-b border-border/60">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity duration-300"
                  />
                  {/* <div className="absolute bottom-3 left-3 w-10 h-10 rounded-xl bg-bg/95 backdrop-blur-sm border border-border/80 text-accent flex items-center justify-center shadow-sm transition-transform duration-300 group-hover:scale-105">
                    <DynamicIcon name={service.icon} size={18} />
                  </div> */}
                </div>

                {/* Card Content */}
                <div className="flex flex-col flex-1 p-5 sm:p-6">
                  <h3 className="font-headings font-bold text-text-primary text-lg sm:text-xl leading-snug mb-2 group-hover:text-accent transition-colors duration-200">
                    {service.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-text-secondary leading-relaxed line-clamp-2 mb-4">
                    {service.shortDesc}
                  </p>

                  {/* Point-wise Features */}
                  {service.features?.length > 0 && (
                    <ul className="space-y-2 mb-5 flex-1">
                      {service.features.slice(0, 4).map((point) => (
                        <li
                          key={point}
                          className="flex items-start gap-2.5 text-xs sm:text-[13px] text-text-primary/85 leading-snug"
                        >
                          <span
                            aria-hidden="true"
                            className="mt-1.5 h-1.5 w-1.5 rounded-full bg-accent shrink-0"
                          />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {/* Footer CTA */}
                  <div className="pt-3.5 mt-auto border-t border-border/70 flex items-center justify-between text-xs sm:text-sm font-semibold text-accent">
                    <span>Explore Solution</span>
                    <ArrowRight
                      size={15}
                      strokeWidth={1.75}
                      className="transition-transform duration-200 group-hover:translate-x-1"
                    />
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function WhyUs() {
  const shouldReduce = useReducedMotion();

  const chunks = [
    'Led by professional with over a decade of industry experience.',
    'We combine practical expertise and a customer-first approach to deliver reliable technology solutions.',
    'From day-to-day technical support to complete IT infrastructure projects, we help businesses operate smoothly, securely, and efficiently.',
  ];

  return (
    <section className="section-padding bg-bg-subtle border-y border-border overflow-hidden">
      <div className="container-xl">
        <SectionHeader tag="Why Pratham Tech Care" title="Reliable Technology. Trusted Support." />

        <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
          {/* left marker column */}
          <div className="lg:col-span-3">
            <div className="lg:sticky lg:top-32 flex flex-col gap-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                  <DynamicIcon name="Quote" size={18} className="text-accent" />
                </div>
                <div className="h-px flex-1 bg-border" />
              </div>
              <p className="text-xs text-text-tertiary leading-relaxed max-w-[180px]">
                A short statement on how we approach every engagement.
              </p>
            </div>
          </div>

          {/* reveal text — one-time on scroll into view */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: shouldReduce ? 0 : 0.18 } },
            }}
            className="lg:col-span-9 space-y-6 lg:space-y-8"
          >
            {chunks.map((chunk, i) => (
              <motion.div
                key={i}
                variants={
                  shouldReduce
                    ? {}
                    : {
                        hidden: { opacity: 0, x: 24 },
                        visible: {
                          opacity: 1,
                          x: 0,
                          transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
                        },
                      }
                }
                className="flex gap-5 lg:gap-8"
              >
                <span className="font-headings font-bold text-sm lg:text-base text-accent shrink-0 pt-1 w-6 lg:w-8">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <p
                  className={`leading-relaxed text-text-primary text-base lg:text-lg text-text-secondary`}
                >
                  {chunk}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

function Industries() {
  const shouldReduce = useReducedMotion();

  return (
    <section className="section-padding bg-bg">
      <div className="container-xl">
        <SectionHeader
          tag="Industries We Serve"
          title="Deep Expertise Across Verticals"
          subtitle="Our solutions are tailored to the unique compliance, security, and operational requirements of each industry."
        />

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={shouldReduce ? { duration: 0 } : { duration: 0.3 }}
          className="flex flex-wrap gap-2.5 max-w-4xl"
        >
          {INDUSTRIES.map((industry, i) => (
            <motion.div
              key={industry.name}
              initial={{ opacity: 0, scale: 0.94 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={shouldReduce ? {} : { y: -2 }}
              whileTap={shouldReduce ? {} : { scale: 0.97 }}
              viewport={{ once: true }}
              transition={
                shouldReduce
                  ? { duration: 0 }
                  : { duration: 0.25, delay: i * 0.035, ease: 'easeOut' }
              }
              className="group inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border bg-bg hover:border-accent/50 hover:bg-accent/5 transition-colors duration-200 cursor-default"
            >
              <DynamicIcon
                name={industry.icon}
                size={14}
                className="text-text-tertiary group-hover:text-accent transition-colors duration-200"
              />
              <span className="text-sm font-medium text-text-secondary group-hover:text-text-primary transition-colors duration-200">
                {industry.name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function TechExpertise() {
  const shouldReduce = useReducedMotion();
  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduce ? 0 : 0.07,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
  };

  return (
    <section className="section-padding bg-bg-subtle border-t border-border overflow-hidden">
      <div className="container-xl">
        <SectionHeader
          tag="Our Process"
          title="How We Work With You"
          subtitle="A simple, transparent engagement model — from understanding your needs to keeping you supported long-term."
        />

        {/* desktop — horizontal flow */}
        <div className="hidden lg:block relative mt-2">
          <div className="absolute top-7 left-0 right-0 h-px bg-border" />
          <motion.div
            initial={{ scaleX: 0 }}
            whileInView={{ scaleX: 1 }}
            viewport={{ once: true }}
            transition={
              shouldReduce
                ? { duration: 0 }
                : { duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.2 }
            }
            style={{ originX: 0 }}
            className="absolute top-7 left-0 right-0 h-px bg-accent/40"
          />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid grid-cols-4 gap-6"
          >
            {PROCESS.map((step, i) => (
              <motion.div
                key={step.step}
                variants={
                  shouldReduce
                    ? {}
                    : {
                        hidden: { opacity: 0, y: 16 },
                        visible: {
                          opacity: 1,
                          y: 0,
                          transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
                        },
                      }
                }
                whileHover="hover"
                initial="rest"
                animate="rest"
                className="group relative "
              >
                {/* number node */}
                <motion.div
                  variants={{
                    rest: { scale: 1, rotate: 0 },
                    hover: { scale: shouldReduce ? 1 : 1.1, rotate: shouldReduce ? 0 : -6 },
                  }}
                  transition={{ duration: 0.3, ease: 'easeOut' }}
                  className="relative z-10 w-14 h-14 rounded-2xl bg-bg border border-border flex items-center justify-center mb-5 group-hover:border-accent/40 group-hover:bg-accent transition-colors duration-200"
                >
                  <span className="font-headings font-bold text-base text-accent group-hover:text-white transition-colors duration-200">
                    {step.step}
                  </span>
                </motion.div>

                {/* title with underline sweep */}
                <h3 className="font-headings font-bold text-text-primary text-base leading-snug mb-1.5 relative inline-block">
                  {step.title}
                  <motion.span
                    variants={{ rest: { scaleX: 0 }, hover: { scaleX: shouldReduce ? 0 : 1 } }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    style={{ originX: 0 }}
                    className="absolute -bottom-0.5 left-0 right-0 h-[1.5px] bg-accent"
                  />
                </h3>
                <motion.p
                  variants={{ rest: { opacity: 1, x: 0 }, hover: { x: shouldReduce ? 0 : 2 } }}
                  transition={{ duration: 0.2 }}
                  className="text-sm text-text-secondary leading-relaxed"
                >
                  {step.desc}
                </motion.p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* mobile / tablet — horizontal scroll snap */}
        <div className="lg:hidden mt-2">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex gap-4 overflow-x-auto snap-x snap-mandatory pb-2 -mx-4 px-4 scrollbar-hide ml-[0.3px]"
          >
            {PROCESS.map((step, i) => (
              <motion.div
                key={step.step}
                variants={
                  shouldReduce
                    ? {}
                    : {
                        hidden: { opacity: 0, x: 16 },
                        visible: {
                          opacity: 1,
                          x: 0,
                          transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
                        },
                      }
                }
                whileTap={shouldReduce ? {} : { scale: 0.97 }}
                transition={{ duration: 0.15 }}
                className="snap-start  shrink-0 w-[78%] sm:w-[45%] bg-bg border border-border rounded-2xl p-5 active:border-accent/40 transition-colors duration-200"
              >
                <div className="flex items-center justify-between mb-4">
                  <motion.div
                    whileTap={shouldReduce ? {} : { rotate: -6 }}
                    transition={{ duration: 0.2 }}
                    className="w-11 h-11 rounded-xl bg-accent-subtle flex items-center justify-center"
                  >
                    <span className="font-headings font-bold text-sm text-accent">{step.step}</span>
                  </motion.div>
                  <span className="text-[10px] font-semibold tracking-widest text-text-tertiary">
                    {String(i + 1).padStart(2, '0')} / {String(PROCESS.length).padStart(2, '0')}
                  </span>
                </div>
                <h3 className="font-headings font-bold text-text-primary text-base leading-snug mb-1.5">
                  {step.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </motion.div>

          <div className="flex items-center justify-center gap-1.5 mt-4">
            {PROCESS.map((step) => (
              <span key={step.step} className="w-1.5 h-1.5 rounded-full bg-border" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function ClientLogos() {
  const shouldReduce = useReducedMotion();

  const half = Math.ceil(CLIENTS.length / 2);
  const row1 = CLIENTS.slice(0, half);
  const row2 = CLIENTS.slice(half);

  const MarqueeRow = ({ items, direction = 1 }) => {
    const doubled = [...items, ...items];

    return (
      <div className="relative overflow-hidden">
        {/* fade edges — on the row wrapper itself */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-24 z-10 bg-gradient-to-r from-bg to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-24 z-10 bg-gradient-to-l from-bg to-transparent" />

        <motion.div
          className="flex gap-2 sm:gap-3 w-max"
          animate={
            shouldReduce
              ? {}
              : {
                  x: direction === 1 ? ['0%', '-50%'] : ['-50%', '0%'],
                }
          }
          transition={{
            duration: items.length * 6,
            ease: 'linear',
            repeat: Infinity,
            repeatType: 'loop',
          }}
        >
          {doubled.map((client, i) => (
            <div
              key={`${client.id}-${i}`}
              className="flex items-center gap-2 sm:gap-2.5 px-3 py-2 sm:px-4 sm:py-2.5 rounded-lg sm:rounded-xl border border-border bg-bg select-none shrink-0"
            >
              <div className="w-5 h-5 sm:w-6 sm:h-6 rounded sm:rounded-md bg-accent/10 flex items-center justify-center shrink-0">
                <span className="text-[9px] sm:text-[10px] font-bold text-accent leading-none">
                  {client.abbr.slice(0, 1)}
                </span>
              </div>
              <span className="text-[11px] sm:text-xs font-medium text-text-secondary whitespace-nowrap">
                {client.name}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    );
  };

  return (
    <section className="relative section-padding-sm bg-bg border-t border-border overflow-hidden">
      <div className="container-xl">
        <div className="flex items-center gap-2.5 mb-6 sm:mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
          <p className="text-[10px] sm:text-[11px] font-semibold tracking-widest uppercase text-text-secondary">
            Trusted by 25+ companies across India
          </p>
        </div>

        <div className="flex flex-col gap-2 sm:gap-3">
          <MarqueeRow items={row1} direction={1} />
          <MarqueeRow items={row2} direction={-1} />
        </div>
      </div>
    </section>
  );

  // return (
  //   <section className="relative section-padding-sm bg-bg border-t border-border overflow-hidden">
  //     <div className="container-xl">
  //       <div className="flex items-center gap-2.5 mb-6 sm:mb-8">
  //         <span className="w-1.5 h-1.5 rounded-full bg-accent shrink-0" />
  //         <p className="text-[10px] sm:text-[11px] font-semibold tracking-widest uppercase text-text-secondary">
  //           Trusted by 200+ companies across India
  //         </p>
  //       </div>

  //       {/* on mobile show only 1 row, both rows on sm+ */}
  //       <div className="flex flex-col gap-2 sm:gap-3">
  //         <MarqueeRow items={row1} direction={1} />
  //         <div className="hidden sm:block">
  //           <MarqueeRow items={row2} direction={-1} />
  //         </div>
  //       </div>
  //     </div>

  //     {/* narrower fade on mobile, wider on desktop */}
  //     <div className="pointer-events-none absolute inset-y-0 left-0 w-12 sm:w-24 bg-gradient-to-r from-bg to-transparent" />
  //     <div className="pointer-events-none absolute inset-y-0 right-0 w-12 sm:w-24 bg-gradient-to-l from-bg to-transparent" />
  //   </section>
  // );
}

export default function HomePage() {
  return (
    <>
      <SEOHead {...SEO.home} />
      <Hero />
      <RepairShowcase />
      <ServicesGrid />
      <WhyUs />
      <Industries />
      <TechExpertise />
      <ClientLogos />
      <CTABanner />
    </>
  );
}
