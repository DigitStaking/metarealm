
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";
import { Award, TrendingUp } from "lucide-react";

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
      </div>
    </section>
  );
}
