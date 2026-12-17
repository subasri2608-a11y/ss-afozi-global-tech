import React from 'react';
import { ExternalLink, Mail, MapPin, MessageCircle, Phone, User } from 'lucide-react';

const GOOGLE_MAPS_URL = 'https://maps.google.com/?q=Surandai,Tamil+Nadu,India';

export const ContactSection: React.FC = () => {
  return (
    <section id="contact" className="bg-white py-16 sm:py-24">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Left Column */}
          <div className="lg:col-span-5">
            <p className="text-xs sm:text-sm font-bold tracking-[0.1em] text-[#996E00] mb-2">
              CONTACT
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-extrabold tracking-tight text-[#0A1233] text-balance mb-4">
              Let’s build something great
            </h2>
            <p className="text-base leading-[1.7] text-slate-600 mb-8 max-w-[44ch]">
              Speak directly with our team to discuss your website, custom software, or AI
              automation requirements.
            </p>

            <a
              href="https://wa.me/919626187999"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto min-h-[52px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-base font-bold text-[#0A1233] bg-[#F2B705] hover:bg-[#e0a904] rounded-xl transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A1233]"
            >
              <MessageCircle className="w-5 h-5" aria-hidden="true" />
              <span>Message on WhatsApp</span>
            </a>
          </div>

          {/* Right Column: Direct Contact Details Card */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl bg-[#F7F8FB] border border-slate-200 p-6 sm:p-8 lg:p-10 grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8">
              {/* Founder & CEO */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#0A1233] border border-[#F2B705]/40 flex items-center justify-center shrink-0">
                  <User className="w-5 h-5 text-[#F2B705]" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-500">Founder &amp; CEO</p>
                  <p className="font-display text-base font-bold text-[#0A1233] mt-1">
                    Subasri S
                  </p>
                </div>
              </div>

              {/* Phone (Tap to Call) */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#0A1233] border border-[#F2B705]/40 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-[#F2B705]" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-500">
                    Phone / WhatsApp
                  </p>
                  <a
                    href="tel:+919626187999"
                    className="inline-block font-display text-base font-bold text-[#0A1233] hover:text-[#996E00] transition-colors duration-150 tabular-nums mt-1 py-0.5"
                  >
                    +91 96261 87999
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#0A1233] border border-[#F2B705]/40 flex items-center justify-center shrink-0">
                  <Mail className="w-5 h-5 text-[#F2B705]" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-500">Email</p>
                  <a
                    href="mailto:ssafoziglobaltech@gmail.com"
                    className="inline-block font-display text-sm sm:text-base font-bold text-[#0A1233] hover:text-[#996E00] transition-colors duration-150 break-all mt-1 py-0.5"
                  >
                    ssafoziglobaltech@gmail.com
                  </a>
                </div>
              </div>

              {/* Location + Google Maps Link */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded-xl bg-[#0A1233] border border-[#F2B705]/40 flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-[#F2B705]" strokeWidth={1.75} aria-hidden="true" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-semibold text-slate-500">Location</p>
                  <p className="font-display text-base font-bold text-[#0A1233] mt-1">
                    Surandai, Tamil Nadu, India
                  </p>
                  <a
                    href={GOOGLE_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#996E00] hover:underline mt-1.5 py-0.5"
                  >
                    <span>Google Maps</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
