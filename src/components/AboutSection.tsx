
import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronLeft, ChevronRight, Users } from "lucide-react";

export default function AboutSection() {
  const [activeTab, setActiveTab] = useState("mission");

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
    image: "/lovable-uploads/47bbb639-c465-472a-906f-c7ab08900b83.png"
  },
  {
    name: "ETHbyDre",
    role: "Business Developer & Social Media Manager",
    image: "/lovable-uploads/1acd5134-aea4-4b04-a5fd-9dc1a1bae685.png"
  },
  {
    name: "Hoseki",
    role: "Social Media Manager",
    image: "/lovable-uploads/c6d6269e-320d-4822-9cac-f86a12577d37.png"
  },
  {
    name: "Nickytha",
    role: "Indonesia Community & Partnerships Manager",
    image: "/lovable-uploads/c81d7ca5-a0b9-4f9b-83a0-13545524b8a8.png"
  },
  {
    name: "Syl",
    role: "Philippine Community & Partnerships Manager",
    image: "/lovable-uploads/dc1bcaf6-27c2-4c12-8194-63f013c8292b.png"
  },
  {
    name: "The Doctor",
    role: "Discord Engineer & Full-Stack Web Developer",
    image: "/lovable-uploads/a4857e27-7417-44f4-ac22-e1bd8e6ab527.png"
  },
  {
    name: "Elite Beast",
    role: "Community Manager",
    image: "/lovable-uploads/790552fc-7099-471b-92e4-28b082fae65a.png"
  },
  {
    name: "LazyNinja",
    role: "Voice Actor",
    image: "/lovable-uploads/a5c60565-93db-432e-bdf4-3d8ee3a12f15.png"
  },
  {
    name: "Ice",
    role: "Voice Actor & Shoutcaster",
    image: "/lovable-uploads/e640b18f-1010-408a-b2fe-d89577b82a5c.png"
  },
  {
    name: "Darren Elmy",
    role: "Shoutcaster",
    image: "/lovable-uploads/97f23875-cc55-420e-8234-8559d68de2f4.png"
  },
  {
    name: "AndySlaps",
    role: "Shoutcaster",
    image: "/lovable-uploads/3fbe177c-5b77-4430-a804-aff7032b0ae7.png"
  },
  {
    name: "LordArgo",
    role: "Head of Game Testing",
    image: "/lovable-uploads/590d36e4-1574-4f50-99ad-58c21784f6fd.png"
  },
  {
    name: "Himars",
    role: "Advisor (3+ years in Web3 games)",
    image: "/lovable-uploads/d26ef3c8-fc31-4d19-a08a-e57de3523112.png"
  },
  {
    name: "BUNNY",
    role: "Partnerships Manager",
    image: "/lovable-uploads/7a0bb505-46aa-4792-bc2f-825803700ae9.png"
  },
  {
    name: "MaskiDLuffy",
    role: "Partnerships Manager",
    image: "/lovable-uploads/c6dc75f8-05d7-4f2d-9abc-7e8e2b04c239.png"
  },
  {
    name: "Arpan",
    role: "Head of Community Lead",
    image: "/lovable-uploads/d2db67f1-d9d8-45f8-87fd-e9ca78e99829.png"
  },
  {
    name: "Ved",
    role: "Community Lead",
    image: "/lovable-uploads/39fa4b8d-9f93-447e-8528-076ca05b5290.png"
  },
  {
    name: "N!NJA",
    role: "Community Lead",
    image: "/lovable-uploads/0c70423e-79ee-4d7a-8ea2-d79df80debfc.png"
  },
  {
    name: "Bankai",
    role: "Community Lead",
    image: "/lovable-uploads/37023873-dfb6-4efb-8d8d-4d5658a0fee2.png"
  },
  {
    name: "KITTU",
    role: "Community Lead",
    image: "/lovable-uploads/321e2544-4fda-45b2-9178-8ec7c734c68a.png"
  }
];
