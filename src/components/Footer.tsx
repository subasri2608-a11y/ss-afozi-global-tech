import React from 'react';
import { OriginalCompanyLogo } from './BrandMarks';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'About Us', href: '#about' },
  { label: 'Vision & Mission', href: '#vision-mission' },
  { label: 'Services', href: '#services' },
  { label: 'Contact', href: '#contact' },
];

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#061638] text-white border-t border-[#E8B52F]/35">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-12 border-b border-white/15">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <OriginalCompanyLogo
              className="px-3.5 py-2 shadow-xs"
              imgClassName="h-11 sm:h-12 w-auto object-contain"
            />

            <p className="font-display text-base font-bold tracking-tight text-white">
              SS AFOZI GLOBAL TECH
            </p>

            <p className="text-sm sm:text-base font-medium text-[#E8B52F]">
              A Future Of Zealous Innovation.
            </p>

            <p className="text-sm text-slate-300">
              Technology • Innovation • Digital
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-semibold text-[#E8B52F] mb-4">
              Navigation
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-200">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#E8B52F] transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8B52F] rounded-sm"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <h3 className="font-display text-sm font-semibold text-[#E8B52F] mb-4">
              Contact Information
            </h3>
            <div className="space-y-3 text-sm text-slate-200">
              <p>
                <span className="text-slate-400">Location: </span>
                Surandai, Tamil Nadu, India.
              </p>
              <p>
                <span className="text-slate-400">Phone: </span>
                <a
                  href="tel:+919626187999"
                  className="hover:text-[#E8B52F] transition-colors duration-200 tabular-nums focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8B52F] rounded-sm"
                >
                  +91 96261 87999
                </a>
              </p>
              <p>
                <span className="text-slate-400">Email: </span>
                <a
                  href="mailto:ssafoziglobaltech@gmail.com"
                  className="hover:text-[#E8B52F] transition-colors duration-200 break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8B52F] rounded-sm"
                >
                  ssafoziglobaltech@gmail.com
                </a>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs sm:text-sm text-slate-300">
          <p>© 2026 SS AFOZI GLOBAL TECH. All Rights Reserved.</p>
          <p className="text-[#E8B52F]/90 font-medium">
            Building a Smarter Digital Tomorrow.
          </p>
        </div>
      </div>
    </footer>
  );
};
