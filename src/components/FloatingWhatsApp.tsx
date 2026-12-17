import React from 'react';
import { MessageCircle } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href="https://wa.me/919626187999"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat on WhatsApp with SS AFOZI Global Tech"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 h-12 sm:h-13 px-4 sm:px-5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white shadow-lg border border-emerald-500/40 inline-flex items-center justify-center gap-2 font-display text-sm font-bold transition-transform duration-150 hover:scale-[1.02] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
    >
      <MessageCircle className="w-5 h-5 shrink-0" aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );
};
