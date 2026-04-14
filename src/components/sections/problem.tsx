"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BarChart3, Search, DollarSign } from "lucide-react";

const problems = [
  {
    icon: BarChart3,
    title: "Your Competitor Has a Website",
    description:
      "They might do worse work, but they have more calls because people can find them online. You're still relying on word-of-mouth and luck.",
  },
  {
    icon: Search,
    title: "Customers Google You and Find Nothing",
    description:
      "Or worse, they find your broken 2015 Wix site. First impression is everything. A bad website kills deals.",
  },
  {
    icon: DollarSign,
    title: "You're Paying for Generic Templates",
    description:
      "$200+/mo for a GoDaddy site that looks like everyone else. Your work deserves better.",
  },
];

export default function Problem() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-20 px-4 bg-dark-card">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-center tracking-wider mb-12">
          Still Running Your Business Off a Facebook Page?
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {problems.map((problem, i) => (
            <motion.div
              key={problem.title}
              initial={
                shouldReduceMotion
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 20 }
              }
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.5,
                delay: shouldReduceMotion ? 0 : i * 0.15,
              }}
              viewport={{ once: true, margin: "-50px" }}
              className="bg-dark border border-concrete-gray p-6 hover:border-orange-accent hover:shadow-[0_0_30px_rgba(255,107,0,0.4)] transition-all"
            >
              <problem.icon
                size={24}
                className="text-orange-accent mb-4"
                aria-label={problem.title}
              />
              <h3 className="font-bold text-lg mb-2">{problem.title}</h3>
              <p className="text-sm text-text-secondary">
                {problem.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
