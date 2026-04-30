"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Code, Zap, BarChart3, Globe, MessageSquare, Users } from "lucide-react";

const features = [
  {
    icon: Code,
    title: "Beautiful, Mobile-First Design",
    description:
      "No boring templates. Your site looks like your work — bold, professional, built for conversion.",
  },
  {
    icon: Zap,
    title: "Live in 5 Days",
    description:
      "We don't waste time. Your site goes live fast so you start getting calls immediately.",
  },
  {
    icon: BarChart3,
    title: "Built for Leads",
    description:
      "Every button, form, and CTA designed to turn visitors into customers. No vanity metrics.",
  },
  {
    icon: Globe,
    title: "Google Friendly",
    description:
      'SEO-optimized so customers find you when they search "handyman near me" or "plumber Houston."',
  },
  {
    icon: MessageSquare,
    title: "Easy to Update",
    description:
      "Add photos, update pricing, change service areas. No code needed. Your site, your control.",
  },
  {
    icon: Users,
    title: "Bilingual Ready",
    description:
      "Serve English and Spanish customers. Built in from day one, not bolted on later.",
  },
];

export default function Features() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section id="features" className="py-20 px-4 bg-dark">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-center tracking-wider mb-12">
          What You Actually Get
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <motion.div
              key={feature.title}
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
              viewport={{ once: true, margin: "-50px" }}
              className="card-industrial accent-bar-top p-6 pt-8 hover:border-emerald-500/50 hover:shadow-[0_0_40px_rgba(16,185,129,0.35),0_0_80px_rgba(52,211,153,0.12)] transition-all"
            >
              <div className="w-10 h-10 rounded-lg flex items-center justify-center bg-gradient-to-br from-emerald-500/20 to-emerald-300/20 mb-4">
                <feature.icon
                  size={24}
                  className="text-emerald-500"
                  aria-label={feature.title}
                />
              </div>
              <h3 className="font-bold text-lg mb-2">{feature.title}</h3>
              <p className="text-sm text-text-secondary">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
