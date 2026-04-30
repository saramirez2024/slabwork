"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Wrench, Paintbrush, Droplets, Leaf, HardHat } from "lucide-react";

const audiences = [
  {
    icon: Wrench,
    title: "Handymen",
    description: "Jack-of-all-trades. Show off your range.",
  },
  {
    icon: Paintbrush,
    title: "Painters",
    description: "Color, texture, transformation. Your work is visual. Show it.",
  },
  {
    icon: Droplets,
    title: "Plumbers",
    description:
      "From maintenance to remodels. Build trust with quality photos + upfront pricing.",
  },
  {
    icon: Leaf,
    title: "Landscapers",
    description:
      "Before/after is your superpower. Gallery + portfolio to seal the deal.",
  },
  {
    icon: HardHat,
    title: "Contractors",
    description:
      "General, residential, commercial. One site that covers all your services.",
  },
];

export default function TargetAudience() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-20 px-4 bg-dark-card">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-center tracking-wider mb-12">
          Built for This
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {audiences.map((audience, i) => (
            <motion.div
              key={audience.title}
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
              className="card-industrial p-6 text-center hover:border-emerald-500/50 hover:shadow-[0_0_30px_rgba(16,185,129,0.25)] transition-all"
            >
              <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-gradient-to-br from-emerald-500/20 to-emerald-300/20 mx-auto mb-4">
                <audience.icon
                  size={24}
                  className="text-emerald-500"
                  aria-label={audience.title}
                />
              </div>
              <h3 className="font-bold text-sm mb-2">{audience.title}</h3>
              <p className="text-xs text-text-secondary">
                {audience.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
