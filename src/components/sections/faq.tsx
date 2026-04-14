"use client";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Won't a custom site be super expensive?",
    a: "No. Flat fee ($500-$1,200 depending on scope), not monthly subscriptions like GoDaddy or Wix. You own your site.",
  },
  {
    q: "How do I update my site if I'm not a coder?",
    a: "We set you up with an easy dashboard. Change photos, prices, hours — no code. We also offer update support.",
  },
  {
    q: "Is your site SEO friendly?",
    a: "Every site: mobile-first, fast load times, semantic HTML, meta tags, local schema. We also set up Google Business + Analytics.",
  },
  {
    q: "Do you build bilingual sites?",
    a: "Yes. English default, Spanish on the same domain (/es) or separate. Other languages available too.",
  },
  {
    q: "What if I hate the mockup?",
    a: "That's why we mockup first. You see everything before we code. 2 revision rounds included. Major changes = small additional fee.",
  },
  {
    q: "Can you integrate booking / CRM / payment?",
    a: "Professional tier and up: Calendly, Stripe, Square, Zapier — whatever works for your business.",
  },
  {
    q: "Do you do ongoing maintenance?",
    a: "Professional includes 3 months free updates. After that, optional maintenance from $50/mo. Never required — you can update it yourself or come back anytime.",
  },
  {
    q: "Are there long-term contracts?",
    a: "No long-term contracts. All work is project-based with a one-time fee. Optional monthly maintenance is available but never required. You own your site outright.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="py-20 px-4 bg-dark">
      <div className="max-w-3xl mx-auto">
        <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold uppercase text-center tracking-wider mb-12">
          Questions?
        </h2>

        <Accordion className="space-y-2">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`faq-${i}`}
              className="border-concrete-gray"
            >
              <AccordionTrigger className="font-bold hover:text-orange-accent text-left">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-text-secondary text-sm">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}
