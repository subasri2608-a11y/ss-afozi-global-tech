import React from 'react';
import { Calendar, GraduationCap, MessageCircle, Sparkles, Users } from 'lucide-react';
import { motion } from 'motion/react';

const ACADEMY_HIGHLIGHTS = [
  {
    icon: Calendar,
    title: 'Weekend batches',
    detail: 'Saturday & Sunday classes built for students and working learners.',
  },
  {
    icon: Users,
    title: '15 students per batch',
    detail: 'Small group size so every participant gets direct 1-on-1 guidance.',
  },
  {
    icon: Sparkles,
    title: 'Websites & AI tools',
    detail: 'Build real websites and create practical business content using modern AI tools.',
  },
  {
    icon: GraduationCap,
    title: 'No coding background needed',
    detail: 'Step-by-step hands-on sessions designed from absolute zero experience.',
  },
];

export const AcademySection: React.FC = () => {
  const academyWhatsAppHref =
    'https://wa.me/919626187999?text=Hi%20SS%20AFOZI%20Global%20Tech%2C%20I%20would%20like%20to%20ask%20about%20the%20next%20SS%20AFOZI%20Academy%20weekend%20batch.';

  return (
    <section
      id="academy"
      className="bg-[#F7F8FB] dark:bg-[#060B20] border-b border-slate-200/80 dark:border-white/10 py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Overview + CTA */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-center"
          >
            <p className="text-xs sm:text-sm font-semibold text-[#996E00] dark:text-[#F2B705] mb-2">
              Training &amp; Mentorship
            </p>

            <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-extrabold tracking-tight text-[#0A1233] dark:text-white text-balance mb-5">
              SS AFOZI Academy
            </h2>

            <p className="text-base sm:text-lg leading-[1.65] text-slate-600 dark:text-slate-300 max-w-[54ch] mb-6">
              Hands-on weekend batches of 15 students in Surandai where you learn how to
              build real websites and create professional digital content using AI tools.
            </p>

            <p className="text-sm sm:text-base font-semibold text-[#0A1233] dark:text-slate-200 mb-8">
              No coding background needed — designed for beginners, college students, and
              local business owners.
            </p>

            <div>
              <a
                href={academyWhatsAppHref}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto min-h-[52px] inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-base font-bold text-[#0A1233] bg-[#F2B705] hover:bg-[#e0a904] rounded-xl transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A1233] dark:focus-visible:ring-[#F2B705]"
              >
                <MessageCircle className="w-5 h-5" aria-hidden="true" />
                <span>Ask about the next batch</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Structured 4-Item Program Card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex"
          >
            <div className="w-full rounded-2xl bg-[#0A1233] dark:bg-[#0A1233] border border-[#F2B705]/30 p-6 sm:p-8 text-white grid grid-cols-1 sm:grid-cols-2 gap-6">
              {ACADEMY_HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="rounded-xl bg-white/5 border border-white/10 p-5 flex flex-col justify-between"
                  >
                    <div className="w-10 h-10 rounded-lg bg-[#F2B705]/15 border border-[#F2B705]/40 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-[#F2B705]" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-display text-base font-bold text-white mb-1.5">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-[1.55] text-slate-300">
                        {item.detail}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
