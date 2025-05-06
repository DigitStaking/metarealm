
import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from "@/hooks/use-toast";
import { toast as sonnerToast } from "@/components/ui/sonner";
import { Mail, MessageSquare, Globe, Instagram, Youtube } from 'lucide-react';
import { supabase } from "@/integrations/supabase/client";

export default function ContactSection() {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Missing Information",
        description: "Please fill out all required fields (name, email, message).",
        variant: "destructive"
      });
      return;
    }
    
    try {
      setIsSubmitting(true);
      console.log('Form data being submitted:', formData);
      
      const { data, error } = await supabase.functions.invoke('send-contact-email', {
        body: formData
      });
      
      if (error) {
        throw new Error(error.message || 'Failed to send message');
      }
      
      console.log('Email sent response:', data);
      
      sonnerToast.success("Message Sent!", {
        description: "We'll get back to you as soon as possible.",
        duration: 5000,
      });
      
      // Reset form
      setFormData({
        name: '',
        email: '',
        company: '',
        message: '',
      });
    } catch (error: any) {
      console.error('Error sending message:', error);
      toast({
        title: "Message Failed to Send",
        description: error.message || "There was a problem sending your message. Please try again later.",
        variant: "destructive"
      });
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return (
    <section id="contact" className="py-20 bg-metarealm-black">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="gold-text">Contact Us</span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Ready to elevate your game's marketing strategy? Get in touch with our team today.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <div className="bg-gradient-to-b from-gray-900 to-metarealm-black p-8 rounded-lg border border-metarealm-gold/30 h-full">
              <h3 className="text-2xl font-bold text-metarealm-gold mb-6">Let's Talk</h3>
              
              <p className="text-gray-300 mb-8">
                Whether you're launching a new game or looking to revitalize an existing title, our team is here to help you achieve your marketing goals.
              </p>
              
              <div className="space-y-6">
                <div className="flex items-start">
                  <Mail className="h-6 w-6 text-metarealm-gold mr-4" />
                  <div>
                    <h4 className="font-bold text-metarealm-gold">Email Us</h4>
                    <p className="text-gray-300">digitstak@meta-realm.xyz</p>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <MessageSquare className="h-6 w-6 text-metarealm-gold mr-4" />
                  <div>
                    <h4 className="font-bold text-metarealm-gold">Twitter</h4>
                    <a href="https://twitter.com/MetaRealmio" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-metarealm-gold">@MetaRealmio</a>
                  </div>
                </div>
                
                <div className="flex items-start">
                  <Instagram className="h-6 w-6 text-metarealm-gold mr-4" />
                  <div>
                    <h4 className="font-bold text-metarealm-gold">Instagram</h4>
                    <a href="https://www.instagram.com/metarealmio/" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-metarealm-gold">@metarealmio</a>
                  </div>
                </div>

                <div className="flex items-start">
                  <Globe className="h-6 w-6 text-metarealm-gold mr-4" />
                  <div>
                    <h4 className="font-bold text-metarealm-gold">TikTok</h4>
                    <a href="https://www.tiktok.com/@metarealmtv" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-metarealm-gold">@metarealmtv</a>
                  </div>
                </div>

                <div className="flex items-start">
                  <Youtube className="h-6 w-6 text-metarealm-gold mr-4" />
                  <div>
                    <h4 className="font-bold text-metarealm-gold">YouTube</h4>
                    <a href="https://www.youtube.com/@MetaRealmio" target="_blank" rel="noopener noreferrer" className="text-gray-300 hover:text-metarealm-gold">@MetaRealmio</a>
                  </div>
                </div>
              </div>
              
              <div className="mt-8 pt-8 border-t border-metarealm-gold/30">
                <h4 className="font-bold text-metarealm-gold mb-4">Connect With Us</h4>
                <div className="flex space-x-4">
                  <a href="https://twitter.com/MetaRealmio" target="_blank" rel="noopener noreferrer" className="bg-metarealm-gold/20 hover:bg-metarealm-gold/30 text-metarealm-gold h-10 w-10 rounded-full flex items-center justify-center">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"></path>
                    </svg>
                  </a>
                  <a href="https://www.instagram.com/metarealmio/" target="_blank" rel="noopener noreferrer" className="bg-metarealm-gold/20 hover:bg-metarealm-gold/30 text-metarealm-gold h-10 w-10 rounded-full flex items-center justify-center">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"></path>
                    </svg>
                  </a>
                  <a href="https://www.tiktok.com/@metarealmtv" target="_blank" rel="noopener noreferrer" className="bg-metarealm-gold/20 hover:bg-metarealm-gold/30 text-metarealm-gold h-10 w-10 rounded-full flex items-center justify-center">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02c.08 1.53.63 3.09 1.75 4.17c1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97c-.57-.26-1.1-.59-1.62-.93c-.01 2.92.01 5.84-.02 8.75c-.08 1.4-.54 2.79-1.35 3.94c-1.31 1.92-3.58 3.17-5.91 3.21c-1.43.08-2.86-.31-4.08-1.03c-2.02-1.19-3.44-3.37-3.65-5.71c-.02-.5-.03-1-.01-1.49c.18-1.9 1.12-3.72 2.58-4.96c1.66-1.44 3.98-2.13 6.15-1.72c.02 1.48-.04 2.96-.04 4.44c-.99-.32-2.15-.23-3.02.37c-.63.41-1.11 1.04-1.36 1.75c-.21.51-.15 1.07-.14 1.61c.24 1.64 1.82 3.02 3.5 2.87c1.12-.01 2.19-.66 2.77-1.61c.19-.33.4-.67.41-1.06c.1-1.79.06-3.57.07-5.36c.01-4.03-.01-8.05.02-12.07z"></path>
                    </svg>
                  </a>
                  <a href="https://www.youtube.com/@MetaRealmio" target="_blank" rel="noopener noreferrer" className="bg-metarealm-gold/20 hover:bg-metarealm-gold/30 text-metarealm-gold h-10 w-10 rounded-full flex items-center justify-center">
                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"></path>
                    </svg>
                  </a>
                </div>
              </div>
            </div>
          </div>
          
          <div>
            <form onSubmit={handleSubmit} className="bg-gradient-to-b from-gray-900 to-metarealm-black p-8 rounded-lg border border-metarealm-gold/30">
              <h3 className="text-2xl font-bold text-metarealm-gold mb-6">Send Us a Message</h3>
              
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-300 mb-1">
                    Full Name <span className="text-red-500">*</span>
                  </label>
                  <Input 
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="bg-gray-800 border-metarealm-gold/30 focus:border-metarealm-gold focus:ring-1 focus:ring-metarealm-gold"
                    placeholder="John Doe"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-1">
                    Email Address <span className="text-red-500">*</span>
                  </label>
                  <Input 
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="bg-gray-800 border-metarealm-gold/30 focus:border-metarealm-gold focus:ring-1 focus:ring-metarealm-gold"
                    placeholder="john@example.com"
                    required
                  />
                </div>
                
                <div>
                  <label htmlFor="company" className="block text-sm font-medium text-gray-300 mb-1">
                    Company
                  </label>
                  <Input 
                    id="company"
                    name="company"
                    value={formData.company}
                    onChange={handleInputChange}
                    className="bg-gray-800 border-metarealm-gold/30 focus:border-metarealm-gold focus:ring-1 focus:ring-metarealm-gold"
                    placeholder="Your Game Studio"
                  />
                </div>
                
                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-300 mb-1">
                    Message <span className="text-red-500">*</span>
                  </label>
                  <Textarea 
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    className="bg-gray-800 border-metarealm-gold/30 focus:border-metarealm-gold focus:ring-1 focus:ring-metarealm-gold"
                    placeholder="Tell us about your project and how we can help..."
                    rows={5}
                    required
                  />
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full bg-metarealm-gold hover:bg-metarealm-darkgold text-metarealm-black"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? 'Sending...' : 'Send Message'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
