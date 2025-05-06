
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Award, TrendingUp } from "lucide-react";

const testimonials = [
  {
    quote: "MetaRealm transformed our game launch from a modest release into a major event. Their strategic approach to influencer partnerships and community building helped us exceed our player acquisition goals by 200%.",
    author: "Sarah Chen",
    title: "Marketing Director, Quantum Games",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    quote: "Working with the MetaRealm team was a game-changer for our indie studio. Their understanding of the gaming market and player psychology helped us position our unique title effectively in a crowded marketplace.",
    author: "Michael Torres",
    title: "Lead Developer, Horizon Studios",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    quote: "The community management services provided by MetaRealm have been instrumental in maintaining player engagement post-launch. Their team feels like a natural extension of our own.",
    author: "Emma Watson",
    title: "Community Director, Epic Games",
    avatar: "https://randomuser.me/api/portraits/women/65.jpg"
  }
];

const tournamentCampaigns = [
  { game: "StarHeroes", participants: 60, guilds: 16, impressions: 65536, streamViews: 2546 },
  { game: "SparkBall", participants: 64, guilds: 16, impressions: 86686, streamViews: 1832 },
  { game: "Nyan Heroes", participants: 96, guilds: 16, impressions: 159182, streamViews: "-" },
  { game: "BR1", participants: 110, guilds: 24, impressions: 112356, streamViews: "-" }
];

const acquisitionCampaigns = [
  { game: "BreadandButter", newUsers: "15K" },
  { game: "SoMon", newUsers: "10K" },
  { game: "Counter Fire", newUsers: "5K" },
  { game: "SMELL Token", newUsers: "3K" },
  { game: "TheLand", newUsers: "2K" },
  { game: "PlaySomo", newUsers: "1K" }
];

export default function ClientsSection() {
  return (
    <section id="clients" className="py-20 bg-gradient-to-b from-gray-900 to-metarealm-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="gold-text">Our Network & Success Stories</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            We've built a powerful network of 150+ guilds and top KOLs in the Web3 space, engaging over 400K gamers across Asia.
          </p>
        </div>

        <div className="mb-20">
          <Carousel className="max-w-5xl mx-auto">
            <CarouselContent>
              {testimonials.map((testimonial, index) => (
                <CarouselItem key={index}>
                  <Card className="bg-gradient-to-b from-gray-900 to-metarealm-black border-metarealm-gold/30">
                    <CardContent className="p-8">
                      <div className="flex flex-col items-center text-center">
                        <div className="mb-6">
                          <svg 
                            className="h-8 w-8 text-metarealm-gold opacity-50" 
                            fill="currentColor" 
                            viewBox="0 0 32 32"
                          >
                            <path d="M9.352 4C4.456 7.456 1 13.12 1 19.36c0 5.088 3.072 8.064 6.624 8.064 3.36 0 5.856-2.688 5.856-5.856 0-3.168-2.208-5.472-5.088-5.472-.576 0-1.344.096-1.536.192.48-3.264 3.552-7.104 6.624-9.024L9.352 4zm16.512 0c-4.8 3.456-8.256 9.12-8.256 15.36 0 5.088 3.072 8.064 6.624 8.064 3.264 0 5.856-2.688 5.856-5.856 0-3.168-2.304-5.472-5.184-5.472-.576 0-1.248.096-1.44.192.48-3.264 3.456-7.104 6.528-9.024L25.864 4z" />
                          </svg>
                        </div>
                        
                        <p className="text-gray-300 text-lg mb-6">
                          {testimonial.quote}
                        </p>
                        
                        <div className="flex items-center">
                          <img 
                            src={testimonial.avatar} 
                            alt={testimonial.author} 
                            className="h-12 w-12 rounded-full border-2 border-metarealm-gold mr-4" 
                          />
                          <div className="text-left">
                            <div className="font-bold text-metarealm-gold">{testimonial.author}</div>
                            <div className="text-gray-400 text-sm">{testimonial.title}</div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <div className="flex justify-center gap-2 mt-8">
              <CarouselPrevious className="relative inset-0 translate-x-0 bg-metarealm-gold/20 hover:bg-metarealm-gold/30 border-metarealm-gold" />
              <CarouselNext className="relative inset-0 translate-x-0 bg-metarealm-gold/20 hover:bg-metarealm-gold/30 border-metarealm-gold" />
            </div>
          </Carousel>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
          <div className="bg-gradient-to-b from-gray-900 to-metarealm-black p-8 rounded-lg border border-metarealm-gold/30">
            <div className="flex items-center mb-6">
              <Award className="h-6 w-6 text-metarealm-gold mr-3" />
              <h3 className="text-2xl font-bold text-metarealm-gold">Esports & Tournament Campaigns</h3>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="border-b border-metarealm-gold/30">
                    <th className="py-3 px-4 text-metarealm-gold">Game</th>
                    <th className="py-3 px-4 text-metarealm-gold">Participants</th>
                    <th className="py-3 px-4 text-metarealm-gold">Guilds</th>
                    <th className="py-3 px-4 text-metarealm-gold">Impressions</th>
                    <th className="py-3 px-4 text-metarealm-gold">Stream Views</th>
                  </tr>
                </thead>
                <tbody>
                  {tournamentCampaigns.map((campaign, index) => (
                    <tr key={index} className="border-b border-gray-800">
                      <td className="py-3 px-4 text-gray-300">{campaign.game}</td>
                      <td className="py-3 px-4 text-gray-300">{campaign.participants}</td>
                      <td className="py-3 px-4 text-gray-300">{campaign.guilds}</td>
                      <td className="py-3 px-4 text-gray-300">{campaign.impressions.toLocaleString()}</td>
                      <td className="py-3 px-4 text-gray-300">{campaign.streamViews}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
          
          <div className="bg-gradient-to-b from-gray-900 to-metarealm-black p-8 rounded-lg border border-metarealm-gold/30">
            <div className="flex items-center mb-6">
              <TrendingUp className="h-6 w-6 text-metarealm-gold mr-3" />
              <h3 className="text-2xl font-bold text-metarealm-gold">User Acquisition Campaigns</h3>
            </div>
            
            <p className="text-gray-300 mb-6">Indonesia Campaigns Results:</p>
            
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {acquisitionCampaigns.map((campaign, index) => (
                <div key={index} className="bg-gray-800/50 p-4 rounded-lg border border-metarealm-gold/20">
                  <h4 className="font-bold text-metarealm-gold">{campaign.game}</h4>
                  <div className="mt-2 text-gray-300">
                    <span className="text-xl font-bold">{campaign.newUsers}</span> New Users
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        
        <div className="text-center">
          <h3 className="text-xl font-bold text-center mb-8">Trusted By Game Developers Worldwide</h3>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-12 opacity-70">
            <div className="h-12 w-32 bg-gray-800 rounded flex items-center justify-center text-metarealm-gold text-lg font-bold">Client 1</div>
            <div className="h-12 w-32 bg-gray-800 rounded flex items-center justify-center text-metarealm-gold text-lg font-bold">Client 2</div>
            <div className="h-12 w-32 bg-gray-800 rounded flex items-center justify-center text-metarealm-gold text-lg font-bold">Client 3</div>
            <div className="h-12 w-32 bg-gray-800 rounded flex items-center justify-center text-metarealm-gold text-lg font-bold">Client 4</div>
            <div className="h-12 w-32 bg-gray-800 rounded flex items-center justify-center text-metarealm-gold text-lg font-bold">Client 5</div>
          </div>
        </div>
      </div>
    </section>
  );
}
