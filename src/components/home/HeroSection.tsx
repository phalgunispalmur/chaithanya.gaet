import { Link } from "react-router-dom";
import { ArrowRight, Users, BookOpen, Heart, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-village.jpg";

export const HeroSection = () => {
  return (
    <section className="relative min-h-[90vh] flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src={heroImage}
          alt="Rural Karnataka village with children going to school"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-foreground/90 via-foreground/70 to-foreground/40" />
      </div>

      {/* Content */}
      <div className="container-narrow mx-auto px-4 relative z-10">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 backdrop-blur-sm mb-6 animate-fade-up">
            <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
            <span className="text-sm text-primary font-medium">
              Registered NGO | 12A & 80G Certified
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-primary-foreground mb-6 leading-tight animate-fade-up animation-delay-100">
            Empowering Rural{" "}
            <span className="text-primary">Communities</span>{" "}
            Through Education
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-8 leading-relaxed animate-fade-up animation-delay-200">
            Chaithanya Grameena Abhivruddhi Educational Trust is dedicated to 
            rural development, education, and women & child welfare across 
            Karnataka's Vijayanagara District.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-wrap gap-4 mb-12 animate-fade-up animation-delay-300">
            <Button asChild variant="hero" size="lg">
              <Link to="/programs">
                Our Programs
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button asChild variant="heroOutline" size="lg">
              <Link to="/contact">
                Partner With Us
              </Link>
            </Button>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 animate-fade-up animation-delay-400">
            <StatItem icon={Users} value="10+" label="Years Active" />
            <StatItem icon={BookOpen} value="50+" label="Programs" />
            <StatItem icon={MapPin} value="25+" label="Villages" />
            <StatItem icon={Heart} value="5000+" label="Lives Impacted" />
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
    </section>
  );
};

interface StatItemProps {
  icon: React.ElementType;
  value: string;
  label: string;
}

const StatItem = ({ icon: Icon, value, label }: StatItemProps) => (
  <div className="flex flex-col items-start">
    <div className="flex items-center gap-2 mb-1">
      <Icon className="w-5 h-5 text-primary" />
      <span className="text-2xl md:text-3xl font-bold text-primary-foreground">{value}</span>
    </div>
    <span className="text-sm text-primary-foreground/60">{label}</span>
  </div>
);
