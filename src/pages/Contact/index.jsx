import { useState, useEffect, useRef } from 'react';
import { useForm } from 'react-hook-form';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  CheckCircle,
  Shield,
  Loader2,
  SendHorizontal,
  ArrowUpRight,
  AlertCircle,
  X,
} from 'lucide-react';
import SEOHead from '../../components/common/SEOHead';
import PageHero from '../../components/common/PageHero';
import { FormField, TextInput, TextArea, SelectInput } from '../../components/forms/FormComponents';
import { SEO } from '../../constants/seo';
import { CONTACT_INFO, SERVICE_OPTIONS, FORM_FIELDS } from '../../constants/contact';
import { submitContactForm } from '../../services/contactService';
import { FaLinkedin } from 'react-icons/fa';

const iconMap = {
  Phone,
  Mail,
  MapPin,
  Clock,
  Linkedin: FaLinkedin,
};

function ContactInfoCard({ item }) {
  const IconComponent = iconMap[item.icon];

  const inner = (
    <div className="flex items-start gap-4">
      {/* icon */}
      <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center shrink-0 group-hover:bg-accent/15 transition-colors duration-200">
        {IconComponent && <IconComponent size={18} strokeWidth={1.5} className="text-accent" />}
      </div>

      {/* content */}
      <div className="flex-1 min-w-0">
        <p className="text-[10px] font-semibold tracking-widest uppercase text-text-tertiary mb-1">
          {item.label}
        </p>
        <p className="text-sm font-semibold text-text-primary break-words whitespace-normal">
          {item.value}
        </p>
        {item.value2 && (
          <p className="text-xs text-text-secondary mt-0.5 break-words whitespace-normal">
            {item.value2}
          </p>
        )}
      </div>

      {/* arrow — only on linked cards */}
      {item.href && (
        <div className="w-6 h-6 rounded-full border border-border flex items-center justify-center shrink-0 opacity-0 group-hover:opacity-100 group-hover:border-accent/40 group-hover:bg-accent/5 transition-all duration-200 mt-0.5">
          <ArrowUpRight size={12} className="text-accent" />
        </div>
      )}
    </div>
  );

  if (item.href) {
    return (
      <a
        href={item.href}
        target={item.href.startsWith('http') ? '_blank' : undefined}
        rel="noopener noreferrer"
        className="group relative flex bg-bg border border-border rounded-2xl p-5 overflow-hidden hover:border-accent/30 transition-colors duration-200"
      >
        <div className="absolute top-0 left-5 right-5 h-px bg-gradient-to-r from-transparent via-accent/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        {inner}
      </a>
    );
  }

  return <div className="flex bg-bg-subtle border border-border rounded-2xl p-5">{inner}</div>;
}
// function SuccessState({ onReset }) {
//   return (
//     <motion.div
//       initial={{ opacity: 0, scale: 0.96 }}
//       animate={{ opacity: 1, scale: 1 }}
//       className="flex flex-col items-center justify-center text-center py-16 px-8 bg-bg"
//     >
//       <div className="w-16 h-16 rounded-full bg-emerald-100 flex items-center justify-center mb-5">
//         <CheckCircle size={32} className="text-emerald-600" strokeWidth={1.5} />
//       </div>
//       <h3 className="font-headings text-xl font-bold text-text-primary mb-2">Message Received!</h3>
//       <p className="text-text-secondary text-sm max-w-sm mb-6">
//         Thank you for reaching out. One of our consultants will contact you within 24 business
//         hours.
//       </p>
//       <button onClick={onReset} className="btn-secondary text-sm">
//         Send Another Message
//       </button>
//     </motion.div>
//   );
// }

const EASE = [0.22, 1, 0.36, 1];

function AnimatedTick({ reduce }) {
  const draw = (delay, duration) => ({
    hidden: { pathLength: reduce ? 1 : 0, opacity: reduce ? 1 : 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: {
        pathLength: { delay, duration: reduce ? 0 : duration, ease: EASE },
        opacity: { delay, duration: 0.01 },
      },
    },
  });

  return (
    <div className="relative mb-6 flex h-24 w-24 items-center justify-center">
      <motion.span
        aria-hidden="true"
        className="absolute inset-2 rounded-full bg-emerald-50"
        initial={{ scale: reduce ? 1 : 0.6, opacity: reduce ? 1 : 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4, ease: EASE }}
      />
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 52 52"
        className="relative h-20 w-20"
        initial="hidden"
        animate="visible"
        fill="none"
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <motion.circle
          cx="26"
          cy="26"
          r="23"
          strokeWidth="2.5"
          className="text-emerald-500"
          variants={draw(0.1, 0.6)}
          style={{ rotate: -90, transformOrigin: '50% 50%' }}
        />
        <motion.path
          d="M15 27.5 L23 35 L37.5 19"
          strokeWidth="3.5"
          className="text-emerald-600"
          variants={draw(0.55, 0.4)}
        />
      </motion.svg>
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
      className="flex flex-col items-center justify-center bg-bg px-8 py-16 text-center"
    >
      <AnimatedTick reduce={reduce} />

      <motion.h3
        ref={headingRef}
        tabIndex={-1}
        {...fadeUp(0.8)}
        className="mb-2 font-headings text-2xl font-bold text-text-primary outline-none"
      >
        Message sent
      </motion.h3>

      <motion.p
        {...fadeUp(0.92)}
        className="mb-8 max-w-sm text-sm leading-relaxed text-text-secondary"
      >
        Thanks for reaching out. One of our consultants will get back to you within 24 business
        hours.
      </motion.p>

      <motion.button
        type="button"
        onClick={onReset}
        {...fadeUp(1.05)}
        className="btn-secondary text-sm"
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

  const onSubmit = async (data) => {
    setStatus('loading');
    setServerError('');
    try {
      await submitContactForm(data);
      setStatus('success');
      reset();
    } catch (err) {
      console.log(err);
      setStatus('error');
      setServerError(
        err?.response?.data?.message ||
          'Something went wrong. Please try again or call us directly.'
      );
    }
  };

  if (status === 'success') {
    return <SuccessState onReset={() => setStatus('idle')} />;
  }

  return (
    <>
      <div className="mb-8">
        <h2 className="font-headings text-xl font-bold text-text-primary mb-1">
          Send Us a Message
        </h2>
        <p className="text-sm text-text-secondary">
          Fill out the form and a consultant will reach out to you within 24 business hours.
        </p>
      </div>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
        <div className="grid sm:grid-cols-2 gap-5">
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

        <div className="grid sm:grid-cols-2 gap-5">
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
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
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
                  <p className="text-sm font-semibold text-red-800">Message not sent</p>
                  <p className="mt-0.5 break-words text-sm leading-relaxed text-red-700">
                    {serverError}
                  </p>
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
          className="btn-primary w-full justify-center py-3 disabled:opacity-70 disabled:cursor-not-allowed"
        >
          {status === 'loading' ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Sending…
            </>
          ) : (
            <>
              Send Message
              <SendHorizontal size={16} strokeWidth={1.5} />
            </>
          )}
        </button>

        <p className="text-xs text-text-secondary/60 text-center">
          By submitting this form you agree to our Privacy Policy. We never share your data with
          third parties.
        </p>
      </form>
    </>
  );
}

export default function ContactPage() {
  return (
    <>
      <SEOHead {...SEO.contact} />
      <PageHero
        tag="Contact Us"
        title="Let's Talk About Your IT Needs"
        subtitle="Whether you need a quick consultation or a full infrastructure assessment, our team is ready to help. Reach out and hear back within 24 hours."
        breadcrumbs={[{ label: 'Contact' }]}
      />

      <section className="section-padding bg-bg">
        <div className="container-xl">
          <div className="grid lg:grid-cols-5 gap-10 lg:gap-16">
            {/* Left: info */}
            <div className="lg:col-span-2 space-y-4">
              <div>
                <h2 className="font-headings text-2xl font-bold text-text-primary mb-2">
                  Get in Touch
                </h2>
                <p className="text-sm text-text-secondary leading-relaxed">
                  Our team of enterprise IT consultants is available during business hours.
                </p>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-1 gap-3">
                {CONTACT_INFO.map((item) => (
                  <ContactInfoCard key={item.label} item={item} />
                ))}
              </div>

              {/* Map embed */}
              <div className="rounded-lg overflow-hidden border border-border shadow-sm">
                <iframe
                  title="Pratham Tech Care Office Location"
                  src="https://maps.google.com/maps?q=19.0695591,72.8446426&z=15&output=embed"
                  width="100%"
                  height="220"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>

            {/* Right: form */}
            <div className="lg:col-span-3">
              <div className="card p-5 sm:p-8 lg:p-10 bg-bg">
                {/* <div className="mb-8">
                  <h2 className="font-headings text-xl font-bold text-text-primary mb-1">
                    Send Us a Message
                  </h2>
                  <p className="text-sm text-text-secondary">
                    Fill out the form and a consultant will reach out to you within 24 business
                    hours.
                  </p>
                </div> */}
                <ContactForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
