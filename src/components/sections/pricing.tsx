"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const tiers = [
  {
    name: "STARTER",
    price: "$500",
    priceLabel: "one-time",
    bestFor: "Handymen, small operators",
    highlighted: false,
    features: [
      "5 custom pages",
      "Mobile optimized",
      "Contact form",
      "Google Business integration",
      "5 days to launch",
    ],
    note: null,
  },
  {
    name: "PROFESSIONAL",
    price: "$1,200",
    priceLabel: "one-time",
    bestFor: "Painters, plumbers, contractors",
    highlighted: true,
    features: [
      "All in Starter",
      "Project gallery (before/after)",
      "Testimonials section",
      "SEO optimization",
      "Google Analytics",
      "Free updates for 3 months",
    ],
    note: "After 3 months: optional maintenance from $50/mo, or update it yourself.",
  },
  {
    name: "ENTERPRISE",
    price: "Custom",
    priceLabel: "pricing",
    bestFor: "Larger contractors, teams",
    highlighted: false,
    features: [
      "All in Professional",
      "Appointment booking",
      "Multi-location",
      "Bilingual site",
      "CRM integration",
      "1-month ongoing support",
    ],
    note: null,
  },
];

export default function Pricing() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="pricing" className="py-20 px-4 bg-dark-card">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-center tracking-wider mb-12">
          Pricing That Makes Sense
        </h2>

        <div className="grid md:grid-cols-3 gap-6 items-start">
          {tiers.map((tier, i) => (
            <motion.div
              key={tier.name}
              initial={
                shouldReduceMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 20 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: shouldReduceMotion ? 0 : i * 0.1,
              }}
              viewport={{ once: true }}
              className={`bg-dark border p-6 relative ${
                tier.highlighted
                  ? "border-orange-accent shadow-[0_0_30px_rgba(255,107,0,0.4)] md:scale-105"
                  : "border-concrete-gray"
              }`}
            >
              {tier.highlighted && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 bg-orange-accent text-dark font-bold uppercase">
                  Most Popular
                </Badge>
              )}
              <h3 className="font-heading text-xl uppercase tracking-wider mb-4">
                {tier.name}
              </h3>
              <div className="mb-4">
                <span className="text-4xl text-orange-accent font-bold">
                  {tier.price}
                </span>
                <span className="text-text-muted text-sm ml-2">
                  {tier.priceLabel}
                </span>
              </div>
              <p className="text-text-muted text-xs mb-6">
                Best for: {tier.bestFor}
              </p>
              <ul className="space-y-3 mb-6">
                {tier.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm text-text-secondary"
                  >
                    <Check
                      size={16}
                      className="text-orange-accent flex-shrink-0 mt-0.5"
                      aria-label="Included"
                    />
                    {feature}
                  </li>
                ))}
              </ul>
              {tier.note && (
                <p className="text-text-muted text-xs mb-6">{tier.note}</p>
              )}
              <a
                href="#contact"
                className={cn(
                  buttonVariants(),
                  "w-full uppercase font-bold",
                  tier.highlighted
                    ? "bg-orange-accent text-dark hover:bg-orange-accent/90"
                    : "bg-concrete-gray text-white hover:bg-concrete-gray/80"
                )}
              >
                Get Free Mockup
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
