"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Wrench, Check } from "lucide-react";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

const trustItems = [
  "Houston-Based",
  "Bilingual (EN/ES)",
  "Live in 5 Days",
  "No Long-Term Contracts",
];

export default function Hero() {
  const shouldReduceMotion = useReducedMotion();

  const container = {
    hidden: {},
    show: {
      transition: { staggerChildren: shouldReduceMotion ? 0 : 0.1 },
    },
  };

  const item = {
    hidden: shouldReduceMotion
      ? { opacity: 1, y: 0 }
      : { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.34, 1.56, 0.64, 1] as [number, number, number, number] },
    },
  };

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Ambient background blobs */}
      <div className="bg-blob-emerald -top-40 -left-40" aria-hidden="true" />
      <div className="bg-blob-mint -bottom-32 -right-32" aria-hidden="true" />

      {/* SVG cross-hatch background */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern
              id="crosshatch"
              width="20"
              height="20"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 0 0 L 20 20 M 20 0 L 0 20"
                stroke="#10B981"
                strokeWidth="0.5"
                fill="none"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#crosshatch)" />
        </svg>
      </div>

      <motion.div
        className="relative z-10 max-w-4xl mx-auto px-4 py-20 text-center"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Badge */}
        <motion.div variants={item} className="flex justify-center mb-6">
          <span className="border-gradient inline-flex items-center gap-2 bg-emerald-500/10 text-emerald-400 uppercase font-bold tracking-wider text-sm px-4 py-2 rounded-full">
            <Wrench size={16} aria-label="Wrench icon" />
            Built for the trades
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          variants={item}
          className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold uppercase leading-tight tracking-wider mb-6"
        >
          Your Work Speaks for Itself.{" "}
          <span className="text-gradient">
            Now Your Website Will Too.
          </span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          variants={item}
          className="text-lg sm:text-xl text-text-secondary leading-relaxed max-w-2xl mx-auto mb-10"
        >
          Professional websites for Houston tradesmen. No fluff. No corporate
          BS. Just a site that gets you calls.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={item}
          className="flex flex-col sm:flex-row gap-4 justify-center mb-12"
        >
          <a
            href="#contact"
            className={cn(
              buttonVariants(),
              "btn-gradient uppercase font-bold h-12 px-8 text-base rounded-lg"
            )}
          >
            Get Your Free Mockup
          </a>
          <a
            href="#case-study"
            className={cn(
              buttonVariants({ variant: "outline" }),
              "border border-emerald-500/40 text-emerald-400 hover:bg-emerald-500/10 h-12 px-8 text-base rounded-lg"
            )}
          >
            See Our Work &rarr;
          </a>
        </motion.div>

        {/* Trust strip */}
        <motion.div
          variants={item}
          className="pt-8 border-t border-emerald-500/20"
        >
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {trustItems.map((text) => (
              <div
                key={text}
                className="card-industrial flex items-center justify-center gap-2 px-3 py-2"
              >
                <Check
                  size={16}
                  className="text-emerald-500 flex-shrink-0"
                  aria-label="Checkmark"
                />
                <span className="text-sm text-text-secondary">{text}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
