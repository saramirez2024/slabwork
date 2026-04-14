"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export default function FinalCTA() {
  const shouldReduceMotion = useReducedMotion();

  const initial = shouldReduceMotion
    ? { opacity: 1, y: 0 }
    : { opacity: 0, y: 20 };

  return (
    <section className="py-32 px-4 bg-dark">
      <motion.div
        className="max-w-3xl mx-auto text-center"
        initial={initial}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold uppercase leading-tight tracking-wider mb-6">
          Ready to Stop Being Invisible Online?
        </h2>
        <p className="text-text-secondary text-lg mb-10 max-w-xl mx-auto">
          Get your free website mockup. No credit card. No obligation. Just an
          honest conversation about your business.
        </p>
        <a
          href="#contact"
          className={cn(
            buttonVariants(),
            "bg-orange-accent text-dark font-bold uppercase h-14 px-12 text-lg hover:bg-orange-accent/90 hover:scale-105 transition-transform"
          )}
        >
          Get Your Free Mockup Now
        </a>
        <p className="text-text-secondary text-sm mt-8">
          Or call [SAM_PHONE_NUMBER] to talk today &middot;{" "}
          <a
            href="[WHATSAPP_URL]"
            className="text-orange-accent hover:underline"
          >
            WhatsApp &rarr;
          </a>
        </p>
      </motion.div>
    </section>
  );
}
