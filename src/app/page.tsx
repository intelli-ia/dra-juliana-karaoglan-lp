import HeroSection from "@/components/Hero";
import TestimonialsSection from "@/components/Testimonials";
import ForWhomSection from "@/components/Services";
import JourneySection from "@/components/Journey";
import DraJulianaSection from "@/components/DraJuliana";
import LocationsSection from "@/components/Locations";
import FAQSection from "@/components/FAQ";
import { FinalCTASection } from "@/components/FinalCTA";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TestimonialsSection />
      <ForWhomSection />
      <JourneySection />
      <DraJulianaSection />
      <LocationsSection />
      <FAQSection />
      <FinalCTASection />
    </>
  );
}
