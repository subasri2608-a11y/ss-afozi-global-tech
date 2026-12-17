import React, { useState } from 'react';
import { ArrowUpRight, MessageCircle, X } from 'lucide-react';
import { motion } from 'motion/react';

interface ConceptProject {
  id: string;
  title: string;
  category: string;
  summary: string;
  features: string[];
  accentHex: string;
  headerBg: string;
}

const CONCEPT_PROJECTS: ConceptProject[] = [
  {
    id: 'textile-store',
    title: 'Textile store',
    category: 'Retail & Apparel',
    summary:
      'A mobile-friendly digital showroom showcasing silk sarees, festive collections, and menswear with instant WhatsApp product inquiry.',
    features: [
      'Category showcase for silk, cotton, and festive wear',
      '1-tap WhatsApp order and fabric availability check',
      'Store hours and Google Maps directions',
    ],
    accentHex: '#B45309',
    headerBg: 'bg-amber-950',
  },
  {
    id: 'coaching-centre',
    title: 'Coaching centre',
    category: 'Education & Tuition',
    summary:
      'A clear academic information site presenting batch timings, subject tracks, and quick admission inquiries for students and parents.',
    features: [
      'Course & weekend batch schedule overview',
      'Direct parent inquiry form and click-to-call button',
      'Exam focus highlights and location map',
    ],
    accentHex: '#1D4ED8',
    headerBg: 'bg-[#0A1233]',
  },
  {
    id: 'clinic',
    title: 'Clinic',
    category: 'Healthcare',
    summary:
      'An accessible clinic website helping patients check consultation hours, specialties, and book visits directly via phone or WhatsApp.',
    features: [
      'Doctor consultation timings and departments',
      'Quick appointment request via WhatsApp',
      'Clear clinic address and emergency contact bar',
    ],
    accentHex: '#0F766E',
    headerBg: 'bg-teal-950',
  },
  {
    id: 'function-hall',
    title: 'Function hall',
    category: 'Events & Hospitality',
    summary:
      'A clean venue showcase featuring seating capacity, dining facilities, photo highlights, and fast date-availability checks.',
    features: [
      'Seating capacity, parking, and AC hall details',
      'Direct WhatsApp date availability check',
      'Embedded map directions for out-of-town guests',
    ],
    accentHex: '#7E22CE',
    headerBg: 'bg-slate-900',
  },
  {
    id: 'livestock-farm',
    title: 'Livestock farm',
    category: 'Agriculture & Dairy',
    summary:
      'A structured farm catalogue presenting healthy livestock breeds, farm care practices, and direct buyer inquiry channels.',
    features: [
      'Breed & stock catalogue with clear descriptions',
      'Direct farm visit scheduling via WhatsApp',
      'Phone call button for bulk and local buyers',
    ],
    accentHex: '#15803D',
    headerBg: 'bg-emerald-950',
  },
  {
    id: 'bakery',
    title: 'Bakery',
    category: 'Food & Confectionery',
    summary:
      'An appetizing daily menu site displaying fresh bakes, custom celebration cakes, and quick pre-order links for local pickup.',
    features: [
      'Custom cake and daily fresh bakes menu',
      '1-tap WhatsApp pre-order for birthday & event cakes',
      'Shop opening hours and local directions',
    ],
    accentHex: '#BE123C',
    headerBg: 'bg-rose-950',
  },
];

export const WorkSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ConceptProject | null>(null);

  return (
    <section
      id="work"
      className="bg-[#F7F8FB] dark:bg-[#060B20] border-b border-slate-200/80 dark:border-white/10 py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-sm font-semibold text-[#996E00] dark:text-[#F2B705] mb-2">
              Work
            </p>
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-extrabold tracking-tight text-[#0A1233] dark:text-white text-balance">
              Selected concept projects
            </h2>
          </div>

          <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md">
            Note: These are concept projects designed to show how we structure clear,
            high-converting websites for local businesses.
          </p>
        </div>

        {/* 6 Browser-Window Concept Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CONCEPT_PROJECTS.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.35,
                delay: index * 0.04,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="rounded-2xl bg-white dark:bg-[#0A1233] border border-slate-200 dark:border-white/10 hover:border-[#F2B705]/70 dark:hover:border-[#F2B705]/60 transition-colors duration-150 overflow-hidden flex flex-col justify-between"
            >
              {/* Browser Window Top Chrome */}
              <div>
                <div className="bg-slate-100 dark:bg-[#060B20] border-b border-slate-200 dark:border-white/10 px-4 py-2.5 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-white/25" />
                    <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-white/25" />
                    <span className="w-2 h-2 rounded-full bg-slate-300 dark:bg-white/25" />
                  </div>
                  <span className="text-[11px] font-medium text-slate-500 dark:text-slate-400 truncate">
                    Concept · {project.category}
                  </span>
                </div>

                {/* Miniature Browser Content Preview */}
                <div
                  aria-hidden="true"
                  className="p-4 bg-slate-50 dark:bg-[#060B20]/60 border-b border-slate-100 dark:border-white/10"
                >
                  <div className="rounded-xl overflow-hidden border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#0A1233]">
                    <div className={`${project.headerBg} px-3.5 py-3 flex items-center justify-between`}>
                      <div className="space-y-1">
                        <div className="h-2 w-20 rounded bg-white/90" />
                        <div className="h-1.5 w-14 rounded bg-[#F2B705]" />
                      </div>
                      <div className="h-5 w-14 rounded bg-[#F2B705]" />
                    </div>
                    <div className="p-3.5 grid grid-cols-3 gap-2">
                      <div className="col-span-2 space-y-1.5">
                        <div className="h-2 w-full rounded bg-slate-200 dark:bg-white/15" />
                        <div className="h-2 w-4/5 rounded bg-slate-200 dark:bg-white/10" />
                        <div className="h-4 w-16 rounded bg-[#0A1233] dark:bg-white/20 mt-2" />
                      </div>
                      <div
                        className="rounded-lg h-12"
                        style={{ backgroundColor: `${project.accentHex}22` }}
                      />
                    </div>
                  </div>
                </div>

                {/* Card Copy */}
                <div className="p-6">
                  <h3 className="font-display text-lg sm:text-xl font-bold text-[#0A1233] dark:text-white mb-2">
                    {project.title}
                  </h3>
                  <p className="text-sm sm:text-base leading-[1.6] text-slate-600 dark:text-slate-300">
                    {project.summary}
                  </p>
                </div>
              </div>

              {/* Card Action */}
              <div className="px-6 pb-6 pt-2">
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-bold text-[#0A1233] dark:text-white bg-[#F7F8FB] dark:bg-[#060B20] hover:bg-[#F2B705] dark:hover:bg-[#F2B705] dark:hover:text-[#0A1233] border border-slate-200 dark:border-white/15 rounded-xl transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705]"
                >
                  <span>View concept scope</span>
                  <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Concept Scope Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="concept-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0A1233]/70 backdrop-blur-xs"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="w-full max-w-lg rounded-2xl bg-white dark:bg-[#0A1233] border border-slate-200 dark:border-white/15 shadow-xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="bg-slate-100 dark:bg-[#060B20] border-b border-slate-200 dark:border-white/10 px-5 py-3.5 flex items-center justify-between gap-4">
              <span className="text-xs font-semibold text-slate-500 dark:text-slate-300">
                Concept Project · {selectedProject.category}
              </span>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close concept preview"
                className="w-9 h-9 rounded-lg inline-flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-slate-200/70 dark:hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6 sm:p-7 space-y-5">
              <div>
                <h3
                  id="concept-modal-title"
                  className="font-display text-2xl font-extrabold text-[#0A1233] dark:text-white mb-2"
                >
                  {selectedProject.title}
                </h3>
                <p className="text-sm sm:text-base leading-[1.65] text-slate-600 dark:text-slate-300">
                  {selectedProject.summary}
                </p>
              </div>

              <div className="border-t border-slate-200 dark:border-white/10 pt-4">
                <p className="font-display text-xs font-bold text-[#996E00] dark:text-[#F2B705] mb-3">
                  Included concept structure
                </p>
                <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-200">
                  {selectedProject.features.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#F2B705] shrink-0"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2 flex flex-col sm:flex-row gap-3">
                <a
                  href={`https://wa.me/919626187999?text=${encodeURIComponent(
                    `Hi SS AFOZI Global Tech, I would like a website similar to the ${selectedProject.title} concept.`
                  )}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 min-h-[48px] inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-bold text-[#0A1233] bg-[#F2B705] hover:bg-[#e0a904] rounded-xl transition-colors duration-150"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Ask for a similar site</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="min-h-[48px] px-5 py-3 text-sm font-semibold text-[#0A1233] dark:text-white bg-slate-100 dark:bg-white/10 hover:bg-slate-200 dark:hover:bg-white/15 rounded-xl transition-colors duration-150 cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
