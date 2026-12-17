import React from 'react';
import { NavbarLogo } from './BrandMarks';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0A1233] text-white border-t border-[#F2B705]/25">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8 py-10 pb-20 sm:pb-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-2">
          <NavbarLogo textClassName="text-white" />
          <p className="text-xs sm:text-sm text-slate-300">
            Surandai, Tamil Nadu, India
          </p>
        </div>

        <p className="text-xs sm:text-sm text-slate-300">
          © 2026 SS AFOZI Global Tech
        </p>
      </div>
    </footer>
  );
};
