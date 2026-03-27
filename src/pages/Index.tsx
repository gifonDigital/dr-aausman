import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ProfessionSection from "@/components/ProfessionSection";
import TimelineSection from "@/components/TimelineSection";
import OrganizationsSection from "@/components/OrganizationsSection";
import QuoteSection from "@/components/QuoteSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <ProfessionSection />
      <TimelineSection />
      <QuoteSection />
      <OrganizationsSection />
      <ContactSection />
      <Footer />
    </div>
  );
};

export default Index;
