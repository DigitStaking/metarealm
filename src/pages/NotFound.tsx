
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
      <div className="text-center max-w-md">
        <div className="mb-6">
          <img 
            src="/lovable-uploads/2210f57c-011c-473a-8d01-a6f3c74289ce.png" 
            alt="MetaRealm Logo" 
            className="h-16 mx-auto mb-4"
          />
        </div>
        <h1 className="text-7xl font-bold mb-4 text-metarealm-gold animate-glow">404</h1>
        <p className="text-xl text-metarealm-gold mb-6">
          The realm you seek does not exist
        </p>
        <div className="bg-gradient-to-r from-metarealm-darkgold to-metarealm-gold h-px w-full mb-6" />
        <p className="text-metarealm-gold/70 mb-8">
          The page you're looking for may have been moved, deleted,
          or perhaps never existed in this dimension.
        </p>
        <Link to="/">
          <Button 
            className="bg-metarealm-gold hover:bg-metarealm-darkgold text-metarealm-black"
          >
            <Home className="mr-2 h-4 w-4" /> Return to Home Realm
          </Button>
        </Link>
      </div>
    </div>
  );
};

export default NotFound;
