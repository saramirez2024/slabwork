"use client";

import { useState, type FormEvent } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

type FormState = "idle" | "submitting" | "success" | "error";

const tradeTypes = [
  "Handyman",
  "Painter",
  "Landscaper",
  "Plumber",
  "Concrete",
  "Contractor",
  "HVAC",
  "Electrician",
  "Other",
];

export default function Contact() {
  const shouldReduceMotion = useReducedMotion();
  const [formState, setFormState] = useState<FormState>("idle");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [tradeType, setTradeType] = useState("");
  const [description, setDescription] = useState("");

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();

    if (!name.trim() || !phone.trim() || !tradeType) return;

    setFormState("submitting");

    try {
      const res = await fetch("[FORM_SUBMISSION_URL]", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          phone,
          email,
          trade_type: tradeType,
          description,
          timestamp: new Date().toISOString(),
        }),
      });

      if (!res.ok) throw new Error("Submission failed");
      setFormState("success");
    } catch {
      setFormState("error");
    }
  }

  const initial = shouldReduceMotion
    ? { opacity: 1, y: 0 }
    : { opacity: 0, y: 20 };

  if (formState === "success") {
    return (
      <section id="contact" className="py-24 px-4 bg-dark">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="font-heading text-3xl sm:text-4xl font-bold uppercase tracking-wider mb-4 text-gradient">
            Thanks!
          </h2>
          <p className="text-text-secondary text-lg">
            We&apos;ll be in touch within 24 hours.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section id="contact" className="py-24 px-4 bg-dark">
      <motion.div
        className="max-w-2xl mx-auto"
        initial={initial}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        viewport={{ once: true }}
      >
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-center tracking-wider mb-4">
          Get Your Free Website Mockup
        </h2>
        <p className="text-text-secondary text-center mb-10">
          Tell us about your business. We&apos;ll create a custom mockup of your
          new site, free.
        </p>

        <div className="border-gradient card-industrial p-6 md:p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label htmlFor="contact-name" className="sr-only">
                Full name
              </label>
              <Input
                id="contact-name"
                type="text"
                placeholder="Your name"
                aria-label="Full name"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                disabled={formState === "submitting"}
                className="bg-dark border-concrete-gray text-white placeholder:text-text-muted h-12 focus:ring-emerald-500/50 focus:border-emerald-500/50"
              />
            </div>

            <div>
              <label htmlFor="contact-phone" className="sr-only">
                Phone number
              </label>
              <Input
                id="contact-phone"
                type="tel"
                placeholder="(713) 555-0123"
                aria-label="Phone number"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                disabled={formState === "submitting"}
                className="bg-dark border-concrete-gray text-white placeholder:text-text-muted h-12 focus:ring-emerald-500/50 focus:border-emerald-500/50"
              />
            </div>

            <div>
              <label htmlFor="contact-email" className="sr-only">
                Email
              </label>
              <Input
                id="contact-email"
                type="email"
                placeholder="your@email.com"
                aria-label="Email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                disabled={formState === "submitting"}
                className="bg-dark border-concrete-gray text-white placeholder:text-text-muted h-12 focus:ring-emerald-500/50 focus:border-emerald-500/50"
              />
            </div>

            <div>
              <label htmlFor="contact-trade" className="sr-only">
                Trade type
              </label>
              <select
                id="contact-trade"
                aria-label="Trade type"
                required
                value={tradeType}
                onChange={(e) => setTradeType(e.target.value)}
                disabled={formState === "submitting"}
                className="w-full h-12 px-3 bg-dark border border-concrete-gray text-white rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500/50"
              >
                <option value="" disabled>
                  Select your trade
                </option>
                {tradeTypes.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="contact-description" className="sr-only">
                Brief description
              </label>
              <textarea
                id="contact-description"
                placeholder="Tell us about your business..."
                aria-label="Brief description of your business"
                maxLength={500}
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                disabled={formState === "submitting"}
                rows={4}
                className="w-full px-3 py-3 bg-dark border border-concrete-gray text-white rounded-md placeholder:text-text-muted focus:outline-none focus:ring-2 focus:ring-emerald-500/50 resize-none"
              />
            </div>

            {formState === "error" && (
              <p className="text-red-400 text-sm">
                Something went wrong. Please try again or call [SAM_PHONE_NUMBER].
              </p>
            )}

            <Button
              type="submit"
              disabled={formState === "submitting"}
              className="w-full sm:max-w-sm mx-auto block btn-gradient uppercase font-bold h-12 text-base rounded-lg"
            >
              {formState === "submitting" ? (
                <span className="flex items-center gap-2">
                  <svg
                    className="animate-spin h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                    />
                  </svg>
                  Sending...
                </span>
              ) : (
                "Get My Free Mockup"
              )}
            </Button>
          </form>
        </div>

        <p className="text-text-secondary text-sm text-center mt-8">
          Prefer to talk? Call [SAM_PHONE_NUMBER] or text us on{" "}
          <a
            href="[WHATSAPP_URL]"
            className="text-gradient hover:underline"
          >
            WhatsApp &rarr;
          </a>
        </p>
      </motion.div>
    </section>
  );
}
