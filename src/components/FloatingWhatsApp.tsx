import React from 'react';
import { MessageCircle } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  return (
    <a
      href="https://wa.me/919626187999"
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Message on WhatsApp"
      className="fixed bottom-4 right-4 z-40 h-11 px-3.5 rounded-xl bg-[#15803D] hover:bg-[#166534] text-white shadow-md border border-white/15 inline-flex items-center justify-center gap-1.5 font-display text-xs font-bold transition-transform duration-150 hover:scale-[1.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
    >
      <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
      <span>WhatsApp</span>
    </a>
  );
};
