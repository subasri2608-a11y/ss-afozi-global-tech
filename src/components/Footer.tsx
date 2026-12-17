import React from 'react';
import { NavbarLogo } from './BrandMarks';

const FOOTER_LINKS = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Packages', href: '#packages' },
  { label: 'Academy', href: '#academy' },
  { label: 'Contact', href: '#contact' },
];

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0A1233] text-white border-t border-[#F2B705]/30">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 pb-24 sm:pb-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-10 border-b border-white/15">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <NavbarLogo textClassName="text-white" />
            <p className="text-sm leading-[1.65] text-slate-300 max-w-sm">
              Websites, custom apps, AI tools, and practical branding for local
              businesses in Surandai, Tamil Nadu, India.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <h3 className="font-display text-sm font-bold text-[#F2B705] mb-4">
              Explore
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-200">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#F2B705] transition-colors duration-150 py-0.5 inline-block"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4 space-y-2.5 text-sm text-slate-200">
            <h3 className="font-display text-sm font-bold text-[#F2B705] mb-4">
              Contact
            </h3>
            <p>Founder &amp; CEO: Subasri S</p>
            <p>
              Phone:{' '}
              <a
                href="tel:+919626187999"
                className="hover:text-[#F2B705] transition-colors duration-150 tabular-nums"
              >
                +91 96261 87999
              </a>
            </p>
            <p>
              Email:{' '}
              <a
                href="mailto:ssafoziglobaltech@gmail.com"
                className="hover:text-[#F2B705] transition-colors duration-150 break-all"
              >
                ssafoziglobaltech@gmail.com
              </a>
            </p>
            <p>Location: Surandai, Tamil Nadu, India</p>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs sm:text-sm text-slate-300">
          <p>© 2026 SS AFOZI Global Tech</p>
          <p className="text-slate-400">Surandai, Tamil Nadu, India</p>
        </div>
      </div>
    </footer>
  );
};
