
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const services = [
  {
    title: "Game Marketing Strategy",
    description: "Comprehensive marketing plans tailored to your game's unique audience and market position.",
    icon: "🎯",
    features: ["Audience analysis", "Competitive positioning", "Launch strategy"]
  },
  {
    title: "Influencer Campaigns",
    description: "Connect with gaming influencers who will showcase your game to their engaged audiences.",
    icon: "🎮",
    features: ["Influencer matching", "Campaign management", "Performance tracking"]
  },
  {
    title: "Community Management",
    description: "Build and nurture dedicated player communities that champion your game.",
    icon: "👥",
    features: ["Community building", "Engagement strategies", "Player retention"]
  },
  {
    title: "PR & Media Relations",
    description: "Get your game featured in prominent gaming publications and media outlets.",
    icon: "📱",
    features: ["Media outreach", "Press kit creation", "Review coordination"]
  }
];

export default function ServicesSection() {
  return (
    <section id="services" className="py-20 bg-metarealm-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="gold-text">Our Services</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            We offer a comprehensive suite of marketing services designed specifically for game developers and publishers.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <Card key={index} className="bg-gradient-to-b from-gray-900 to-metarealm-black border-metarealm-gold/30 hover:border-metarealm-gold transition-all duration-300 h-full">
              <CardHeader>
                <div className="text-4xl mb-4">{service.icon}</div>
                <CardTitle className="text-metarealm-gold text-xl">{service.title}</CardTitle>
                <CardDescription className="text-gray-400">{service.description}</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2">
                  {service.features.map((feature, fIndex) => (
                    <li key={fIndex} className="flex items-center">
                      <span className="text-metarealm-gold mr-2">✓</span>
                      <span className="text-gray-300">{feature}</span>
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Button variant="outline" className="w-full border-metarealm-gold/50 text-metarealm-gold hover:bg-metarealm-gold/10">
                  Learn More
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <Button className="bg-metarealm-gold hover:bg-metarealm-darkgold text-metarealm-black text-lg px-8 py-6">
            View All Services
          </Button>
        </div>
      </div>
    </section>
  );
}
