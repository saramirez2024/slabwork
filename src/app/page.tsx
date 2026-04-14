import Hero from "@/components/sections/hero";
import Problem from "@/components/sections/problem";
import Features from "@/components/sections/features";
import CaseStudy from "@/components/sections/case-study";
import Contact from "@/components/sections/contact";
import Pricing from "@/components/sections/pricing";
import HowItWorks from "@/components/sections/how-it-works";
import TargetAudience from "@/components/sections/target-audience";
import FAQ from "@/components/sections/faq";
import FinalCTA from "@/components/sections/final-cta";

export default function Home() {
  return (
    <main id="main" className="w-full">
      <Hero />
      <Problem />
      <Features />
      <CaseStudy />
      <Contact />
      <Pricing />
      <HowItWorks />
      <TargetAudience />
      <FAQ />
      <FinalCTA />
    </main>
  );
}
