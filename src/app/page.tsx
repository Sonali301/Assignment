import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import LogoCloud from "@/components/LogoCloud";
import Features from "@/components/Features";
import CAT from "@/components/CAT";
import HowItWorks from "@/components/HowItWorks";
import Testimonials from "@/components/Testimonials";
import FAQs from "@/components/FAQs";
import LeadCapture from "@/components/LeadCapture";

export default function Home() {
  return (
    <>
      <Hero />
      <Stats />
      <LogoCloud />
      <Features />
      <CAT />
      <HowItWorks />
      <FAQs />
      <Testimonials />
      <LeadCapture />
    </>
  );
}
