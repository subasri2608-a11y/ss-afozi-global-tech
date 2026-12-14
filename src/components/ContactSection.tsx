import React, { useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Mail,
  MapPin,
  Phone,
  Send,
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
    errors.subject = 'Please enter a subject.';
  } else if (values.subject.trim().length < 3) {
    errors.subject = 'Subject must be at least 3 characters.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please enter your message.';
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
    setTouched({
      name: true,
      email: true,
      subject: true,
      message: true,
    });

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
    const subject = encodeURIComponent(`[Website Inquiry] ${data.subject}`);
    const body = encodeURIComponent(
      `Name: ${data.name}\nEmail: ${data.email}\n\nMessage:\n${data.message}`
    );
    return `mailto:ssafoziglobaltech@gmail.com?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="bg-[#F8FAFC] border-t border-slate-200/80 py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Column: Direct Contact Details */}
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#9A720E] mb-2">
              Contact Us
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-bold tracking-tight text-[#101B35] text-balance mb-4">
              Let&apos;s Build Something Great Together.
            </h2>
            <p className="text-base leading-[1.7] text-[#444444] mb-8 max-w-[46ch]">
              Have a vision for your business? Let&apos;s find a smarter way forward,
              together.
            </p>

            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-7 space-y-6">
              {/* Phone */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#061638] border border-[#E8B52F]/35 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-[#E8B52F]" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-500 mb-1">Phone</p>
                  <a
                    href="tel:+919626187999"
                    className="font-display text-base font-semibold text-[#101B35] hover:text-[#9A720E] transition-colors duration-200 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8B52F] rounded-sm"
                  >
                    +91 96261 87999
                  </a>
                </div>
              </div>

              <div className="border-t border-slate-100" />

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#061638] border border-[#E8B52F]/35 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-[#E8B52F]" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-500 mb-1">Email</p>
                  <a
                    href="mailto:ssafoziglobaltech@gmail.com"
                    className="font-display text-sm sm:text-base font-semibold text-[#101B35] hover:text-[#9A720E] transition-colors duration-200 break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8B52F] rounded-sm"
                  >
                    ssafoziglobaltech@gmail.com
                  </a>
                </div>
              </div>

              <div className="border-t border-slate-100" />

              {/* Location */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#061638] border border-[#E8B52F]/35 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#E8B52F]" aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-500 mb-1">Location</p>
                  <p className="font-display text-base font-semibold text-[#101B35]">
                    Surandai, Tamil Nadu, India.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 lg:p-10">
              {submittedData ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="py-4"
                >
                  <div className="w-12 h-12 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center mb-5">
                    <CheckCircle2
                      className="w-6 h-6 text-emerald-700"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#101B35] mb-2">
                    Thank you, {submittedData.name}.
                  </h3>
                  <p className="text-base leading-[1.65] text-[#444444] mb-6">
                    Your inquiry regarding{' '}
                    <span className="font-semibold text-[#101B35]">
                      {submittedData.subject}
                    </span>{' '}
                    has been prepared for SS AFOZI GLOBAL TECH. You can send it directly
                    via your email application or submit another message below.
                  </p>

                  <div className="flex flex-wrap items-center gap-4">
                    <a
                      href={buildMailtoHref(submittedData)}
                      className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-semibold text-[#061638] bg-[#E8B52F] hover:bg-[#dfb026] rounded-lg border border-[#d6a31d] transition-colors duration-200"
                    >
                      <Mail className="w-4 h-4" aria-hidden="true" />
                      <span>Send via Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmittedData(null)}
                      className="inline-flex items-center justify-center px-5 py-3 text-sm font-semibold text-[#061638] bg-white hover:bg-slate-50 rounded-lg border border-slate-300 transition-colors duration-200"
                    >
                      New Message
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {submitAttemptError && (
                    <div
                      role="alert"
                      className="flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-200 text-red-800 text-sm"
                    >
                      <AlertCircle
                        className="w-5 h-5 text-red-700 shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>
                        Please review the highlighted fields before submitting your
                        inquiry.
                      </span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-sm font-semibold text-[#101B35] mb-2"
                      >
                        Name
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
                        aria-describedby={errors.name ? 'contact-name-error' : undefined}
                        placeholder="Your full name"
                        className={`w-full px-4 py-3 text-sm sm:text-base rounded-lg border bg-white text-[#101B35] placeholder:text-slate-400 transition-colors duration-150 focus:outline-none focus:ring-2 ${
                          errors.name
                            ? 'border-red-500 focus:ring-red-200'
                            : 'border-slate-300 focus:border-[#061638] focus:ring-[#E8B52F]/40'
                        }`}
                      />
                      {errors.name && (
                        <p
                          id="contact-name-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-semibold text-[#101B35] mb-2"
                      >
                        Email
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
                        aria-describedby={errors.email ? 'contact-email-error' : undefined}
                        placeholder="you@example.com"
                        className={`w-full px-4 py-3 text-sm sm:text-base rounded-lg border bg-white text-[#101B35] placeholder:text-slate-400 transition-colors duration-150 focus:outline-none focus:ring-2 ${
                          errors.email
                            ? 'border-red-500 focus:ring-red-200'
                            : 'border-slate-300 focus:border-[#061638] focus:ring-[#E8B52F]/40'
                        }`}
                      />
                      {errors.email && (
                        <p
                          id="contact-email-error"
                          className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                        >
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                          <span>{errors.email}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="block text-sm font-semibold text-[#101B35] mb-2"
                    >
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      name="subject"
                      type="text"
                      value={values.subject}
                      onChange={handleChange}
                      onBlur={() => handleBlur('subject')}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={
                        errors.subject ? 'contact-subject-error' : undefined
                      }
                      placeholder="Website, mobile app, software, or UI/UX inquiry"
                      className={`w-full px-4 py-3 text-sm sm:text-base rounded-lg border bg-white text-[#101B35] placeholder:text-slate-400 transition-colors duration-150 focus:outline-none focus:ring-2 ${
                        errors.subject
                          ? 'border-red-500 focus:ring-red-200'
                          : 'border-slate-300 focus:border-[#061638] focus:ring-[#E8B52F]/40'
                      }`}
                    />
                    {errors.subject && (
                      <p
                        id="contact-subject-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.subject}</span>
                      </p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-sm font-semibold text-[#101B35] mb-2"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      value={values.message}
                      onChange={handleChange}
                      onBlur={() => handleBlur('message')}
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={
                        errors.message ? 'contact-message-error' : undefined
                      }
                      placeholder="Tell us about your project or digital goals..."
                      className={`w-full px-4 py-3 text-sm sm:text-base rounded-lg border bg-white text-[#101B35] placeholder:text-slate-400 transition-colors duration-150 resize-y focus:outline-none focus:ring-2 ${
                        errors.message
                          ? 'border-red-500 focus:ring-red-200'
                          : 'border-slate-300 focus:border-[#061638] focus:ring-[#E8B52F]/40'
                      }`}
                    />
                    {errors.message && (
                      <p
                        id="contact-message-error"
                        className="mt-1.5 flex items-center gap-1.5 text-xs font-medium text-red-700"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm sm:text-base font-semibold text-[#061638] bg-[#E8B52F] hover:bg-[#dfb026] rounded-lg border border-[#d6a31d] transition-colors duration-200 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#061638]"
                    >
                      <Send className="w-4 h-4" aria-hidden="true" />
                      <span>Send Message</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
