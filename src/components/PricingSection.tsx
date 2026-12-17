import React from 'react';
import { Check, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

interface PricingTier {
  name: string;
  price: string;
  priceNote?: string;
  subtitle: string;
  highlighted?: boolean;
  features: string[];
  ctaLabel: string;
}

const PRICING_TIERS: PricingTier[] = [
  {
    name: 'Basic',
    price: 'Rs 5,000',
    subtitle: 'Ideal for getting your shop or local service online quickly.',
    features: [
      'One-page website',
      'WhatsApp and call buttons',
      'Google Maps link',
      'Mobile-friendly design',
    ],
    ctaLabel: 'Choose Basic',
  },
  {
    name: 'Standard',
    price: 'Rs 15,000',
    subtitle: 'Complete multi-page business presence with branding assets.',
    highlighted: true,
    features: [
      'Up to 8 pages',
      'Product or service catalogue',
      'Enquiry or booking form',
      'Logo and 3 poster designs',
      '2 months free maintenance',
    ],
    ctaLabel: 'Choose Standard',
  },
  {
    name: 'Premium',
    price: 'Rs 30,000+',
    priceNote: 'Price depends on scope',
    subtitle: 'Tailored software, admin workflows, and full brand launch.',
    features: [
      'Custom website or app',
      'Admin panel or billing tools',
      'Full brand kit',
      'Social media setup',
      '3 months maintenance',
    ],
    ctaLabel: 'Choose Premium',
  },
];

export const PricingSection: React.FC = () => {
  return (
    <section
      id="pricing"
      className="bg-white dark:bg-[#0A1233] border-b border-slate-200/80 dark:border-white/10 py-16 sm:py-20 lg:py-24"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl mb-10 sm:mb-12">
          <p className="text-xs sm:text-sm font-semibold text-[#996E00] dark:text-[#F2B705] mb-2">
            Pricing
          </p>
          <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.25rem] font-extrabold tracking-tight text-[#0A1233] dark:text-white text-balance">
            Clear packages built for local businesses
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {PRICING_TIERS.map((tier, index) => {
            const isHighlighted = Boolean(tier.highlighted);
            const waText = encodeURIComponent(
              `Hi SS AFOZI Global Tech, I am interested in the ${tier.name} package (${tier.price}).`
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
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <h3
                      className={`font-display text-lg font-bold ${
                        isHighlighted ? 'text-white' : 'text-[#0A1233] dark:text-white'
                      }`}
                    >
                      {tier.name}
                    </h3>
                    {isHighlighted && (
                      <span className="text-xs font-bold text-[#F2B705]">
                        Most Popular
                      </span>
                    )}
                  </div>

                  <div className="mb-3">
                    <p
                      className={`font-display text-3xl sm:text-4xl font-extrabold tracking-tight tabular-nums ${
                        isHighlighted
                          ? 'text-[#F2B705]'
                          : 'text-[#0A1233] dark:text-[#F2B705]'
                      }`}
                    >
                      {tier.price}
                    </p>
                    {tier.priceNote && (
                      <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 mt-1">
                        {tier.priceNote}
                      </p>
                    )}
                  </div>

                  <p
                    className={`text-sm sm:text-base leading-[1.6] mb-6 pb-6 border-b ${
                      isHighlighted
                        ? 'text-slate-200 border-white/15'
                        : 'text-slate-600 dark:text-slate-300 border-slate-200 dark:border-white/10'
                    }`}
                  >
                    {tier.subtitle}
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
                  className={`w-full min-h-[50px] inline-flex items-center justify-center gap-2 px-6 py-3.5 text-base font-bold rounded-xl transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B705] ${
                    isHighlighted
                      ? 'bg-[#F2B705] hover:bg-[#e0a904] text-[#0A1233]'
                      : 'bg-[#0A1233] dark:bg-white/10 hover:bg-[#132056] dark:hover:bg-[#F2B705] text-white dark:hover:text-[#0A1233]'
                  }`}
                >
                  <MessageCircle className="w-4 h-4" aria-hidden="true" />
                  <span>{tier.ctaLabel}</span>
                </a>
              </motion.article>
            );
          })}
        </div>

        {/* Note Below Pricing Cards */}
        <div className="mt-8 pt-6 border-t border-slate-200/80 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm text-slate-600 dark:text-slate-300">
          <p className="font-semibold text-[#0A1233] dark:text-white">
            50% advance to start, balance on delivery.
          </p>
          <p className="font-medium text-slate-600 dark:text-slate-300">
            Monthly maintenance plans start at Rs 500.
          </p>
        </div>
      </div>
    </section>
  );
};
