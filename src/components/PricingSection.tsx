import React from 'react';
import { Check, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface PackageTier {
  name: 'Basic' | 'Standard' | 'Premium';
  tagline: string;
  highlighted?: boolean;
  features: string[];
}

const PACKAGE_TIERS: PackageTier[] = [
  {
    name: 'Basic',
    tagline: 'Best for small shops',
    features: [
      'One-page website',
      'WhatsApp and call buttons',
      'Google Maps link',
      'Mobile-friendly design',
    ],
  },
  {
    name: 'Standard',
    tagline: 'Most popular',
    highlighted: true,
    features: [
      'Up to 8 pages',
      'Catalogue',
      'Enquiry or booking form',
      'Logo and 3 poster designs',
      '2 months free maintenance',
    ],
  },
  {
    name: 'Premium',
    tagline: 'Best for growing businesses',
    features: [
      'Custom website or app',
      'Admin panel or billing tools',
      'Full brand kit',
      'Social media setup',
      '3 months maintenance',
    ],
  },
];

export const PricingSection: React.FC = () => {
  return (
    <section
      id="packages"
      className="bg-white dark:bg-[#0A1233] border-b border-slate-200/80 dark:border-white/10 py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs sm:text-sm font-semibold text-[#996E00] dark:text-[#F2B705] mb-2">
            Packages
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-extrabold tracking-tight text-[#0A1233] dark:text-white text-balance">
            Our Packages
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PACKAGE_TIERS.map((tier, index) => {
            const isHighlighted = Boolean(tier.highlighted);
            const waText = encodeURIComponent(
              `Hi, I would like a quote for the ${tier.name} plan`
            );

            return (
              <motion.article
                key={tier.name}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.05,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-colors duration-150 ${
                  isHighlighted
                    ? 'bg-[#0A1233] dark:bg-[#101C4D] text-white border-2 border-[#F2B705]'
                    : 'bg-[#F7F8FB] dark:bg-[#060B20] text-[#0A1233] dark:text-white border border-slate-200 dark:border-white/10'
                }`}
              >
                <div>
                  <h3
                    className={`font-display text-2xl font-extrabold mb-2 ${
                      isHighlighted ? 'text-white' : 'text-[#0A1233] dark:text-white'
                    }`}
                  >
                    {tier.name}
                  </h3>

                  <p
                    className={`text-sm sm:text-base font-semibold pb-6 mb-6 border-b ${
                      isHighlighted
                        ? 'text-[#F2B705] border-white/15'
                        : 'text-[#996E00] dark:text-[#F2B705] border-slate-200 dark:border-white/10'
                    }`}
                  >
                    {tier.tagline}
                  </p>

                  <ul className="space-y-3.5 mb-8">
                    {tier.features.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm sm:text-base">
                        <Check
                          className={`w-5 h-5 shrink-0 mt-0.5 ${
                            isHighlighted
                              ? 'text-[#F2B705]'
                              : 'text-[#0A1233] dark:text-[#F2B705]'
                          }`}
                          aria-hidden="true"
                        />
                        <span
                          className={
                            isHighlighted
                              ? 'text-slate-100'
                              : 'text-slate-700 dark:text-slate-200'
                          }
                        >
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={`https://wa.me/919626187999?text=${waText}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full min-h-[50px] inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-bold text-[#0A1233] bg-[#F2B705] hover:bg-[#e0a904] rounded-xl transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0A1233] dark:focus-visible:ring-[#F2B705]"
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>Get a free quote</span>
                </a>
              </motion.article>
            );
          })}
        </div>

        {/* Note Below Package Cards */}
        <p className="mt-8 pt-6 border-t border-slate-200/80 dark:border-white/10 text-sm sm:text-base font-medium text-slate-600 dark:text-slate-300 text-center">
          Every project is quoted individually. Message us for a free, no-obligation
          quote.
        </p>
      </div>
    </section>
  );
};
