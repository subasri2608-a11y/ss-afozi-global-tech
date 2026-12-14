import React from 'react';
import { Globe, Target } from 'lucide-react';
import { motion } from 'motion/react';

export const VisionMissionSection: React.FC = () => {
  return (
    <section
      id="vision-mission"
      className="bg-[#F8FAFC] border-y border-slate-200/80 py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs sm:text-sm font-semibold tracking-wide text-[#9A720E] mb-2">
            Purpose &amp; Direction
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-bold tracking-tight text-[#101B35] text-balance">
            Our Vision &amp; Mission
          </h2>
        </div>

        {/* Two Balanced Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {/* Vision Card */}
          <motion.article
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white rounded-2xl border border-slate-200 hover:border-[#E8B52F]/70 transition-colors duration-200 p-7 sm:p-9 flex flex-col"
          >
            <div className="w-12 h-12 rounded-xl bg-[#061638] border border-[#E8B52F]/35 flex items-center justify-center mb-6 shrink-0">
              <Globe className="w-6 h-6 text-[#E8B52F]" aria-hidden="true" />
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#101B35] mb-4">
              Our Vision
            </h3>

            <p className="text-base leading-[1.7] text-[#444444]">
              To become a trusted global technology brand by creating innovative digital
              products and delivering meaningful technology solutions that make a positive
              difference.
            </p>
          </motion.article>

          {/* Mission Card */}
          <motion.article
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="bg-white rounded-2xl border border-slate-200 hover:border-[#E8B52F]/70 transition-colors duration-200 p-7 sm:p-9 flex flex-col"
          >
            <div className="w-12 h-12 rounded-xl bg-[#061638] border border-[#E8B52F]/35 flex items-center justify-center mb-6 shrink-0">
              <Target className="w-6 h-6 text-[#E8B52F]" aria-hidden="true" />
            </div>

            <h3 className="font-display text-xl sm:text-2xl font-bold text-[#101B35] mb-4">
              Our Mission
            </h3>

            <p className="text-base leading-[1.7] text-[#444444]">
              Our mission is to deliver quality digital solutions, create user-friendly
              experiences and support businesses in their digital growth through
              creativity, technology and continuous innovation.
            </p>
          </motion.article>
        </div>
      </div>
    </section>
  );
};
