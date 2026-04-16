import CTASection from "@/components/home/CTASection";
import FAQ from "@/components/home/FAQ";
import Features from "@/components/home/Features";
import Hero from "@/components/home/Hero";
import HowItWorks from "@/components/home/HowItWorks";
import InnovateSection from "@/components/home/InnovateSection";
import NewFeature from "@/components/home/NewFeature";
import Testimonials from "@/components/home/Testimonials";

export default function Home() {
  return (
    <main>
      <Hero />
      <HowItWorks />
      <NewFeature />
      <Features />
      <InnovateSection />
      <Testimonials />
      <FAQ />
      <CTASection />
    </main>
  );
}
