import { motion, useReducedMotion } from 'framer-motion';

const EASE = [0.22, 1, 0.36, 1];

export default function SectionHeader({ tag, title, subtitle, center = false, light = false }) {
  const reduce = useReducedMotion();

  const container = {
    hidden: {},
    visible: { transition: { staggerChildren: reduce ? 0 : 0.1 } },
  };

  const fadeUp = {
    hidden: { opacity: reduce ? 1 : 0, y: reduce ? 0 : 16 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: reduce ? 0 : 0.7, ease: EASE },
    },
  };

  // The short rule beside the eyebrow draws in once
  const rule = reduce
    ? {}
    : {
        hidden: { scaleX: 0 },
        visible: { scaleX: 1, transition: { duration: 0.8, delay: 0.15, ease: EASE } },
      };

  const tagColor = light ? 'text-white/80' : 'text-secondary';

  return (
    <motion.div
      variants={container}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-60px' }}
      className={`max-w-2xl mb-14 lg:mb-16 ${center ? 'mx-auto text-center' : ''}`}
    >
      {tag && (
        <motion.div
          variants={fadeUp}
          className={`flex items-center gap-3 mb-4 ${center ? 'justify-center' : ''} ${tagColor}`}
        >
          <motion.span
            aria-hidden="true"
            variants={rule}
            className="h-px w-8 origin-left bg-current opacity-60"
          />
          <span className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.18em]">
            {tag}
          </span>
          {center && (
            <motion.span
              aria-hidden="true"
              variants={rule}
              className="h-px w-8 origin-right bg-current opacity-60"
            />
          )}
        </motion.div>
      )}

      <motion.h2
        variants={fadeUp}
        className={`font-headings text-[1.75rem] sm:text-3xl lg:text-[2.5rem] font-bold leading-[1.15] tracking-[-0.02em] text-balance ${
          light ? 'text-white' : 'text-text-primary'
        }`}
      >
        {title}
      </motion.h2>

      {subtitle && (
        <motion.p
          variants={fadeUp}
          className={`mt-4 max-w-[52ch] text-[0.9375rem] sm:text-base leading-[1.7] text-pretty ${
            center ? 'mx-auto' : ''
          } ${light ? 'text-white/70' : 'text-text-secondary'}`}
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
