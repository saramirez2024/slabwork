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
    <section className="py-32 px-4 bg-dark relative overflow-hidden">
      {/* Ambient background blobs */}
      <div className="bg-blob-emerald top-0 -left-40" aria-hidden="true" />
      <div className="bg-blob-mint -bottom-20 -right-20" aria-hidden="true" />

      <motion.div
        className="max-w-3xl mx-auto relative z-10"
        initial={initial}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        <div className="border-gradient card-industrial p-12 md:p-16 text-center">
          <h2 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold uppercase leading-tight tracking-wider mb-6">
            Ready to Stop Being{" "}
            <span className="text-gradient">Invisible Online?</span>
          </h2>
          <p className="text-text-secondary text-lg mb-10 max-w-xl mx-auto">
            Get your free website mockup. No credit card. No obligation. Just an
            honest conversation about your business.
          </p>
          <a
            href="#contact"
            className={cn(
              buttonVariants(),
              "btn-gradient font-bold uppercase h-14 px-10 py-4 text-lg rounded-lg animate-glow-pulse hover:scale-105 transition-transform"
            )}
          >
            Get Your Free Mockup Now
          </a>
          <p className="text-text-secondary text-sm mt-8">
            Or call [SAM_PHONE_NUMBER] to talk today &middot;{" "}
            <a
              href="[WHATSAPP_URL]"
              className="text-gradient hover:underline"
            >
              WhatsApp &rarr;
            </a>
          </p>
        </div>
      </motion.div>
    </section>
  );
}
