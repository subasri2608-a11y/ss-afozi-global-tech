import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  User,
} from 'lucide-react';

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const GOOGLE_MAPS_URL = 'https://maps.google.com/?q=Surandai,Tamil+Nadu,India';

function validateForm(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_REGEX.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please enter your business or project type.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please enter a short message about your project.';
  } else if (values.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.';
  }

  return errors;
}

export const ContactSection: React.FC = () => {
  const [values, setValues] = useState<FormValues>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<keyof FormValues, boolean>>({
    name: false,
    email: false,
    subject: false,
    message: false,
  });
  const [submittedData, setSubmittedData] = useState<FormValues | null>(null);
  const [submitAttemptError, setSubmitAttemptError] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    const field = name as keyof FormValues;
    const updated = { ...values, [field]: value };
    setValues(updated);

    if (touched[field]) {
      const nextErrors = validateForm(updated);
      setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
    }
    if (submitAttemptError) {
      setSubmitAttemptError(false);
    }
  };

  const handleBlur = (field: keyof FormValues) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    const nextErrors = validateForm(values);
    setErrors((prev) => ({ ...prev, [field]: nextErrors[field] }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validateForm(values);
    setErrors(validationErrors);
    setTouched({ name: true, email: true, subject: true, message: true });

    if (Object.keys(validationErrors).length > 0) {
      setSubmitAttemptError(true);
      return;
    }

    setSubmitAttemptError(false);
    setSubmittedData({
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    });
    setValues({ name: '', email: '', subject: '', message: '' });
    setTouched({ name: false, email: false, subject: false, message: false });
    setErrors({});
  };

  const buildMailtoHref = (data: FormValues) => {
    const subject = encodeURIComponent(`[Project Inquiry] ${data.subject}`);
    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\n\nMessage:\n${data.message}`
    );
    return `mailto:ssafoziglobaltech@gmail.com?subject=${subject}&body=${body}`;
  };

  const buildWhatsAppHref = (data: FormValues) => {
    const text = encodeURIComponent(
      `Hi Subasri / SS AFOZI Global Tech,\nName: ${data.name}\nEmail: ${data.email}\nProject: ${data.subject}\nDetails: ${data.message}`
    );
    return `https://wa.me/919626187999?text=${text}`;
  };

  return (
    <section
      id="contact"
      className="bg-white dark:bg-[#0A1233] py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Details & Prominent WhatsApp CTA */}
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-semibold text-[#996E00] dark:text-[#F2B705] mb-2">
              Contact
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-extrabold tracking-tight text-[#0A1233] dark:text-white text-balance mb-4">
              Let&apos;s discuss your project
            </h2>
            <p className="text-base leading-[1.65] text-slate-600 dark:text-slate-300 mb-8 max-w-[46ch]">
              Reach out by phone, email, or WhatsApp for a free quote or to ask about
              our upcoming weekend Academy batch.
            </p>

            <div className="rounded-2xl bg-[#F7F8FB] dark:bg-[#060B20] border border-slate-200 dark:border-white/10 p-6 sm:p-7 space-y-5">
              {/* Founder */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#0A1233] dark:bg-[#101C4D] border border-[#F2B705]/40 flex items-center justify-center shrink-0">
                  <User className="w-5 h-5 text-[#F2B705]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Founder &amp; CEO
                  </p>
                  <p className="font-display text-base font-bold text-[#0A1233] dark:text-white mt-0.5">
                    Subasri S
                  </p>
                </div>
              </div>

              <div className="border-t border-slate-200/80 dark:border-white/10" />

              {/* Click to Call */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#0A1233] dark:bg-[#101C4D] border border-[#F2B705]/40 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-[#F2B705]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Phone &amp; WhatsApp
                  </p>
                  <a
                    href="tel:+919626187999"
                    className="inline-block font-display text-base font-bold text-[#0A1233] dark:text-white hover:text-[#996E00] dark:hover:text-[#F2B705] transition-colors duration-150 tabular-nums mt-0.5 py-1"
                  >
                    +91 96261 87999
                  </a>
                </div>
              </div>

              <div className="border-t border-slate-200/80 dark:border-white/10" />

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#0A1233] dark:bg-[#101C4D] border border-[#F2B705]/40 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-[#F2B705]" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Email
                  </p>
                  <a
                    href="mailto:ssafoziglobaltech@gmail.com"
                    className="inline-block font-display text-sm sm:text-base font-bold text-[#0A1233] dark:text-white hover:text-[#996E00] dark:hover:text-[#F2B705] transition-colors duration-150 break-all mt-0.5 py-1"
                  >
                    ssafoziglobaltech@gmail.com
                  </a>
                </div>
              </div>

              <div className="border-t border-slate-200/80 dark:border-white/10" />

              {/* Location + Google Maps Link */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#0A1233] dark:bg-[#101C4D] border border-[#F2B705]/40 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#F2B705]" aria-hidden="true" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                    Location
                  </p>
                  <p className="font-display text-base font-bold text-[#0A1233] dark:text-white mt-0.5">
                    Surandai, Tamil Nadu, India
                  </p>
                  <a
                    href={GOOGLE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#996E00] dark:text-[#F2B705] hover:underline mt-1 py-1"
                  >
                    <span>Open in Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="pt-2">
                <a
                  href="https://wa.me/919626187999"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[52px] inline-flex items-center justify-center gap-2.5 px-6 py-3.5 text-base font-bold text-white bg-emerald-700 hover:bg-emerald-800 rounded-xl transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
                >
                  <MessageCircle className="w-5 h-5" aria-hidden="true" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Quick Quote / Project Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#F7F8FB] dark:bg-[#060B20] border border-slate-200 dark:border-white/10 p-6 sm:p-8 lg:p-10">
              {submittedData ? (
                <div role="status" aria-live="polite" className="py-2">
                  <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-950 border border-emerald-300 dark:border-emerald-700 flex items-center justify-center mb-5">
                    <CheckCircle2
                      className="w-6 h-6 text-emerald-700 dark:text-emerald-400"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0A1233] dark:text-white mb-2">
                    Ready to send, {submittedData.name}
                  </h3>
                  <p className="text-base leading-[1.65] text-slate-600 dark:text-slate-300 mb-6">
                    Your inquiry about{' '}
                    <span className="font-bold text-[#0A1233] dark:text-white">
                      {submittedData.subject}
                    </span>{' '}
                    is formatted. Choose WhatsApp for the fastest reply or open your
                    email app.
                  </p>

                  <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                    <a
                      href={buildWhatsAppHref(submittedData)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[50px] inline-flex items-center justify-center gap-2 px-6 py-3 text-base font-bold text-[#0A1233] bg-[#F2B705] hover:bg-[#e0a904] rounded-xl transition-colors duration-150"
                    >
                      <MessageCircle className="w-4 h-4" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </a>
                    <a
                      href={buildMailtoHref(submittedData)}
                      className="min-h-[50px] inline-flex items-center justify-center gap-2 px-6 py-3 text-base font-bold text-white bg-[#0A1233] dark:bg-white/10 hover:bg-[#132056] rounded-xl transition-colors duration-150"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Send via Email</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedData(null)}
                      className="min-h-[50px] px-5 py-3 text-sm font-semibold text-[#0A1233] dark:text-slate-200 bg-white dark:bg-[#0A1233] border border-slate-300 dark:border-white/15 rounded-xl hover:bg-slate-50 dark:hover:bg-white/5 cursor-pointer"
                    >
                      Edit details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-xl font-bold text-[#0A1233] dark:text-white mb-1">
                      Request a quote
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-slate-300">
                      Share a few details and send directly via WhatsApp or Email.
                    </p>
                  </div>

                  {submitAttemptError && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 p-4 rounded-xl bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-red-800 dark:text-red-200 text-sm"
                    >
                      <AlertCircle
                        className="w-5 h-5 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>Please complete the highlighted fields below.</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-[#0A1233] dark:text-slate-200 mb-2"
                      >
                        Your name
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        value={values.name}
                        onChange={handleChange}
                        onBlur={() => handleBlur('name')}
                        aria-invalid={Boolean(errors.name)}
                        placeholder="e.g., Karthik M"
                        className={`w-full min-h-[48px] px-4 py-3 text-base rounded-xl border bg-white dark:bg-[#0A1233] text-[#0A1233] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
                          errors.name
                            ? 'border-red-500 focus:ring-red-200'
                            : 'border-slate-300 dark:border-white/15 focus:border-[#0A1233] dark:focus:border-[#F2B705] focus:ring-[#F2B705]/35'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700 dark:text-red-400">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-semibold text-[#0A1233] dark:text-slate-200 mb-2"
                      >
                        Email address
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        value={values.email}
                        onChange={handleChange}
                        onBlur={() => handleBlur('email')}
                        aria-invalid={Boolean(errors.email)}
                        placeholder="you@example.com"
                        className={`w-full min-h-[48px] px-4 py-3 text-base rounded-xl border bg-white dark:bg-[#0A1233] text-[#0A1233] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
                          errors.email
                            ? 'border-red-500 focus:ring-red-200'
                            : 'border-slate-300 dark:border-white/15 focus:border-[#0A1233] dark:focus:border-[#F2B705] focus:ring-[#F2B705]/35'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700 dark:text-red-400">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-semibold text-[#0A1233] dark:text-slate-200 mb-2"
                    >
                      Business or project type
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={values.subject}
                      onChange={handleChange}
                      onBlur={() => handleBlur('subject')}
                      aria-invalid={Boolean(errors.subject)}
                      placeholder="e.g., Standard Website for Bakery / Custom App"
                      className={`w-full min-h-[48px] px-4 py-3 text-base rounded-xl border bg-white dark:bg-[#0A1233] text-[#0A1233] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 ${
                        errors.subject
                          ? 'border-red-500 focus:ring-red-200'
                          : 'border-slate-300 dark:border-white/15 focus:border-[#0A1233] dark:focus:border-[#F2B705] focus:ring-[#F2B705]/35'
                      }`}
                    />
                    {errors.subject && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700 dark:text-red-400">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.subject}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-[#0A1233] dark:text-slate-200 mb-2"
                    >
                      Project details
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={4}
                      value={values.message}
                      onChange={handleChange}
                      onBlur={() => handleBlur('message')}
                      aria-invalid={Boolean(errors.message)}
                      placeholder="Tell us what you need for your business..."
                      className={`w-full px-4 py-3 text-base rounded-xl border bg-white dark:bg-[#0A1233] text-[#0A1233] dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-none focus:ring-2 resize-y ${
                        errors.message
                          ? 'border-red-500 focus:ring-red-200'
                          : 'border-slate-300 dark:border-white/15 focus:border-[#0A1233] dark:focus:border-[#F2B705] focus:ring-[#F2B705]/35'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700 dark:text-red-400">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="w-full sm:w-auto min-h-[52px] inline-flex items-center justify-center gap-2.5 px-8 py-3.5 text-base font-bold text-[#0A1233] bg-[#F2B705] hover:bg-[#e0a904] rounded-xl transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A1233] dark:focus-visible:ring-[#F2B705]"
                  >
                    <Send className="w-4 h-4" aria-hidden="true" />
                    <span>Prepare inquiry</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
