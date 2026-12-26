import { motion, useReducedMotion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function PageHero({ tag, title, subtitle, breadcrumbs = [], bgImage }) {
  const shouldReduce = useReducedMotion();
  const hasImage = Boolean(bgImage);

  return (
    <section
      className={`relative border-b border-border overflow-hidden ${
        hasImage ? 'bg-slate-950' : 'bg-bg-subtle'
      }`}
    >
      {hasImage && (
        <>
          <img
            src={bgImage}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/75 to-slate-950/50"
          />
        </>
      )}

      <div className="relative container-xl py-16 lg:py-24">
        {/* Breadcrumbs */}
        {breadcrumbs.length > 0 && (
          <nav
            className={`flex items-center gap-2 mb-6 text-sm ${
              hasImage ? 'text-white/75' : 'text-text-secondary'
            }`}
            aria-label="Breadcrumb"
          >
            <Link
              to="/"
              className={`transition-colors duration-150 ${
                hasImage ? 'hover:text-white' : 'hover:text-accent'
              }`}
            >
              Home
            </Link>
            {breadcrumbs.map((crumb, i) => (
              <span key={i} className="flex items-center gap-2">
                <ChevronRight
                  size={14}
                  className={`shrink-0 ${hasImage ? 'text-white/45' : 'text-text-secondary/50'}`}
                  strokeWidth={1.5}
                />
                {crumb.path ? (
                  <Link
                    to={crumb.path}
                    className={`transition-colors duration-150 ${
                      hasImage ? 'hover:text-white' : 'hover:text-accent'
                    }`}
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className={`font-medium ${hasImage ? 'text-white' : 'text-text-primary'}`}>
                    {crumb.label}
                  </span>
                )}
              </span>
            ))}
          </nav>
        )}

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={shouldReduce ? { duration: 0 } : { duration: 0.4, ease: 'easeOut' }}
          className="max-w-3xl"
        >
          {tag && (
            <div
              className={`label-tag mb-5 ${
                hasImage ? 'bg-white/15 text-white border-white/25 backdrop-blur-md' : ''
              }`}
            >
              {tag}
            </div>
          )}
          <h1
            className={`font-headings text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.05] text-balance ${
              hasImage ? 'text-white' : 'text-text-primary'
            }`}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              className={`mt-4 text-base lg:text-lg leading-relaxed max-w-2xl ${
                hasImage ? 'text-white/85' : 'text-text-secondary'
              }`}
            >
              {subtitle}
            </p>
          )}
        </motion.div>
      </div>
    </section>
  );
}
