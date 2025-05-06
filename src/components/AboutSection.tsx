
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-metarealm-black to-gray-900">
      <div className="container mx-auto px-4">
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-center">
            <span className="gold-text">About MetaRealm</span>
          </h2>
          
          <p className="text-gray-300 text-xl text-center max-w-4xl mx-auto mb-12">
            Full service gaming agency empowering the gaming ecosystem through immersive experiences, vibrant communities, and global connections.
          </p>
          
          <div className="grid grid-cols-2 gap-6 mb-8 max-w-4xl mx-auto">
            <div>
              <div className="text-3xl font-bold text-metarealm-gold">50+</div>
              <p className="text-gray-400">Successful Game Launches</p>
            </div>
            
            <div>
              <div className="text-3xl font-bold text-metarealm-gold">100M+</div>
              <p className="text-gray-400">Players Reached</p>
            </div>
            
            <div>
              <div className="text-3xl font-bold text-metarealm-gold">10+</div>
              <p className="text-gray-400">Years of Experience</p>
            </div>
            
            <div>
              <div className="text-3xl font-bold text-metarealm-gold">200+</div>
              <p className="text-gray-400">Industry Partners</p>
            </div>
          </div>
        </div>
        
        <div className="mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
            <span className="gold-text">Meet the Team</span>
          </h2>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="flex flex-col items-center">
                <Avatar className="h-20 w-20 mb-4 border-2 border-metarealm-gold">
                  <AvatarImage src={member.image} alt={member.name} />
                  <AvatarFallback className="bg-gray-800 text-metarealm-gold">
                    {member.name.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <h3 className="text-metarealm-gold font-bold text-lg">{member.name}</h3>
                <p className="text-gray-400 text-sm text-center">{member.role}</p>
              </div>
            ))}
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
