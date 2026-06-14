import { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowUp } from 'lucide-react';
export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const shouldReduce = useReducedMotion();
  useEffect(() => {
    const handleScroll = () => {
      // Calculate how far down the user has scrolled
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;

      setScrollProgress(progress);
      setIsVisible(scrollTop > 300);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    // Run once initially to set correct state
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const scrollToTop = () => {
    if (window.lenis) {
      window.lenis.scrollTo(0, { duration: 1.2 });
    } else {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }
  };
  // SVG parameters for the progress circle
  const radius = 20;
  const circumference = 2 * Math.PI * radius; // ~125.66
  const strokeDashoffset = circumference - (scrollProgress / 100) * circumference;
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 10 }}
          transition={
            shouldReduce ? { duration: 0 } : { type: 'spring', stiffness: 300, damping: 25 }
          }
          className="fixed bottom-6 right-24 z-40"
        >
          <button
            onClick={scrollToTop}
            className="relative flex items-center justify-center w-12 h-12 rounded-full shadow-lg bg-bg border border-border text-text-secondary hover:text-accent hover:border-accent/50 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-accent focus:ring-offset-2"
            aria-label="Scroll to top"
          >
            {/* SVG Progress Circle Background */}
            <svg className="absolute inset-0 w-full h-full -rotate-90" viewBox="0 0 48 48">
              {/* Outer ring path */}
              <circle
                cx="24"
                cy="24"
                r={radius}
                className="stroke-border/20 fill-none"
                strokeWidth="2.5"
              />
              {/* Active scroll progress path */}
              <motion.circle
                cx="24"
                cy="24"
                r={radius}
                className="stroke-accent fill-none"
                strokeWidth="2.5"
                strokeDasharray={circumference}
                animate={{ strokeDashoffset }}
                transition={
                  shouldReduce ? { duration: 0 } : { type: 'tween', ease: 'easeOut', duration: 0.1 }
                }
                strokeLinecap="round"
              />
            </svg>
            {/* Arrow Icon */}
            <motion.div
              whileHover={shouldReduce ? {} : { y: -2 }}
              transition={{ duration: 0.2, repeat: Infinity, repeatType: 'reverse' }}
            >
              <ArrowUp size={18} strokeWidth={2.5} />
            </motion.div>
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
