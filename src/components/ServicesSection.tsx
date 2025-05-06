
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Users, ArrowRight, MessageSquare, Share2, Mic, Twitter, Star, FileSearch, Award, TrendingUp } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";

const services = [
  {
    title: "User Acquisition",
    description: "Targeted user acquisition campaigns across Asia with focus on retention and growth.",
    icon: <Users className="h-6 w-6" />,
    features: [
      "Indonesia focused retention campaigns",
      "Pan-Asia scaling campaigns",
      "Telegram Gaming groups & KOLs collaboration",
      "Full KPI tracking with Vexor platform"
    ]
  },
  {
    title: "Tournaments",
    description: "Organize engaging IRL and online tournaments in strategic global locations.",
    icon: <ArrowRight className="h-6 w-6" />,
    features: [
      "IRL events in Brazil, Colombia, Vietnam, Philippines, Indonesia",
      "Online tournaments with high engagement",
      "Professional shoutcasting",
      "Gamenights and live events"
    ]
  },
  {
    title: "KOL Marketing",
    description: "Connect with authentic Web3 gaming influencers who truly engage with your product.",
    icon: <Users className="h-6 w-6" />,
    features: [
      "Web3 KOL activation",
      "Guild collaborations",
      "Authentic influencer partnerships",
      "Community-focused campaigns"
    ]
  },
  {
    title: "Social Media Management",
    description: "Comprehensive social media strategy and execution for gaming projects.",
    icon: <MessageSquare className="h-6 w-6" />,
    features: [
      "Content creation",
      "Community engagement",
      "Reply and outreach services",
      "Monthly analytics and KPI consultation"
    ]
  },
  {
    title: "Discord Community Growth",
    description: "Build vibrant Discord communities with 24/7 engagement and custom gamification.",
    icon: <Share2 className="h-6 w-6" />,
    features: [
      "Community management",
      "Security implementation",
      "Custom bot creation",
      "Gamification and reward systems"
    ]
  },
  {
    title: "Voice Acting",
    description: "Professional voice acting services to bring your game characters to life.",
    icon: <Mic className="h-6 w-6" />,
    features: [
      "Character voiceovers",
      "Multilingual options",
      "Professional recording",
      "Character development"
    ]
  },
  {
    title: "Twitter Shows",
    description: "Engage your audience through professional Twitter Spaces shows and discussions.",
    icon: <Twitter className="h-6 w-6" />,
    features: [
      "Regular Twitter Spaces",
      "Community Q&A sessions",
      "Industry expert guests",
      "Audience building"
    ]
  },
  {
    title: "Strategic Advisory",
    description: "Expert guidance and high-value partnerships for gaming projects.",
    icon: <Star className="h-6 w-6" />,
    features: [
      "Project development guidance",
      "Market positioning",
      "Brand partnerships",
      "Growth strategies"
    ]
  },
  {
    title: "Game Testing & QA",
    description: "Comprehensive game testing to ensure top-tier performance and user experience.",
    icon: <FileSearch className="h-6 w-6" />,
    features: [
      "Functionality testing",
      "Performance optimization",
      "User experience evaluation",
      "Cross-platform compatibility"
    ]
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
        
        <Carousel
          opts={{
            align: "start",
            loop: true,
          }}
          className="w-full"
        >
          <CarouselContent className="-ml-4">
            {services.map((service, index) => (
              <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3 xl:basis-1/3">
                <Card className="bg-gradient-to-b from-gray-900 to-metarealm-black border-metarealm-gold/30 hover:border-metarealm-gold transition-all duration-300 h-full">
                  <CardHeader>
                    <div className="text-metarealm-gold mb-4">{service.icon}</div>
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
                </Card>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="flex justify-center gap-2 mt-8">
            <CarouselPrevious className="relative inset-0 translate-y-0" />
            <CarouselNext className="relative inset-0 translate-y-0" />
          </div>
        </Carousel>
      </div>
    </section>
  );
}
