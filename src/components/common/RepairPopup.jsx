import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { X, ArrowRight, Phone } from 'lucide-react';

// Lives in memory: resets on page refresh, stays true while moving between pages
let dismissed = false;

const PATH = '/it-infrastructure/laptop-repair';

export default function RepairPopup() {
  const [open, setOpen] = useState(false);
  const { pathname } = useLocation();
  const dialogRef = useRef(null);

  useEffect(() => {
    if (dismissed || pathname === PATH) return;
    const timer = setTimeout(() => setOpen(true), 1200);
    return () => clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    if (open) dialogRef.current?.showModal();
  }, [open]);

  const close = () => {
    dismissed = true;
    setOpen(false);
  };

  if (!open) return null;

  return (
    <dialog
      ref={dialogRef}
      onClose={close}
      aria-labelledby="repair-popup-title"
      className="m-auto w-[calc(100%-1.5rem)] sm:w-[calc(100%-2rem)] max-w-md max-h-[calc(100dvh-2rem)] overflow-y-auto overscroll-contain rounded-2xl border border-border bg-bg p-0 text-text-primary shadow-card-xl backdrop:bg-black/65 backdrop:backdrop-blur-[2px]"
    >
      {/* <div className="h-1.5 bg-gradient-to-r from-accent via-accent to-secondary" /> */}
      <div className="relative p-5 sm:p-7 md:p-8">
        <button
          type="button"
          onClick={close}
          aria-label="Close"
          className="w-9 h-9 sm:w-8 sm:h-8 rounded-full border border-border bg-bg-subtle/80 text-text-secondary hover:text-text-primary hover:border-accent/40 flex items-center justify-center absolute right-3.5 top-3.5 sm:right-4 sm:top-4 transition-colors duration-150"
        >
          <X size={16} />
        </button>

        {/* <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-accent pr-8">
          New Service Available
        </p> */}

        <h2
          id="repair-popup-title"
          className="mt-1 sm:mt-2 pr-10 font-headings text-xl sm:text-2xl md:text-3xl font-extrabold text-text-primary tracking-tight leading-[1.15]"
        >
          Try our new{' '}
          <span className="underline decoration-accent decoration-2 underline-offset-4">
            Laptop &amp; PC
          </span>{' '}
          repair service
        </h2>

        <p className="mt-2.5 sm:mt-3.5 text-xs sm:text-sm text-text-secondary leading-relaxed">
          Dead laptop, broken screen, overheating or running slow? Get hardware repairs, SSD/RAM
          upgrades, and remote support for software issues.
        </p>

        <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 sm:gap-3">
          <Link
            to={PATH}
            onClick={close}
            className="btn-primary rounded-full justify-center w-full sm:w-auto sm:flex-1"
          >
            Explore Services
            <ArrowRight size={15} />
          </Link>
          <Link
            to="/contact"
            onClick={close}
            className="btn-secondary rounded-full justify-center w-full sm:w-auto"
          >
            <Phone size={14} />
            Get in Touch
          </Link>
        </div>

        <p className="mt-4 sm:mt-5 pt-3.5 sm:pt-4 border-t border-border/70 text-[11px] text-text-secondary/75 leading-relaxed">
          Available across Mumbai with online &amp; remote support for technical issues.
        </p>
      </div>
    </dialog>
  );
}
