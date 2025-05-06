
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-gradient-to-b from-metarealm-black to-gray-900">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="gold-text">About MetaRealm</span>
            </h2>
            
            <p className="text-gray-300 mb-6">
              Founded by gaming industry veterans, MetaRealm is a premier marketing agency dedicated exclusively to the gaming industry. We combine deep market insights with innovative strategies to elevate gaming experiences across platforms.
            </p>
            
            <p className="text-gray-300 mb-6">
              Our team of passionate gamers and marketing experts understand the unique challenges and opportunities in the gaming market. We've helped launch indie gems and AAA titles alike, providing tailored marketing solutions that drive player engagement and commercial success.
            </p>
            
            <div className="grid grid-cols-2 gap-6 mb-8">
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
            
            <Button variant="outline" className="border-metarealm-gold text-metarealm-gold hover:bg-metarealm-gold/10">
              Our Story <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
          
          <div className="order-1 lg:order-2">
            <div className="relative">
              <div className="absolute -inset-4 bg-metarealm-gold/20 rounded-lg blur-lg"></div>
              <div className="relative bg-gray-800 rounded-lg p-6 border border-metarealm-gold/30">
                <div className="aspect-video bg-gray-900 rounded-md overflow-hidden mb-6">
                  <img 
                    src="https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1470&q=80" 
                    alt="Gaming team" 
                    className="w-full h-full object-cover"
                  />
                </div>
                
                <h3 className="text-xl font-bold text-metarealm-gold mb-2">Our Expert Team</h3>
                
                <p className="text-gray-300 mb-4">
                  Our team consists of industry veterans with experience from leading game publishers, marketing agencies, and game development studios.
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  <span className="bg-metarealm-gold/20 text-metarealm-gold px-3 py-1 rounded-full text-sm">Marketing Experts</span>
                  <span className="bg-metarealm-gold/20 text-metarealm-gold px-3 py-1 rounded-full text-sm">Game Developers</span>
                  <span className="bg-metarealm-gold/20 text-metarealm-gold px-3 py-1 rounded-full text-sm">Community Managers</span>
                  <span className="bg-metarealm-gold/20 text-metarealm-gold px-3 py-1 rounded-full text-sm">Content Creators</span>
                </div>
                
                <Button className="w-full bg-metarealm-gold hover:bg-metarealm-darkgold text-metarealm-black">
                  Meet The Team
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
