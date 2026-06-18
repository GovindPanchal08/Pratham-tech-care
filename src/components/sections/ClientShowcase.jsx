import { useState, useMemo } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import * as LucideIcons from 'lucide-react';
import { CLIENTS, INDUSTRIES } from '../../constants/clients';

/* ─── helpers ─── */
const DynamicIcon = ({ name, size = 18, className = '' }) => {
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
    [activeIndustry.name]
  );

  /* motion tokens */
  const fast = shouldReduce ? { duration: 0 } : { duration: 0.25, ease: [0.25, 1, 0.5, 1] };
  const stagger = shouldReduce ? 0 : 0.03;

  return (
    <div className="grid lg:grid-cols-[260px_1fr] gap-8 items-start">
      {/* ───────── LEFT: Vertical Tab Selector ───────── */}
      <nav className="flex lg:flex-col gap-1 overflow-x-auto lg:overflow-x-visible pb-3 lg:pb-0 scrollbar-none snap-x snap-mandatory">
        {INDUSTRIES.map((ind, i) => {
          const isActive = i === activeIdx;
          return (
            <button
              key={ind.name}
              onClick={() => setActiveIdx(i)}
              className={`
                group relative flex items-center gap-3.5 px-4 py-3 rounded-xl text-left
                transition-colors duration-200 shrink-0 snap-align-start select-none
                ${isActive ? 'text-accent' : 'text-text-secondary hover:text-text-primary'}
              `}
            >
              {/* Active Tab Background Pill - Fluid Layout Transition */}
              {isActive && (
                <motion.div
                  layoutId="activeTabIndicator"
                  className="absolute inset-0 bg-accent/[0.06] border border-accent/20 rounded-xl z-0"
                  transition={fast}
                />
              )}

              <div
                className={`
                  relative z-10 w-8 h-8 rounded-lg flex items-center justify-center shrink-0
                  transition-colors duration-200
                  ${isActive ? 'bg-accent/10 text-accent' : 'bg-bg-subtle border border-border text-text-secondary/70 group-hover:border-text-primary/10 group-hover:text-text-primary'}
                `}
              >
                <DynamicIcon name={ind.icon} size={15} />
              </div>

              <span className="relative z-10 text-xs font-semibold tracking-wide whitespace-nowrap">
                {ind.name}
              </span>
            </button>
          );
        })}
      </nav>

      {/* ───────── RIGHT: Details Pane ───────── */}
      <div className="relative min-h-[440px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeIdx}
            initial={shouldReduce ? {} : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={shouldReduce ? {} : { opacity: 0, y: -4 }}
            transition={fast}
            className="bg-bg border border-text-primary/10 rounded-2xl shadow-sm overflow-hidden"
          >
            {/* ── Header strip ── */}
            <div className="px-6 py-6 border-b border-text-primary/5 bg-text-primary/[0.01]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3.5">
                  <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center border border-accent/10">
                    <DynamicIcon name={activeIndustry.icon} size={20} className="text-accent" />
                  </div>
                  <div>
                    <h3 className="font-headings font-bold text-text-primary text-base tracking-tight leading-none">
                      {activeIndustry.name}
                    </h3>
                    <p className="text-xs text-text-secondary/70 mt-1.5 font-medium">
                      {partners.length} {partners.length === 1 ? 'Partner' : 'Partners'} Portfolio
                    </p>
                  </div>
                </div>

                {/* KPI badge — Professional minimal alignment */}
                <div className="flex items-center gap-3 bg-bg border border-text-primary/10 rounded-xl px-4 py-2.5 sm:self-center self-start shadow-sm">
                  <LucideIcons.TrendingUp size={14} className="text-accent/80" />
                  <div className="flex flex-col">
                    <span className="text-[9px] font-mono font-bold uppercase tracking-[0.12em] text-text-secondary/60 leading-none">
                      {activeIndustry.kpi.label}
                    </span>
                    <span className="text-sm font-bold font-headings text-text-primary mt-1 leading-none">
                      {activeIndustry.kpi.value}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* ── Body ── */}
            <div className="p-6 space-y-8">
              {/* Specialized Solutions */}
              <div>
                <p className="text-[10px] font-mono font-bold tracking-[0.15em] uppercase text-text-secondary/50 mb-4">
                  Specialized Solutions
                </p>
                <motion.ul
                  className="grid sm:grid-cols-2 gap-3"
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
                        hidden: { opacity: 0, x: -4 },
                        visible: { opacity: 1, x: 0, transition: fast },
                      }}
                      className="flex items-start gap-2.5 group/svc"
                    >
                      <LucideIcons.Check
                        size={14}
                        className="text-accent mt-0.5 shrink-0 opacity-80"
                      />
                      <span className="text-sm text-text-secondary/90 leading-normal group-hover/svc:text-text-primary transition-colors duration-150">
                        {svc}
                      </span>
                    </motion.li>
                  ))}
                </motion.ul>
              </div>

              {/* Minimal Line Break */}
              <div className="h-[1px] w-full bg-text-primary/5" />

              {/* Partner Chips */}
              <div>
                <p className="text-[10px] font-mono font-bold tracking-[0.15em] uppercase text-text-secondary/50 mb-4">
                  Trusted Partners
                </p>
                <motion.div
                  className="flex flex-wrap gap-2.5"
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
                        hidden: { opacity: 0, scale: 0.97 },
                        visible: { opacity: 1, scale: 1, transition: fast },
                      }}
                      whileHover={shouldReduce ? {} : { y: -1, transition: { duration: 0.15 } }}
                      className="group/chip flex items-center gap-2.5 bg-bg border border-text-primary/10 rounded-xl px-3 py-2 hover:border-text-primary/20 hover:bg-text-primary/[0.01] transition-all duration-200 cursor-default shadow-sm"
                    >
                      {/* Premium Typography Letter Badge */}
                      <div className="w-6 h-6 rounded-md bg-text-primary/5 flex items-center justify-center shrink-0 group-hover/chip:bg-accent/10 transition-colors duration-200">
                        <span className="text-[10px] font-bold font-mono tracking-tighter text-text-secondary group-hover/chip:text-accent">
                          {p.abbr.slice(0, 2).toUpperCase()}
                        </span>
                      </div>
                      <span className="text-xs font-semibold text-text-secondary group-hover/chip:text-text-primary transition-colors duration-200 whitespace-nowrap">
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
