import { useLocation } from "react-router-dom";
import { useEffect } from "react";
import { Home, ArrowLeft } from "lucide-react";

const NotFound = () => {
  const location = useLocation();

  useEffect(() => {
    console.error("404 Error: User attempted to access non-existent route:", location.pathname);
  }, [location.pathname]);

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-gradient-404 overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-20 left-20 w-72 h-72 bg-gradient-radial-primary rounded-full blur-3xl opacity-60"></div>
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-gradient-radial-secondary rounded-full blur-3xl opacity-50"></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-radial-gray rounded-full blur-3xl opacity-35"></div>
      
      {/* Additional geometric shapes */}
      <div className="absolute top-32 right-1/4 w-20 h-20 border-2 border-primary/25 rounded-full animate-bounce"></div>
      <div className="absolute bottom-32 left-1/4 w-16 h-16 bg-secondary/20 rounded-lg rotate-45 animate-pulse"></div>
      
      <div className="text-center relative z-10 max-w-md mx-auto px-6">
        <div className="mb-8">
          <h1 className="text-8xl md:text-9xl font-bold text-gradient-primary mb-4">404</h1>
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-4">
            Page Not Found
          </h2>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            The page you're looking for doesn't exist or has been moved. Let's get you back on track.
          </p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a 
            href="/" 
            className="inline-flex items-center gap-2 px-6 py-3 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all shadow-soft hover:shadow-hover"
          >
            <Home className="w-5 h-5" />
            Go Home
          </a>
          <button 
            onClick={() => window.history.back()}
            className="inline-flex items-center gap-2 px-6 py-3 border-2 border-primary text-primary bg-transparent hover:bg-primary hover:text-primary-foreground rounded-lg font-semibold transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
            Go Back
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
