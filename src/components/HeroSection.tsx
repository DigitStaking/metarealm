
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';

export default function HeroSection() {
  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToServices = () => {
    const servicesSection = document.getElementById('services');
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative min-h-screen flex items-center bg-hero-pattern bg-cover bg-center">
      <div className="absolute inset-0 bg-gradient-to-b from-metarealm-black/80 to-metarealm-black"></div>
      <div className="container mx-auto px-4 relative z-10 py-20 lg:py-32">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <div className="mb-6 animate-float">
            <img 
              src="/lovable-uploads/2210f57c-011c-473a-8d01-a6f3c74289ce.png" 
              alt="MetaRealm Logo" 
              className="h-32 sm:h-40 w-auto" 
            />
          </div>
          
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 animate-glow">
            <span className="gold-text">Elevate Your Gaming Experience</span>
          </h1>
          
          <p className="text-xl sm:text-2xl mb-8 max-w-2xl text-gray-300">
            Premium marketing solutions for game publishers and developers. 
            We transform gaming projects into industry sensations.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <Button 
              className="bg-metarealm-gold hover:bg-metarealm-darkgold text-metarealm-black text-lg px-8 py-6"
              size="lg"
              onClick={scrollToServices}
            >
              Our Services
            </Button>
            
            <Button 
              variant="outline" 
              className="border-metarealm-gold text-metarealm-gold hover:bg-metarealm-gold/10 text-lg px-8 py-6"
              size="lg"
              onClick={scrollToContact}
            >
              Contact Us <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>
      
      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce">
        <a href="#services" className="text-metarealm-gold hover:text-metarealm-darkgold">
          <svg 
            xmlns="http://www.w3.org/2000/svg" 
            className="h-8 w-8" 
            fill="none" 
            viewBox="0 0 24 24" 
            stroke="currentColor"
          >
            <path 
              strokeLinecap="round" 
              strokeLinejoin="round" 
              strokeWidth={2} 
              d="M19 14l-7 7m0 0l-7-7m7 7V3" 
            />
          </svg>
        </a>
      </div>
    </section>
  );
}
