import { useState, useMemo } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { CLIENTS, INDUSTRIES } from '../../constants/clients';

/* ─── helpers ─── */
const DynamicIcon = ({ name, size = 20, className = '' }) => {
  const Ic = LucideIcons[name];
  return Ic ? (
    <Ic size={size} className={className} />
  ) : (
    <LucideIcons.HelpCircle size={size} className={className} />
  );
};

/* ─── component ─── */
export default function ClientShowcase() {
  const shouldReduce = useReducedMotion();
  const [activeIdx, setActiveIdx] = useState(0);

  const activeIndustry = INDUSTRIES[activeIdx];

  /* clients belonging to the active vertical */
  const partners = useMemo(
    () => CLIENTS.filter((c) => c.industry === activeIndustry.name),
    [activeIndustry.name],
  );

  /* motion tokens */
  const fast = shouldReduce ? { duration: 0 } : { duration: 0.35, ease: [0.22, 1, 0.36, 1] };
  const stagger = shouldReduce ? 0 : 0.04;

  return (
    <div className="grid lg:grid-cols-[280px_1fr] gap-6">
      {/* ───────── LEFT: Vertical Tab Selector ───────── */}
      <nav className="flex lg:flex-col gap-2 overflow-x-auto lg:overflow-x-visible pb-2 lg:pb-0 scrollbar-hide">
        {INDUSTRIES.map((ind, i) => {
          const isActive = i === activeIdx;
          return (
            <button
              key={ind.name}
              onClick={() => setActiveIdx(i)}
              className={`
                group relative flex items-center gap-3 px-4 py-3 rounded-xl text-left
                transition-all duration-200 shrink-0 border
                ${
                  isActive
                    ? 'bg-accent/10 border-accent/30 shadow-sm'
                    : 'bg-bg-subtle border-border hover:border-accent/20 hover:bg-bg'
                }
              `}
            >
              {/* active indicator bar (desktop only) */}
              {isActive && (
                <motion.div
                  layoutId="activeTabIndicator"
                  className="absolute left-0 top-3 bottom-3 w-[3px] rounded-full bg-accent hidden lg:block"
                  transition={fast}
                />
              )}

              <div
                className={`
                  w-9 h-9 rounded-lg flex items-center justify-center shrink-0
                  transition-colors duration-200
                  ${isActive ? 'bg-accent/15 text-accent' : 'bg-bg text-text-tertiary group-hover:text-accent/70'}
                `}
              >
                <DynamicIcon name={ind.icon} size={16} />
              </div>

              <span
                className={`
                  text-xs font-semibold whitespace-nowrap transition-colors duration-200
                  ${isActive ? 'text-accent' : 'text-text-secondary group-hover:text-text-primary'}
                `}
              >
                {ind.name}
              </span>
            </button>
          );
        })}
      </nav>

      {/* ───────── RIGHT: Details Pane ───────── */}
      <div className="relative min-h-[420px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIdx}
            initial={shouldReduce ? {} : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduce ? {} : { opacity: 0, y: -8 }}
            transition={fast}
            className="bg-bg border border-border rounded-2xl overflow-hidden"
          >
            {/* ── Header strip ── */}
            <div className="relative px-6 pt-6 pb-5 border-b border-border bg-bg-subtle/50">
              {/* decorative gradient */}
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent" />

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-accent/10 flex items-center justify-center">
                    <DynamicIcon name={activeIndustry.icon} size={20} className="text-accent" />
                  </div>
                  <div>
                    <h3 className="font-headings font-bold text-text-primary text-base leading-tight">
                      {activeIndustry.name}
                    </h3>
                    <p className="text-[11px] text-text-tertiary mt-0.5">
                      {partners.length} trusted partner{partners.length !== 1 ? 's' : ''}
                    </p>
                  </div>
                </div>

                {/* KPI badge */}
                <div className="flex items-center gap-2.5 bg-bg border border-accent/20 rounded-xl px-4 py-2.5 shrink-0">
                  <LucideIcons.TrendingUp size={14} className="text-accent" />
                  <div className="flex flex-col">
                    <span className="text-[10px] text-text-tertiary font-medium uppercase tracking-wider leading-none">
                      {activeIndustry.kpi.label}
                    </span>
                    <span className="text-sm font-bold font-headings text-accent leading-tight mt-0.5">
                      {activeIndustry.kpi.value}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* ── Body ── */}
            <div className="p-6 space-y-6">
              {/* Specialized Solutions */}
              <div>
                <p className="text-[10px] font-semibold tracking-widest uppercase text-text-tertiary mb-3">
                  Specialized Solutions
                </p>
                <motion.ul
                  className="grid sm:grid-cols-2 gap-2"
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: {},
                    visible: { transition: { staggerChildren: stagger } },
                  }}
                >
                  {activeIndustry.services.map((svc) => (
                    <motion.li
                      key={svc}
                      variants={{
                        hidden: { opacity: 0, x: -8 },
                        visible: { opacity: 1, x: 0, transition: fast },
                      }}
                      className="flex items-start gap-2 group/svc"
                    >
                      <LucideIcons.CheckCircle2
                        size={14}
                        strokeWidth={1.5}
                        className="text-accent mt-0.5 shrink-0"
                      />
                      <span className="text-sm text-text-secondary leading-snug group-hover/svc:text-text-primary transition-colors duration-150">
                        {svc}
                      </span>
                    </motion.li>
                  ))}
                </motion.ul>
              </div>

              {/* divider */}
              <div className="h-px bg-border" />

              {/* Partner Chips */}
              <div>
                <p className="text-[10px] font-semibold tracking-widest uppercase text-text-tertiary mb-3">
                  Trusted Partners
                </p>
                <motion.div
                  className="flex flex-wrap gap-2"
                  initial="hidden"
                  animate="visible"
                  variants={{
                    hidden: {},
                    visible: { transition: { staggerChildren: stagger } },
                  }}
                >
                  {partners.map((p) => (
                    <motion.div
                      key={p.id}
                      variants={{
                        hidden: { opacity: 0, scale: 0.9 },
                        visible: { opacity: 1, scale: 1, transition: fast },
                      }}
                      whileHover={
                        shouldReduce
                          ? {}
                          : { y: -2, transition: { duration: 0.15 } }
                      }
                      className="group/chip flex items-center gap-2 bg-bg-subtle border border-border rounded-xl px-3 py-2 hover:border-accent/30 hover:bg-accent/5 transition-colors duration-200 cursor-default"
                    >
                      {/* letter badge */}
                      <div className="w-7 h-7 rounded-lg bg-accent/10 flex items-center justify-center shrink-0 group-hover/chip:bg-accent/20 transition-colors duration-200">
                        <span className="text-[11px] font-bold font-headings text-accent">
                          {p.abbr.slice(0, 2)}
                        </span>
                      </div>
                      <span className="text-xs font-medium text-text-secondary group-hover/chip:text-text-primary transition-colors duration-200 whitespace-nowrap">
                        {p.name}
                      </span>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
