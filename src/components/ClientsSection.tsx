
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/ui/carousel";
import { Card, CardContent } from "@/components/ui/card";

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

export default function ClientsSection() {
  return (
    <section id="clients" className="py-20 bg-gradient-to-b from-gray-900 to-metarealm-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="gold-text">Client Success Stories</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            We've helped gaming companies of all sizes achieve their marketing goals and connect with players worldwide.
          </p>
        </div>
        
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
        
        <div className="mt-16">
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
