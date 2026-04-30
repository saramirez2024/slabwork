"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/ui/button";

export default function CaseStudy() {
  const shouldReduceMotion = useReducedMotion();

  const initial = shouldReduceMotion
    ? { opacity: 1, y: 0 }
    : { opacity: 0, y: 20 };

  return (
    <section id="case-study" className="py-20 px-4 bg-dark-card">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-center tracking-wider mb-12">
          See It in Action
        </h2>

        <div className="border-gradient rounded-xl p-1">
          <div className="grid md:grid-cols-2 gap-8 items-center bg-dark-card rounded-xl p-6 md:p-8">
            {/* Image placeholder */}
            <motion.div
              initial={initial}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              viewport={{ once: true }}
              className="bg-concrete-gray aspect-video flex items-center justify-center rounded-lg glow-emerald border border-emerald-500/30"
            >
              <span className="text-text-muted text-sm">
                [Client website screenshot]
              </span>
            </motion.div>

            {/* Content */}
            <motion.div
              initial={initial}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: shouldReduceMotion ? 0 : 0.15 }}
              viewport={{ once: true }}
            >
              <p className="text-gradient font-bold text-lg mb-4">
                [PLACEHOLDER — Replace with first real client name]
              </p>
              <blockquote className="italic text-lg text-text-secondary mb-6">
                &ldquo;[PLACEHOLDER — Replace with first real client testimonial
                after 30 days]&rdquo;
              </blockquote>
              <p className="text-text-secondary text-sm mb-6">
                Handyman in southwest Houston. Wanted to stop chasing jobs and let
                customers find him.
              </p>
              <div className="space-y-2 mb-8">
                <div className="card-industrial p-3 rounded-lg">
                  <p className="text-text-secondary text-sm">
                    <span className="text-gradient font-bold">Leads:</span>{" "}
                    [PLACEHOLDER — Real lead count after 30 days]
                  </p>
                </div>
                <div className="card-industrial p-3 rounded-lg">
                  <p className="text-text-secondary text-sm">
                    <span className="text-gradient font-bold">ROI:</span>{" "}
                    [PLACEHOLDER — Real ROI metric]
                  </p>
                </div>
                <div className="card-industrial p-3 rounded-lg">
                  <p className="text-text-secondary text-sm">
                    <span className="text-gradient font-bold">Bookings:</span>{" "}
                    [PLACEHOLDER — Real booking metric]
                  </p>
                </div>
              </div>
              <a
                href="#contact"
                className={cn(
                  buttonVariants(),
                  "btn-gradient uppercase font-bold rounded-lg"
                )}
              >
                Get the Same Results
              </a>
            </motion.div>
          </div>
        </div>

        {/* Below case study */}
        <div className="text-center mt-12 text-text-secondary">
          Want to be our first success story?{" "}
          <a
            href="#contact"
            className="text-gradient hover:underline font-bold"
          >
            Get your free mockup &rarr;
          </a>
        </div>
      </div>
    </section>
  );
}
