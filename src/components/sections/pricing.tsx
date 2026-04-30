"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const tiers = [
  {
    name: "STARTER",
    price: "$599",
    priceLabel: "setup",
    monthly: "$59.99/mo",
    bestFor: "No website yet, or one that's clearly outdated",
    highlighted: false,
    features: [
      "Single landing page (custom-built)",
      "Mobile-first design",
      "Contact form",
      "Google Business integration",
      "5-day launch",
    ],
    note: "Monthly covers hosting + small revisions. Bigger updates billed hourly.",
  },
  {
    name: "PROFESSIONAL",
    price: "$999",
    priceLabel: "setup",
    monthly: "$79.99/mo",
    bestFor: "Existing site that needs a real upgrade",
    highlighted: true,
    features: [
      "Everything in Starter",
      "Project gallery (before/after)",
      "Testimonials section",
      "Custom animations + scroll effects",
      "SEO + Google Analytics setup",
    ],
    note: "Monthly covers hosting + small revisions. Bigger updates billed hourly.",
  },
  {
    name: "PREMIUM",
    price: "$1,299",
    priceLabel: "setup",
    monthly: "$99/mo",
    bestFor: "Decent site that needs a redesign with flare",
    highlighted: false,
    features: [
      "Everything in Professional",
      "Up to 5 pages (services, FAQ, blog, gallery)",
      "Booking integration (Calendly or similar)",
      "Custom illustrations / photo editing",
      "Bilingual (EN/ES) site",
    ],
    note: "Monthly covers hosting + small revisions. Bigger updates billed hourly.",
  },
  {
    name: "CUSTOM",
    price: "$1,599+",
    priceLabel: "starting",
    monthly: "Custom",
    bestFor: "Multi-location, backend, integrations",
    highlighted: false,
    features: [
      "Everything in Premium",
      "Custom backend / CRM",
      "Multi-location support",
      "Custom integrations (Stripe, Twilio, etc.)",
      "Scope and timeline quoted up front",
    ],
    note: "Monthly retainer scoped to the build. Hourly rate disclosed in proposal.",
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

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 items-start">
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
              className={cn(
                "p-6 relative rounded-xl",
                tier.highlighted
                  ? "border-gradient glow-brand md:scale-105 animate-glow-pulse bg-dark"
                  : "card-industrial"
              )}
            >
              {tier.highlighted && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2 btn-gradient border-0 uppercase z-10">
                  Most Popular
                </Badge>
              )}
              <h3 className="font-heading text-xl uppercase tracking-wider mb-4">
                {tier.name}
              </h3>
              <div className="mb-4">
                <span className="text-4xl text-gradient font-bold">
                  {tier.price}
                </span>
                <span className="text-text-muted text-sm ml-2">
                  {tier.priceLabel}
                </span>
                {tier.monthly && (
                  <p className="text-text-secondary text-sm mt-1">
                    + {tier.monthly} retainer
                  </p>
                )}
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
                    <span className="w-5 h-5 rounded-full bg-gradient-to-br from-emerald-500/20 to-emerald-300/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                      <Check
                        size={12}
                        className="text-emerald-500"
                        aria-label="Included"
                      />
                    </span>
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
                  "w-full uppercase font-bold btn-gradient rounded-lg"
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
