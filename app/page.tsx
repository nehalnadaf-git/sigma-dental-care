import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/sections/HeroSection";
import { StatsSection } from "@/sections/StatsSection";
import { GallerySection } from "@/sections/GallerySection";
import { ServicesSection } from "@/sections/ServicesSection";
import { DoctorsSection } from "@/sections/DoctorsSection";
import { TestimonialsSection } from "@/sections/TestimonialsSection";
import { GoogleReviews } from "@/sections/GoogleReviews";
import { FAQSection } from "@/sections/FAQSection";
import { AppointmentCTA } from "@/sections/AppointmentCTA";
import { Footer } from "@/sections/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <HeroSection />
        <StatsSection />
        <GallerySection />
        <ServicesSection />
        <DoctorsSection />
        <TestimonialsSection />
        <GoogleReviews />
        <FAQSection />
        <AppointmentCTA />
      </main>
      <Footer />
    </div>
  );
}
