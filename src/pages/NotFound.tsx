
import { useLocation, Link } from "react-router-dom";
import { useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Home } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    document.title = "Page Not Found | MetaRealm";
    console.error(
      "404 Error: User attempted to access non-existent route:",
      location.pathname
    );
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-metarealm-black p-4">
      <div className="text-center max-w-lg">
        <div className="mb-8">
          <img 
            src="/lovable-uploads/2210f57c-011c-473a-8d01-a6f3c74289ce.png" 
            alt="MetaRealm Logo" 
            className="h-20 mx-auto mb-2 animate-float"
          />
          <div className="bg-gradient-to-r from-metarealm-darkgold to-metarealm-gold h-0.5 w-32 mx-auto"></div>
        </div>
        
        <h1 className="text-8xl font-bold mb-6 text-metarealm-gold animate-glow">404</h1>
        
        <p className="text-2xl text-metarealm-gold mb-8">
          The realm you seek does not exist
        </p>
        
        <div className="bg-gradient-to-r from-metarealm-darkgold to-metarealm-gold h-px w-full mb-8" />
        
        <p className="text-metarealm-gold/70 mb-10 text-lg">
          The page you're looking for may have been moved, deleted,
          or perhaps never existed in this dimension.
        </p>
        
        <Link to="/">
          <Button 
            className="bg-metarealm-gold hover:bg-metarealm-darkgold text-metarealm-black font-medium px-6 py-6 h-auto text-lg transition-all duration-300 shadow-lg hover:shadow-metarealm-gold/20"
          >
            <Home className="mr-3 h-5 w-5" /> Return to Home Realm
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
