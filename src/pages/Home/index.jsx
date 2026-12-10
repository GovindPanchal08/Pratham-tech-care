import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useReducedMotion,
  useMotionValue,
  useSpring,
  useMotionTemplate,
  animate,
  useInView,
} from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import * as LucideIcons from 'lucide-react';
import SEOHead from '../../components/common/SEOHead';
import SectionHeader from '../../components/common/SectionHeader';
import CTABanner from '../../components/sections/CTABanner';
import { SEO } from '../../constants/seo';
import { SERVICES } from '../../constants/services';
import { CLIENTS, INDUSTRIES } from '../../constants/clients';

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

const HERO_STATS = [
  { value: 75, suffix: '+', decimals: 0, label: 'Projects' },
  { value: 10, suffix: '+', decimals: 0, label: "Years of Director's Experience" },
  { value: 99.9, suffix: '%', decimals: 1, label: 'Uptime' },
  { value: 25, suffix: '+', decimals: 0, label: 'Clients' },
];

const HERO_EASE = [0.16, 1, 0.3, 1];

// Ordered sequence: headline -> subtext -> buttons -> stats -> counters
const T = {
  headlineStart: 0.1,
  headlineStep: 0.07,
  headlineDuration: 0.7,
  subStart: 0.5,
  subStep: 0.015,
  buttons: 1.0,
  stats: 1.2,
  counters: 1.2,
};

function AnimatedCounter({ value, suffix = '', decimals = 0, reduce }) {
  const [display, setDisplay] = useState((0).toFixed(decimals));

  useEffect(() => {
    if (reduce) return;

    const controls = animate(0, value, {
      duration: 1.6,
      delay: T.counters,
      ease: HERO_EASE,
      onUpdate: (latest) => {
        setDisplay(latest.toFixed(decimals));
      },
    });

    return () => controls.stop();
  }, [value, decimals, reduce]);

  return (
    <span className="tabular-nums inline-flex items-baseline">
      <span>{reduce ? value.toFixed(decimals) : display}</span>
      {suffix && <span className="text-accent font-bold ml-0.5">{suffix}</span>}
    </span>
  );
}

function AnimatedHeadline({ reduce }) {
  const words = ['Empowering', 'Businesses', 'Through', 'Reliable', 'IT', 'Solutions'];
  const ACCENT_FROM = 4; // "IT Solutions." in accent colour

  const wordVariants = {
    hidden: { y: reduce ? 0 : '110%', opacity: reduce ? 1 : 0 },
    visible: (i) => ({
      y: 0,
      opacity: 1,
      transition: {
        duration: reduce ? 0 : T.headlineDuration,
        delay: reduce ? 0 : T.headlineStart + i * T.headlineStep,
        ease: HERO_EASE,
      },
    }),
  };

  return (
    <h1 className="font-headings text-3xl sm:text-5xl lg:text-[3.5rem] font-extrabold text-text-primary tracking-tight leading-[1.08] mb-6 text-balance">
      {words.map((word, idx) => {
        const isLast = idx === words.length - 1;
        return (
          <span
            key={word}
            className={`inline-block overflow-hidden align-bottom pb-1 -mb-1 ${isLast ? '' : 'mr-[0.26em]'}`}
          >
            <motion.span
              className={`inline-block will-change-transform ${idx >= ACCENT_FROM ? 'text-accent' : ''}`}
              custom={idx}
              variants={wordVariants}
              initial="hidden"
              animate="visible"
            >
              {word}
              {isLast && '.'}
            </motion.span>
          </span>
        );
      })}
    </h1>
  );
}

function WordReveal({ text, reduce, className }) {
  if (reduce) return <p className={className}>{text}</p>;

  const words = text.split(' ');

  return (
    <p className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((word, i) => (
          <motion.span
            key={i}
            className={`inline-block will-change-transform ${i < words.length - 1 ? 'mr-[0.28em]' : ''}`}
            initial={{ opacity: 0, y: 10, filter: 'blur(6px)' }}
            animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            transition={{
              duration: 0.6,
              delay: T.subStart + i * T.subStep,
              ease: HERO_EASE,
            }}
          >
            {word}
          </motion.span>
        ))}
      </span>
    </p>
  );
}

function Hero() {
  const shouldReduce = useReducedMotion();
  const sectionRef = useRef(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 60, damping: 26, mass: 1 });
  const smoothY = useSpring(mouseY, { stiffness: 60, damping: 26, mass: 1 });
  const [isHovered, setIsHovered] = useState(false);

  // Softer than before: one quiet glow instead of a stacked multi-colour wash
  const spotlightGradient = useMotionTemplate`radial-gradient(640px circle at ${smoothX}px ${smoothY}px, rgb(var(--color-accent) / 0.09) 0%, rgb(var(--color-accent) / 0.03) 40%, transparent 75%)`;

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set(rect.width / 2);
    mouseY.set(rect.height / 2);
  }, [mouseX, mouseY]);

  const handleMouseMove = (e) => {
    if (shouldReduce || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    mouseX.set(e.clientX - rect.left);
    mouseY.set(e.clientY - rect.top);
  };

  // Used by buttons and stats; each gets its own start time
  const fadeUp = (delay) => ({
    initial: { opacity: 0, y: shouldReduce ? 0 : 16 },
    animate: { opacity: 1, y: 0 },
    transition: {
      duration: shouldReduce ? 0 : 0.7,
      delay: shouldReduce ? 0 : delay,
      ease: HERO_EASE,
    },
  });

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="relative bg-bg py-16 sm:py-20 lg:py-24 overflow-hidden border-b border-border/60"
    >
      {/* Ambient base gradient: single, faint, top-weighted */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 0%, rgb(var(--color-accent) / 0.06), transparent 70%)',
        }}
      />

      {/* Interactive mouse-following glow */}
      {!shouldReduce && (
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: isHovered ? 1 : 0.3 }}
          transition={{ duration: 1.2, ease: HERO_EASE }}
          style={{ background: spotlightGradient }}
        />
      )}

      <div className="relative container-xl">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
          <AnimatedHeadline reduce={shouldReduce} />

          <div className="w-full flex flex-col items-center">
            {/* Subtext: word by word */}
            <WordReveal
              reduce={shouldReduce}
              className="text-sm sm:text-base lg:text-lg text-text-secondary leading-relaxed max-w-2xl mb-8 sm:mb-10 font-sans text-balance"
              text="Helping organizations stay connected, secure, and productive through dependable technology services and expert technical support. We take the complexity out of IT, so businesses can focus on what matters most — growth and success."
            />

            {/* Buttons */}
            <motion.div
              {...fadeUp(T.buttons)}
              className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-4 w-full sm:w-auto mb-12 sm:mb-14"
            >
              <Link
                to="/contact"
                className="btn-primary rounded-full w-full sm:w-auto justify-center shadow-sm"
              >
                Get a Free Consultation
                <ArrowRight size={16} />
              </Link>
              <Link
                to="/services"
                className="btn-secondary text-secondary bg-secondar border-secondary/60 hover:bg-secondary/15 rounded-full w-full sm:w-auto justify-center"
              >
                Explore Services
              </Link>
            </motion.div>

            {/* Stats Row */}
            <motion.div
              {...fadeUp(T.stats)}
              className="w-full max-w-3xl grid grid-cols-2 sm:grid-cols-4 gap-y-8 pt-2 sm:divide-x sm:divide-border/70"
            >
              {HERO_STATS.map((stat) => (
                <div
                  key={stat.label}
                  className="flex flex-col items-center text-center px-4 odd:border-r odd:border-border/60 sm:odd:border-r-0"
                >
                  <div className="font-headings text-3xl sm:text-4xl lg:text-[2.65rem] font-bold text-text-primary tracking-tight leading-none">
                    <AnimatedCounter
                      value={stat.value}
                      suffix={stat.suffix}
                      decimals={stat.decimals}
                      reduce={shouldReduce}
                    />
                  </div>
                  <div className="text-xs sm:text-[13px] font-medium text-text-secondary mt-2 leading-snug max-w-[16ch]">
                    {stat.label}
                  </div>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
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
        staggerChildren: shouldReduce ? 0 : 0.07,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.4, ease: 'easeOut' } },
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
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {SERVICES.map((service) => (
            <motion.div key={service.id} variants={itemVariants}>
              <Link to={service.path} className="card-hover flex flex-col h-full p-6 lg:p-7">
                <div className="w-10 h-10 rounded-md bg-accent-subtle text-accent flex items-center justify-center mb-5">
                  <DynamicIcon name={service.icon} />
                </div>
                <h3 className="font-headings font-semibold text-text-primary text-lg mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-text-secondary leading-relaxed flex-1 mb-4">
                  {service.shortDesc}
                </p>
                <div className="inline-flex items-center gap-1 text-xs font-semibold text-accent">
                  Learn more <ArrowRight size={14} strokeWidth={1.5} className="ml-0.5" />
                </div>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

const HIGHLIGHTS = ['professional', 'decade', 'industry experience'];
const HL_EASE = [0.22, 1, 0.36, 1];

// Accent phrase, in three beats once the lead has appeared:
// 1) a soft marker sweeps in behind the word
// 2) the accent colour wipes across the letters
// 3) a hand-drawn underline strokes in beneath
// Hover deepens the marker and thickens the stroke.
function Highlight({ children, order, reduce }) {
  const start = 0.6 + order * 0.45;

  const marker = reduce
    ? {}
    : {
        hidden: { scaleX: 0 },
        visible: { scaleX: 1, transition: { duration: 0.8, delay: start, ease: HL_EASE } },
      };

  const wipe = reduce
    ? {}
    : {
        hidden: { clipPath: 'inset(0 100% 0 0)' },
        visible: {
          clipPath: 'inset(0 0% 0 0)',
          transition: { duration: 0.8, delay: start + 0.05, ease: HL_EASE },
        },
      };

  const stroke = reduce
    ? {}
    : {
        hidden: { pathLength: 0, opacity: 0 },
        visible: {
          pathLength: 1,
          opacity: 1,
          transition: {
            pathLength: { duration: 0.9, delay: start + 0.45, ease: HL_EASE },
            opacity: { duration: 0.01, delay: start + 0.45 },
          },
        },
      };

  return (
    <span className="group relative inline-block isolate cursor-default">
      <motion.span
        aria-hidden="true"
        variants={marker}
        className="absolute -inset-x-[0.1em] inset-y-[0.06em] -z-10 origin-left rounded-[0.18em] bg-accent/10 transition-colors duration-300 group-hover:bg-accent/20"
      />

      {/* base text keeps the heading colour; accent copy wipes over it */}
      <span className="relative">{children}</span>
      <motion.span aria-hidden="true" variants={wipe} className="absolute inset-0 text-accent">
        {children}
      </motion.span>

      <svg
        aria-hidden="true"
        viewBox="0 0 100 10"
        preserveAspectRatio="none"
        className="pointer-events-none absolute left-0 -bottom-[0.2em] h-[0.3em] w-full overflow-visible text-accent"
      >
        <motion.path
          d="M1 6 C 18 1, 36 9, 56 4 S 86 3, 99 5"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          variants={stroke}
          className="transition-[stroke-width] duration-300 group-hover:[stroke-width:4px]"
        />
      </svg>
    </span>
  );
}

function WhyUs() {
  const shouldReduce = useReducedMotion();

  const [lead, ...support] = [
    'Led by professional with over a decade of industry experience.',
    'We combine practical expertise and a customer-first approach to deliver reliable technology solutions.',
    'From day-to-day technical support to complete IT infrastructure projects, we help businesses operate smoothly, securely, and efficiently.',
  ];

  const ease = [0.22, 1, 0.36, 1];

  const leadParts = lead.split(new RegExp(`(${HIGHLIGHTS.join('|')})`, 'g'));
  let hlOrder = -1;

  const leadVariant = shouldReduce
    ? {}
    : {
        hidden: { opacity: 0, y: 16 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease } },
      };

  // Divider line draws left to right as each point appears
  const ruleVariant = shouldReduce
    ? {}
    : {
        hidden: { scaleX: 0 },
        visible: { scaleX: 1, transition: { duration: 1.1, delay: 0.1, ease } },
      };

  const supportVariant = shouldReduce
    ? {}
    : {
        hidden: { opacity: 0 },
        visible: { opacity: 1, transition: { duration: 0.8, ease } },
      };

  return (
    <section className="section-padding bg-bg-subtle border-y border-border overflow-hidden">
      <div className="container-xl">
        <SectionHeader tag="Why Pratham Tech Care" title="Reliable Technology. Trusted Support." />

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16">
          {/* marker */}
          <div className="lg:col-span-3">
            <div className="lg:sticky lg:top-32 flex lg:flex-col items-start gap-4">
              <motion.div
                initial={shouldReduce ? false : { opacity: 0, scale: 0.6, rotate: -18 }}
                whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.9, ease }}
                whileHover={shouldReduce ? undefined : { rotate: 8, scale: 1.1 }}
                className="cursor-default"
              >
                <DynamicIcon name="Quote" size={36} className="text-accent" strokeWidth={1.25} />
              </motion.div>
              <p className="text-sm text-text-tertiary leading-relaxed max-w-[200px]">
                A short statement on how we approach every engagement.
              </p>
            </div>
          </div>

          {/* statement — plays once */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-100px' }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: shouldReduce ? 0 : 0.2 } },
            }}
            className="lg:col-span-9"
          >
            <motion.p
              variants={leadVariant}
              className="font-headings font-medium text-text-primary text-[1.75rem] sm:text-4xl lg:text-5xl leading-[1.15] tracking-[-0.02em] max-w-[22ch] sm:max-w-[26ch] lg:max-w-[24ch] text-balance"
            >
              {leadParts.map((part, i) => {
                if (!HIGHLIGHTS.includes(part)) return part;
                hlOrder += 1;
                return (
                  <Highlight key={i} order={hlOrder} reduce={shouldReduce}>
                    {part}
                  </Highlight>
                );
              })}
            </motion.p>

            <div className="mt-12 lg:mt-20 grid md:grid-cols-2 gap-x-12 lg:gap-x-16 gap-y-8 max-w-3xl">
              {support.map((text, i) => (
                <motion.div key={i} variants={supportVariant} className="group relative pt-5">
                  <motion.span
                    aria-hidden="true"
                    variants={ruleVariant}
                    className="absolute top-0 left-0 h-px w-full origin-left bg-text-primary/15 transition-colors duration-300 group-hover:bg-accent"
                  />
                  <p className="text-base text-text-secondary leading-[1.7] transition-colors duration-300 group-hover:text-text-primary">
                    {text}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
const EASE = [0.22, 1, 0.36, 1];

// Timing for the one-time "hover wave" that runs on first view (desktop)
const WAVE = {
  delay: 0.5, // seconds after the section scrolls into view
  step: 0.09, // seconds between one pill lighting up and the next
  hold: 650, // ms each pill stays in its hover look
};

// A pill is `data-active` when either the load wave reaches it (desktop)
// or it sits in the centre band of the screen (touch / small screens).
function IndustryChip({ industry, variants, active, scrollMode, reduce }) {
  const ref = useRef(null);
  // Narrow band around the middle of the viewport, so it reads like a moving highlight
  const inBand = useInView(ref, { margin: '-42% 0px -42% 0px' });

  const isActive = reduce ? false : scrollMode ? inBand : active;

  return (
    <motion.li
      ref={ref}
      variants={variants}
      data-active={isActive ? 'true' : 'false'}
      whileHover={
        reduce ? undefined : { y: -2, transition: { type: 'spring', stiffness: 400, damping: 26 } }
      }
      whileTap={reduce ? undefined : { scale: 0.97 }}
      className="group relative isolate inline-flex items-center gap-2 overflow-hidden rounded-full border border-border bg-bg px-4 py-2 cursor-default transition-[border-color,box-shadow,translate] duration-300 hover:border-accent/50 hover:shadow-[0_8px_20px_-10px_rgb(var(--color-accent)/0.45)] data-[active=true]:border-accent/50 data-[active=true]:shadow-[0_8px_20px_-10px_rgb(var(--color-accent)/0.45)] data-[active=true]:[translate:0_-2px]"
    >
      {/* soft fill sweeps in from the left */}
      <span
        aria-hidden="true"
        className="absolute inset-0 -z-10 origin-left scale-x-0 bg-accent/[0.07] transition-transform duration-300 ease-out group-hover:scale-x-100 group-data-[active=true]:scale-x-100"
      />

      <DynamicIcon
        name={industry.icon}
        size={14}
        className="text-text-tertiary transition-all duration-300 group-hover:-rotate-6 group-hover:scale-110 group-hover:text-accent group-data-[active=true]:-rotate-6 group-data-[active=true]:scale-110 group-data-[active=true]:text-accent"
      />
      <span className="text-sm font-medium text-text-secondary transition-colors duration-300 group-hover:text-text-primary group-data-[active=true]:text-text-primary">
        {industry.name}
      </span>
    </motion.li>
  );
}

function Industries() {
  const shouldReduce = useReducedMotion();
  const listRef = useRef(null);
  const inView = useInView(listRef, { once: true, margin: '-80px' });

  // Touch devices and small screens can't hover, so they get the scroll-driven version
  const [scrollMode, setScrollMode] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(hover: none), (max-width: 767px)');
    const update = () => setScrollMode(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  // Desktop: on first view, light each pill up in order, start to end, once
  const [waveActive, setWaveActive] = useState(() => INDUSTRIES.map(() => false));
  useEffect(() => {
    if (!inView || scrollMode || shouldReduce) return;

    const timers = [];
    INDUSTRIES.forEach((_, i) => {
      const on = (WAVE.delay + i * WAVE.step) * 1000;
      timers.push(
        setTimeout(() => {
          setWaveActive((prev) => prev.map((v, idx) => (idx === i ? true : v)));
        }, on)
      );
      timers.push(
        setTimeout(() => {
          setWaveActive((prev) => prev.map((v, idx) => (idx === i ? false : v)));
        }, on + WAVE.hold)
      );
    });

    return () => timers.forEach(clearTimeout);
  }, [inView, scrollMode, shouldReduce]);

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: shouldReduce ? 0 : 0.05 } },
  };

  const item = shouldReduce
    ? {}
    : {
        hidden: { opacity: 0, y: 12, scale: 0.96 },
        visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: EASE } },
      };

  return (
    <section className="section-padding bg-bg">
      <div className="container-xl">
        <SectionHeader
          tag="Industries We Serve"
          title="Deep Expertise Across Verticals"
          subtitle="Our solutions are tailored to the unique compliance, security, and operational requirements of each industry."
        />

        <motion.ul
          ref={listRef}
          variants={container}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="flex flex-wrap gap-2.5 max-w-4xl"
        >
          {INDUSTRIES.map((industry, i) => (
            <IndustryChip
              key={industry.name}
              industry={industry}
              variants={item}
              active={waveActive[i]}
              scrollMode={scrollMode}
              reduce={shouldReduce}
            />
          ))}
        </motion.ul>
      </div>
    </section>
  );
}
const STEP_EASE = [0.16, 1, 0.3, 1];

// One process step. On desktop it reacts to real hover exactly as before.
// On touch / small screens it plays the same hover state while the step
// sits in the middle of the screen, so scrolling "hovers" each step in turn.
function ProcessStepItem({ step, itemVariants, numberVariants, scrollMode, reduce }) {
  const ref = useRef(null);
  const inBand = useInView(ref, { margin: '-40% 0px -40% 0px' });
  const active = scrollMode && !reduce && inBand;

  return (
    <motion.div ref={ref} variants={itemVariants}>
      <motion.div
        initial="rest"
        animate={active ? 'hover' : 'rest'}
        whileHover="hover"
        data-active={active ? 'true' : 'false'}
        className="group flex flex-row items-start gap-5 text-left sm:flex-col sm:items-center sm:gap-0 sm:text-center cursor-default"
      >
        {/* Oversized half-cropped number matching reference */}
        <div className="w-14 shrink-0 sm:w-auto flex items-start justify-start sm:justify-center sm:h-14 lg:h-[4.25rem] sm:overflow-hidden sm:mb-4 select-none">
          <motion.div variants={numberVariants} className="will-change-transform">
            <motion.span
              variants={{
                rest: { y: 0, scale: 1 },
                hover: {
                  y: reduce ? 0 : -4,
                  scale: reduce ? 1 : 1.04,
                },
              }}
              transition={{ duration: 0.45, ease: STEP_EASE }}
              className="inline-block font-headings font-extrabold text-[3rem] sm:text-[5rem] lg:text-[5.75rem] leading-[0.88] tracking-tighter text-text-secondary/20 group-hover:text-accent group-data-[active=true]:text-accent transition-colors duration-500 ease-out"
            >
              {step.step}
            </motion.span>
          </motion.div>
        </div>

        <div className="min-w-0 flex flex-col items-start sm:items-center">
          {/* Title with underline sweep */}
          <h3 className="relative inline-block font-headings font-bold text-text-primary text-base sm:text-lg leading-snug mb-2 group-hover:text-accent group-data-[active=true]:text-accent transition-colors duration-500 ease-out">
            {step.title}
            <motion.span
              variants={{
                rest: { scaleX: 0 },
                hover: { scaleX: reduce ? 0 : 1 },
              }}
              transition={{ duration: 0.45, ease: STEP_EASE }}
              style={{ originX: 0 }}
              className="absolute -bottom-0.5 left-0 right-0 h-[1.5px] bg-accent"
            />
          </h3>

          <motion.p
            variants={{
              rest: { y: 0 },
              hover: { y: reduce ? 0 : -2 },
            }}
            transition={{ duration: 0.4, ease: STEP_EASE }}
            className="text-xs sm:text-sm text-text-secondary leading-relaxed max-w-[34ch] sm:max-w-[28ch]"
          >
            {step.desc}
          </motion.p>
        </div>
      </motion.div>
    </motion.div>
  );
}

function TechExpertise() {
  const shouldReduce = useReducedMotion();

  // Touch devices and small screens can't hover, so they get the scroll-driven version
  const [scrollMode, setScrollMode] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia('(hover: none), (max-width: 767px)');
    const update = () => setScrollMode(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: shouldReduce ? 0 : 0.14,
        delayChildren: shouldReduce ? 0 : 0.08,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: shouldReduce ? 0 : 12 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduce ? 0 : 0.9, ease: STEP_EASE },
    },
  };

  const numberVariants = {
    hidden: { opacity: 0, y: shouldReduce ? 0 : '35%' },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: shouldReduce ? 0 : 1.05, ease: STEP_EASE },
    },
  };

  return (
    <section className="section-padding bg-bg-subtle border-t border-border overflow-hidden">
      <div className="container-xl">
        <SectionHeader
          tag="Our Process"
          title="How We Work With You"
          subtitle="A simple, transparent engagement model — from understanding your needs to keeping you supported long-term."
        />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-8 mt-4 sm:mt-8"
        >
          {PROCESS.map((step) => (
            <ProcessStepItem
              key={step.step}
              step={step}
              itemVariants={itemVariants}
              numberVariants={numberVariants}
              scrollMode={scrollMode}
              reduce={shouldReduce}
            />
          ))}
        </motion.div>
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
      <ServicesGrid />
      <WhyUs />
      <Industries />
      <TechExpertise />
      <ClientLogos />
      <CTABanner />
    </>
  );
}
