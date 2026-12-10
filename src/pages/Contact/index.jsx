import { useState, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Loader2,
  SendHorizontal,
  ArrowUpRight,
  AlertCircle,
  X,
  Copy,
  Check,
  Headphones,
} from 'lucide-react';
import { FaLinkedin } from 'react-icons/fa';
import SEOHead from '../../components/common/SEOHead';
import PageHero from '../../components/common/PageHero';
import { FormField, TextInput, TextArea, SelectInput } from '../../components/forms/FormComponents';
import { SEO } from '../../constants/seo';
import { CONTACT_INFO, SERVICE_OPTIONS, FORM_FIELDS } from '../../constants/contact';
import { SITE_CONFIG } from '../../constants/siteConfig';
import { submitContactForm } from '../../services/contactService';

const EASE = [0.22, 1, 0.36, 1];

const iconMap = {
  Phone,
  Mail,
  MapPin,
  Clock,
  Linkedin: FaLinkedin,
};

const NEXT_STEPS = [
  {
    step: '01',
    title: 'Requirement Review',
    desc: 'A solutions specialist reviews your inquiry and infrastructure context within hours.',
  },
  {
    step: '02',
    title: 'Discovery Call',
    desc: 'We schedule a focused 20-minute call to align on scope, timeline, and SLA expectations.',
  },
  {
    step: '03',
    title: 'Tailored Proposal',
    desc: 'You receive a clear technical roadmap, implementation plan, and transparent pricing.',
  },
];

function ContactInfoCard({ item }) {
  const [copied, setCopied] = useState(false);
  const IconComponent = iconMap[item.icon];
  const isCopyable = item.icon === 'Phone' || item.icon === 'Mail';
  const isExternal = Boolean(item.href?.startsWith('http'));

  const handleCopy = (e) => {
    e.preventDefault();
    e.stopPropagation();
    if (!navigator?.clipboard) return;
    navigator.clipboard.writeText(item.value);
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  const inner = (
    <div className="flex items-start gap-3.5 w-full">
      <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/15 flex items-center justify-center shrink-0 group-hover:bg-accent/15 transition-colors duration-200">
        {IconComponent && <IconComponent size={17} strokeWidth={1.6} className="text-accent" />}
      </div>

      <div className="flex-1 min-w-0">
        <p className="text-[10px] font-semibold tracking-widest uppercase text-text-secondary/75 mb-0.5">
          {item.label}
        </p>
        <p className="text-sm font-semibold text-text-primary [overflow-wrap:anywhere] leading-snug">
          {item.value}
        </p>
        {item.value2 && (
          <p className="text-xs text-text-secondary mt-0.5 [overflow-wrap:anywhere] leading-relaxed">
            {item.value2}
          </p>
        )}
      </div>

      {isCopyable && (
        <button
          type="button"
          onClick={handleCopy}
          aria-label={`Copy ${item.label}`}
          title={copied ? 'Copied!' : `Copy ${item.value}`}
          className="w-9 h-9 sm:w-8 sm:h-8 rounded-lg border border-border bg-bg-subtle flex items-center justify-center shrink-0 text-text-secondary hover:text-accent hover:border-accent/40 transition-colors duration-150"
        >
          {copied ? <Check size={14} className="text-emerald-600" /> : <Copy size={14} />}
        </button>
      )}

      {item.href && !isCopyable && (
        <div className="w-8 h-8 sm:w-7 sm:h-7 rounded-full border border-border flex items-center justify-center shrink-0 text-text-secondary group-hover:text-accent group-hover:border-accent/40 group-hover:bg-accent/5 transition-all duration-200">
          <ArrowUpRight size={14} />
        </div>
      )}
    </div>
  );

  if (item.href) {
    return (
      <a
        href={item.href}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        className="group relative flex bg-bg border border-border rounded-xl p-4 overflow-hidden hover:border-accent/40 hover:shadow-sm transition-all duration-200"
      >
        <div className="absolute top-0 left-4 right-4 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {inner}
      </a>
    );
  }

  return <div className="flex bg-bg-subtle/70 border border-border rounded-xl p-4">{inner}</div>;
}

function AnimatedTick({ reduce }) {
  return (
    <div className="relative mb-6 flex h-24 w-24 items-center justify-center">
      {/* Soft expanding pulse ring */}
      <motion.span
        aria-hidden="true"
        className="absolute inset-0 rounded-full bg-emerald-400/25"
        initial={reduce ? { scale: 1, opacity: 0 } : { scale: 0.65, opacity: 0.7 }}
        animate={reduce ? { scale: 1, opacity: 0 } : { scale: 1.35, opacity: 0 }}
        transition={{ duration: 0.85, delay: 0.15, ease: EASE }}
      />

      {/* Soft outer halo */}
      <motion.span
        aria-hidden="true"
        className="absolute inset-2 rounded-full bg-emerald-100"
        initial={{ scale: reduce ? 1 : 0.6, opacity: reduce ? 1 : 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.35, ease: EASE }}
      />

      {/* Solid emerald badge with spring pop + white animated tick */}
      <motion.div
        aria-hidden="true"
        initial={reduce ? { scale: 1, opacity: 1 } : { scale: 0.4, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={
          reduce ? { duration: 0 } : { type: 'spring', stiffness: 280, damping: 20, delay: 0.05 }
        }
        className="relative flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500 shadow-md shadow-emerald-500/25"
      >
        <svg
          viewBox="0 0 32 32"
          className="h-8 w-8 text-white"
          fill="none"
          stroke="currentColor"
          strokeWidth="3.25"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <motion.path
            d="M7.5 16.5 L13.5 22.5 L24.5 10.5"
            initial={{ pathLength: reduce ? 1 : 0, opacity: reduce ? 1 : 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              pathLength: { delay: reduce ? 0 : 0.25, duration: reduce ? 0 : 0.4, ease: EASE },
              opacity: { delay: reduce ? 0 : 0.25, duration: 0.01 },
            }}
          />
        </svg>
      </motion.div>
    </div>
  );
}

function SuccessState({ onReset }) {
  const reduce = useReducedMotion();
  const headingRef = useRef(null);

  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  const fadeUp = (delay) => ({
    initial: { opacity: 0, y: reduce ? 0 : 10 },
    animate: { opacity: 1, y: 0 },
    transition: { delay: reduce ? 0 : delay, duration: 0.45, ease: EASE },
  });

  return (
    <div
      role="status"
      aria-live="polite"
      className="flex flex-col items-center justify-center bg-bg px-4 sm:px-6 py-12 sm:py-16 text-center"
    >
      <AnimatedTick reduce={reduce} />

      <motion.h3
        ref={headingRef}
        tabIndex={-1}
        {...fadeUp(0.45)}
        className="mb-2.5 font-headings text-xl sm:text-2xl font-bold text-text-primary outline-none"
      >
        Thank you! We&apos;ve received your inquiry.
      </motion.h3>

      <motion.p
        {...fadeUp(0.55)}
        className="mb-8 max-w-md text-sm leading-relaxed text-text-secondary"
      >
        Our team will review your details and get back to you within one business day. Need urgent
        assistance? Call us directly at{' '}
        <a
          href={`tel:${SITE_CONFIG.phone.replace(/\s/g, '')}`}
          className="font-semibold text-accent hover:underline whitespace-nowrap"
        >
          {SITE_CONFIG.phone}
        </a>
        .
      </motion.p>

      <motion.button
        type="button"
        onClick={onReset}
        {...fadeUp(0.65)}
        className="btn-secondary w-full sm:w-auto justify-center text-sm"
      >
        Send another message
      </motion.button>
    </div>
  );
}

function ContactForm() {
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [serverError, setServerError] = useState('');

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm({ mode: 'onBlur' });

  const selectedService = watch('service', '');
  const messageValue = watch('message', '');

  const onSubmit = async (data) => {
    setStatus('loading');
    setServerError('');
    try {
      await submitContactForm(data);
      setStatus('success');
      reset();
    } catch {
      setStatus('error');
      setServerError(
        'Something went wrong on our side while sending your message. Please try again in a moment, or reach us directly below.'
      );
    }
  };

  if (status === 'success') {
    return <SuccessState onReset={() => setStatus('idle')} />;
  }

  return (
    <>
      {/* <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 mb-6 border-b border-border">
        <div className="flex items-start gap-3.5">
          <div className="w-10 h-10 rounded-xl bg-accent/10 border border-accent/15 flex items-center justify-center shrink-0 mt-0.5">
            <MessageSquare size={18} strokeWidth={1.6} className="text-accent" />
          </div>
          <div>
            <h2 className="font-headings text-xl font-bold text-text-primary">
              Request a Consultation
            </h2>
            <p className="text-sm text-text-secondary mt-0.5">
              Share your requirements and a senior IT consultant will respond shortly.
            </p>
          </div>
        </div>

        <span className="inline-flex items-center gap-1.5 self-start sm:self-center px-3 py-1 rounded-full bg-bg-subtle border border-border text-xs font-medium text-text-secondary shrink-0">
          <Clock size={12} className="text-accent" />
          &lt; 24h response
        </span>
      </div> */}

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-4 sm:space-y-5">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          <FormField label={FORM_FIELDS.name.label} error={errors.name?.message} required>
            <TextInput
              register={register('name', {
                required: 'Full name is required',
                minLength: { value: 2, message: 'Name must be at least 2 characters' },
              })}
              error={errors.name?.message}
              placeholder={FORM_FIELDS.name.placeholder}
              autoComplete="name"
            />
          </FormField>
          <FormField label={FORM_FIELDS.company.label} error={errors.company?.message} required>
            <TextInput
              register={register('company', { required: 'Company name is required' })}
              error={errors.company?.message}
              placeholder={FORM_FIELDS.company.placeholder}
              autoComplete="organization"
            />
          </FormField>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
          <FormField label={FORM_FIELDS.email.label} error={errors.email?.message} required>
            <TextInput
              register={register('email', {
                required: 'Email address is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Please enter a valid email address',
                },
              })}
              error={errors.email?.message}
              placeholder={FORM_FIELDS.email.placeholder}
              type="email"
              autoComplete="email"
            />
          </FormField>
          <FormField label={FORM_FIELDS.phone.label} error={errors.phone?.message}>
            <TextInput
              register={register('phone', {
                pattern: {
                  value: /^[+\d\s\-()]{7,15}$/,
                  message: 'Please enter a valid phone number',
                },
              })}
              error={errors.phone?.message}
              placeholder={FORM_FIELDS.phone.placeholder}
              type="tel"
              autoComplete="tel"
            />
          </FormField>
        </div>

        <FormField label={FORM_FIELDS.service.label} error={errors.service?.message} required>
          <SelectInput
            register={register('service', { required: 'Please select a service' })}
            error={errors.service?.message}
            options={SERVICE_OPTIONS}
            placeholder={FORM_FIELDS.service.placeholder}
            value={selectedService}
          />
        </FormField>

        <div>
          <FormField label={FORM_FIELDS.message.label} error={errors.message?.message} required>
            <TextArea
              register={register('message', {
                required: 'Please describe your requirements',
                minLength: { value: 20, message: 'Please provide at least 20 characters' },
              })}
              error={errors.message?.message}
              placeholder={FORM_FIELDS.message.placeholder}
              rows={FORM_FIELDS.message.rows}
            />
          </FormField>
          <div className="mt-1.5 flex flex-wrap items-center justify-between gap-x-3 gap-y-1 text-[11px] text-text-secondary/70">
            <span>Include team size, location, or current setup if relevant.</span>
            <span
              className={`shrink-0 ${messageValue.length >= 20 ? 'text-accent font-medium' : ''}`}
            >
              {messageValue.length} chars
            </span>
          </div>
        </div>

        {/* Honeypot spam protection */}
        <input
          type="text"
          tabIndex="-1"
          aria-hidden="true"
          className="hidden"
          {...register('_honey')}
        />

        <AnimatePresence initial={false}>
          {status === 'error' && (
            <motion.div
              role="alert"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.25, ease: EASE }}
              className="overflow-hidden"
            >
              <div className="flex items-start gap-3 rounded-xl border border-red-200 bg-red-50 p-3.5 sm:p-4">
                <AlertCircle
                  size={18}
                  strokeWidth={1.75}
                  aria-hidden="true"
                  className="mt-0.5 shrink-0 text-red-600"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-red-800">
                    Something went wrong on our side
                  </p>
                  <p className="mt-0.5 break-words text-sm leading-relaxed text-red-700">
                    {serverError}
                  </p>
                  <div className="mt-2.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-semibold text-red-800">
                    <a
                      href={`tel:${SITE_CONFIG.phone.replace(/\s/g, '')}`}
                      className="hover:underline"
                    >
                      Call {SITE_CONFIG.phone}
                    </a>
                    <a href={`mailto:${SITE_CONFIG.email}`} className="hover:underline">
                      Email {SITE_CONFIG.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setStatus('idle')}
                  aria-label="Dismiss error"
                  className="-m-1.5 shrink-0 rounded-md p-1.5 text-red-500 transition-colors hover:bg-red-100 hover:text-red-700 focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-600"
                >
                  <X size={16} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <button
          type="submit"
          disabled={status === 'loading'}
          className="btn-primary w-full justify-center py-3.5 text-sm shadow-sm disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {status === 'loading' ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Sending Inquiry…
            </>
          ) : (
            <>
              Send Message
              <SendHorizontal size={16} strokeWidth={1.6} />
            </>
          )}
        </button>
      </form>
    </>
  );
}

export default function ContactPage() {
  const shouldReduce = useReducedMotion();

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: shouldReduce ? 0 : 16 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: shouldReduce ? { duration: 0 } : { duration: 0.45, delay, ease: EASE },
  });

  return (
    <>
      <SEOHead {...SEO.contact} />
      <PageHero
        tag="Contact Us"
        title="Let's Talk About Your IT Needs"
        subtitle="Whether you need a quick consultation, managed IT support, or a full infrastructure rollout, our Mumbai-based team is ready to help."
        breadcrumbs={[{ label: 'Contact' }]}
      />

      {/* Main Contact Section */}
      <section className="py-12 sm:py-16 lg:py-24 bg-bg overflow-x-hidden">
        <div className="container-xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
            {/* Left: Direct Channels & Office Map */}
            <motion.div {...fadeUp(0)} className="lg:col-span-5 space-y-5 sm:space-y-6 min-w-0">
              <div>
                <h2 className="font-headings text-2xl sm:text-3xl font-bold text-text-primary mb-2">
                  Get in Touch
                </h2>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Reach our engineering and consulting desk directly by phone, email, or visit our
                  Mumbai headquarters.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
                {CONTACT_INFO.map((item, idx) => (
                  <div
                    key={item.label}
                    className={idx === CONTACT_INFO.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''}
                  >
                    <ContactInfoCard item={item} />
                  </div>
                ))}
              </div>

              {/* Structured Office Map Card */}
              <div className="rounded-2xl overflow-hidden border border-border bg-bg shadow-sm">
                <div className="px-4 py-3 bg-bg-subtle border-b border-border flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <MapPin size={15} className="text-accent shrink-0" />
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-text-primary truncate">
                        Mumbai Headquarters
                      </p>
                      <p className="text-[11px] text-text-secondary truncate">
                        {SITE_CONFIG.address.city}, {SITE_CONFIG.address.state}{' '}
                        {SITE_CONFIG.address.pin}
                      </p>
                    </div>
                  </div>
                  <a
                    href="https://maps.google.com/?q=19.0695591,72.8446426"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-semibold text-accent hover:underline shrink-0"
                  >
                    Directions
                    <ArrowUpRight size={12} />
                  </a>
                </div>
                <iframe
                  title="Pratham Tech Care Office Location"
                  src="https://maps.google.com/maps?q=19.0695591,72.8446426&z=15&output=embed"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="block w-full h-48 sm:h-56 lg:h-[220px]"
                />
              </div>
            </motion.div>

            {/* Right: Consultation Form */}
            <motion.div {...fadeUp(0.08)} className="lg:col-span-7 min-w-0">
              <div className="relative rounded-2xl border border-border bg-bg p-4 sm:p-8 lg:p-10 shadow-sm overflow-hidden">
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-accent/80 via-accent to-secondary/70" />
                <ContactForm />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* What Happens Next Strip */}
      <section className="py-12 sm:py-16 lg:py-20 bg-bg-subtle border-t border-border overflow-x-hidden">
        <div className="container-xl">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 sm:mb-10">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold tracking-widest uppercase text-accent mb-2">
                <Headphones size={14} />
                Our Process
              </div>
              <h2 className="font-headings text-2xl sm:text-3xl font-bold text-text-primary">
                What Happens After You Reach Out
              </h2>
            </div>
            <p className="text-sm text-text-secondary max-w-md">
              A straightforward, zero-pressure process designed to get your team answers quickly.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            {NEXT_STEPS.map((item, idx) => (
              <motion.div
                key={item.step}
                {...fadeUp(idx * 0.08)}
                className={`bg-bg border border-border rounded-2xl p-5 sm:p-6 flex flex-col justify-between ${
                  idx === NEXT_STEPS.length - 1 ? 'sm:col-span-2 lg:col-span-1' : ''
                }`}
              >
                <div>
                  <span className="inline-flex items-center justify-center px-2.5 py-1 rounded-md bg-accent/10 text-accent font-headings text-xs font-bold tracking-wider mb-4">
                    STEP {item.step}
                  </span>
                  <h3 className="font-headings text-lg font-bold text-text-primary mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-text-secondary leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
