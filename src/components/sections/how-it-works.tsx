"use client";

import { motion, useReducedMotion } from "framer-motion";
import { MessageSquare, Palette, Code, Rocket } from "lucide-react";

const steps = [
  {
    day: "Day 1",
    icon: MessageSquare,
    title: "Discovery",
    description:
      "30-min call. We learn your business, see your work, talk about your customers. Real conversation, no forms.",
  },
  {
    day: "Day 2-3",
    icon: Palette,
    title: "Design",
    description:
      "Custom mockup of your site — layout, copy, colors, everything. You see it before we build. 2 revision rounds included.",
  },
  {
    day: "Day 3-4",
    icon: Code,
    title: "Build",
    description:
      "We code your site from the mockup. Mobile-first, fast, SEO-ready. No templates.",
  },
  {
    day: "Day 5",
    icon: Rocket,
    title: "Launch",
    description:
      "Your site goes live. You're on Google. We train you to update it. Analytics set up, 2-week support included.",
  },
];

export default function HowItWorks() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="py-20 px-4 bg-dark">
      <div className="max-w-5xl mx-auto">
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-center tracking-wider mb-16">
          How We Build Your Site
        </h2>

        {/* Timeline */}
        <div className="relative">
          {/* Connecting line — desktop */}
          <div className="hidden md:block absolute top-12 left-0 right-0 h-0.5 bg-concrete-gray">
            <motion.div
              className="h-full"
              style={{ background: 'linear-gradient(90deg, #059669, #34D399)' }}
              initial={shouldReduceMotion ? { width: "100%" } : { width: "0%" }}
              whileInView={{ width: "100%" }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              viewport={{ once: true }}
            />
          </div>

          {/* Connecting line — mobile */}
          <div className="md:hidden absolute top-0 bottom-0 left-6 w-0.5 bg-concrete-gray">
            <motion.div
              className="w-full"
              style={{ background: 'linear-gradient(180deg, #059669, #34D399)' }}
              initial={
                shouldReduceMotion ? { height: "100%" } : { height: "0%" }
              }
              whileInView={{ height: "100%" }}
              transition={{ duration: 1.2, ease: "easeOut" }}
              viewport={{ once: true }}
            />
          </div>

          {/* Desktop layout */}
          <div className="hidden md:grid md:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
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
                viewport={{ once: true }}
                className="text-center relative"
              >
                <div className="text-4xl text-gradient font-heading mb-2">
                  {step.day}
                </div>
                <div className="w-10 h-10 mx-auto btn-gradient rounded-lg flex items-center justify-center mb-4 relative z-10">
                  <step.icon
                    size={20}
                    className="text-white"
                    aria-label={step.title}
                  />
                </div>
                <div className="card-industrial p-4">
                  <h3 className="font-bold text-lg mb-2">{step.title}</h3>
                  <p className="text-sm text-text-secondary">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Mobile layout */}
          <div className="md:hidden space-y-8">
            {steps.map((step, i) => (
              <motion.div
                key={step.title}
                initial={
                  shouldReduceMotion
                    ? { opacity: 1, x: 0 }
                    : { opacity: 0, x: -20 }
                }
                whileInView={{ opacity: 1, x: 0 }}
                transition={{
                  duration: 0.5,
                  delay: shouldReduceMotion ? 0 : i * 0.15,
                }}
                viewport={{ once: true }}
                className="flex gap-6 relative"
              >
                <div className="flex-shrink-0 w-12 h-12 btn-gradient rounded-lg flex items-center justify-center relative z-10">
                  <step.icon
                    size={20}
                    className="text-white"
                    aria-label={step.title}
                  />
                </div>
                <div className="card-industrial p-4 flex-1">
                  <span className="text-sm text-gradient font-heading">
                    {step.day}
                  </span>
                  <h3 className="font-bold text-lg">{step.title}</h3>
                  <p className="text-sm text-text-secondary mt-1">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
