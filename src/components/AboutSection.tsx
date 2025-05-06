
import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, Users } from "lucide-react";

export default function AboutSection() {
  const [activeTab, setActiveTab] = useState("mission");

  const featuredTeam = [
    {
      name: "Digitstak",
      role: "Founder & CEO",
      image: ""
    },
    {
      name: "ETHbyDre",
      role: "Business Developer & Social Media Manager",
      image: ""
    },
    {
      name: "Hoseki",
      role: "Social Media Manager",
      image: ""
    },
    {
      name: "Nickytha",
      role: "Indonesia Community & Partnerships Manager",
      image: ""
    },
    {
      name: "Syl",
      role: "Philippine Community & Partnerships Manager",
      image: ""
    },
    {
      name: "The Doctor",
      role: "Discord Engineer & Full-Stack Web Developer",
      image: ""
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-metarealm-black to-gray-900">
      <div className="container mx-auto px-4">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
            <span className="gold-text">About MetaRealm</span>
          </h2>
          
          <div className="flex flex-wrap justify-center gap-4 mb-8">
            <Button 
              variant={activeTab === "mission" ? "default" : "outline"} 
              className={activeTab === "mission" ? "bg-metarealm-gold text-metarealm-black" : "border-metarealm-gold text-metarealm-gold"}
              onClick={() => setActiveTab("mission")}
            >
              Our Mission
            </Button>
            <Button 
              variant={activeTab === "network" ? "default" : "outline"} 
              className={activeTab === "network" ? "bg-metarealm-gold text-metarealm-black" : "border-metarealm-gold text-metarealm-gold"}
              onClick={() => setActiveTab("network")}
            >
              Our Network
            </Button>
            <Button 
              variant={activeTab === "approach" ? "default" : "outline"} 
              className={activeTab === "approach" ? "bg-metarealm-gold text-metarealm-black" : "border-metarealm-gold text-metarealm-gold"}
              onClick={() => setActiveTab("approach")}
            >
              Our Approach
            </Button>
          </div>
          
          <div className="max-w-4xl mx-auto mb-12 min-h-[200px]">
            {activeTab === "mission" && (
              <div className="animate-fade-in space-y-4 text-gray-300">
                <p className="text-xl text-center">
                  Full service gaming agency empowering the gaming ecosystem through immersive experiences, vibrant communities, and global connections.
                </p>
                <p className="text-lg">
                  At MetaRealm, we're passionate about transforming the gaming landscape by creating meaningful connections between players, developers, and communities. Our mission is to elevate gaming experiences through innovative marketing strategies, community building, and global networking.
                </p>
                <p className="text-lg">
                  We believe that games are more than just entertainment – they're powerful platforms for connection, creativity, and growth. Through our specialized services, we help game developers realize their full potential and connect with the audiences who will love their creations.
                </p>
              </div>
            )}
            
            {activeTab === "network" && (
              <div className="animate-fade-in space-y-4 text-gray-300">
                <p className="text-xl text-center">
                  We've built a powerful network of 150+ guilds and top KOLs in the Web3 space, engaging over 400K gamers across Asia.
                </p>
                <p className="text-lg">
                  Our extensive network spans across Indonesia, Philippines, Vietnam, and other key Asian markets, allowing us to deliver targeted campaigns with significant reach and engagement. By cultivating genuine relationships with gaming communities, we've developed a trusted ecosystem that generates authentic excitement for new gaming experiences.
                </p>
                <p className="text-lg">
                  Through our network, we facilitate connections between game developers and their ideal audience, creating opportunities for meaningful engagement that drives long-term success.
                </p>
              </div>
            )}
            
            {activeTab === "approach" && (
              <div className="animate-fade-in space-y-4 text-gray-300">
                <p className="text-xl text-center">
                  Our approach combines deep gaming industry knowledge with innovative marketing strategies to create tailored solutions for each project.
                </p>
                <p className="text-lg">
                  We begin by understanding your game's unique value proposition and target audience. From there, we craft custom strategies that leverage our network, expertise, and creative capabilities to achieve your specific goals.
                </p>
                <p className="text-lg">
                  Whether you're looking to build pre-launch hype, increase player acquisition, boost retention, or develop an engaged community, our team works as an extension of yours to deliver measurable results and lasting impact.
                </p>
              </div>
            )}
          </div>
        </div>
        
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            <span className="gold-text">Meet Our Team</span>
          </h2>
          
          <div className="relative max-w-5xl mx-auto">
            <div className="flex items-center mb-8 justify-center">
              <Users className="h-6 w-6 text-metarealm-gold mr-3" />
              <p className="text-gray-300 text-xl">
                A diverse team of gaming enthusiasts, marketers, and community builders
              </p>
            </div>
            
            <Carousel
              opts={{
                align: "start",
              }}
              className="w-full"
            >
              <CarouselContent className="-ml-4">
                {teamMembers.map((member, index) => (
                  <CarouselItem key={index} className="pl-4 md:basis-1/2 lg:basis-1/3">
                    <Card className="bg-gradient-to-b from-gray-900 to-metarealm-black border-metarealm-gold/30">
                      <CardContent className="flex flex-col items-center p-6">
                        <Avatar className="h-20 w-20 mb-4 border-2 border-metarealm-gold">
                          <AvatarImage src={member.image} alt={member.name} />
                          <AvatarFallback className="bg-gray-800 text-metarealm-gold">
                            {member.name.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <h3 className="text-metarealm-gold font-bold text-lg">{member.name}</h3>
                        <p className="text-gray-400 text-sm text-center">{member.role}</p>
                      </CardContent>
                    </Card>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <div className="flex justify-center gap-2 mt-4">
                <CarouselPrevious className="relative inset-0 translate-y-0" />
                <CarouselNext className="relative inset-0 translate-y-0" />
              </div>
            </Carousel>
          </div>
        </div>
      </div>
    </section>
  );
}

const teamMembers = [
  {
    name: "Digitstak",
    role: "Founder & CEO",
    image: ""
  },
  {
    name: "ETHbyDre",
    role: "Business Developer & Social Media Manager",
    image: ""
  },
  {
    name: "Hoseki",
    role: "Social Media Manager",
    image: ""
  },
  {
    name: "Nickytha",
    role: "Indonesia Community & Partnerships Manager",
    image: ""
  },
  {
    name: "Syl",
    role: "Philippine Community & Partnerships Manager",
    image: ""
  },
  {
    name: "The Doctor",
    role: "Discord Engineer & Full-Stack Web Developer",
    image: ""
  },
  {
    name: "Elite Beast",
    role: "Community Manager",
    image: ""
  },
  {
    name: "LazyNinja",
    role: "Voice Actor",
    image: ""
  },
  {
    name: "Ice",
    role: "Voice Actor & Shoutcaster",
    image: ""
  },
  {
    name: "Darren Elmy",
    role: "Shoutcaster",
    image: ""
  },
  {
    name: "AndySlaps",
    role: "Shoutcaster",
    image: ""
  },
  {
    name: "LordArgo",
    role: "Head of Game Testing",
    image: ""
  },
  {
    name: "Himars",
    role: "Advisor (3+ years in Web3 games)",
    image: ""
  },
  {
    name: "BUNNY",
    role: "Partnerships Manager",
    image: ""
  },
  {
    name: "MaskiDLuffy",
    role: "Partnerships Manager",
    image: ""
  },
  {
    name: "Arpan",
    role: "Head of Community Lead",
    image: ""
  },
  {
    name: "Ved",
    role: "Community Lead",
    image: ""
  },
  {
    name: "N!NJA",
    role: "Community Lead",
    image: ""
  },
  {
    name: "Bankai",
    role: "Community Lead",
    image: ""
  },
  {
    name: "KITTU",
    role: "Community Lead",
    image: ""
  }
];
