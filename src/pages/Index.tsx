
import { useEffect } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ServicesSection from "@/components/ServicesSection";
import AboutSection from "@/components/AboutSection";
import ClientsSection from "@/components/ClientsSection";
import ContactSection from "@/components/ContactSection";
import PrivacyPolicy from "@/components/PrivacyPolicy";
import Footer from "@/components/Footer";

const Index = () => {
  useEffect(() => {
    document.title = "MetaRealm - Premium Game Marketing Agency";
  }, []);

  return (
    <div className="min-h-screen bg-metarealm-black text-metarealm-gold">
      <Navbar />
      <HeroSection />
      <ServicesSection />
      <AboutSection />
      <ClientsSection />
      <ContactSection />
      <PrivacyPolicy />
      <Footer />
    </div>
  );
};

export default Index;
