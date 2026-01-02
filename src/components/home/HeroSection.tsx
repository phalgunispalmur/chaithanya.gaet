import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, Users, BookOpen, Heart, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getWebsiteData, WebsiteData } from "@/services/firestore";
import heroImage from "@/assets/hero-village.jpg";

export const HeroSection = () => {
  const [impactData, setImpactData] = useState<WebsiteData['impact'] | null>(null);

  useEffect(() => {
    const fetchImpactData = async () => {
      try {
        const websiteData = await getWebsiteData();
        if (websiteData) {
          setImpactData(websiteData.impact);
        }
      } catch (error) {
        console.error('Error fetching impact data:', error);
      }
    };

    fetchImpactData();
  }, []);
  
  return (
    <>
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img
            src={heroImage}
            alt="Rural Karnataka village with children going to school"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-foreground/70 via-foreground/30 to-transparent" />
        </div>

        {/* Content */}
        <div className="container-narrow mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left side - content */}
            <div className="max-w-2xl">
              {/* Badge */}
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/20 backdrop-blur-sm mb-6 animate-fade-up">
                <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-sm text-white font-medium">
                  Registered NGO | 12A & 80G Certified
                </span>
              </div>

              {/* Heading */}
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-primary-foreground mb-6 leading-tight animate-fade-up animation-delay-100">
                Empowering Rural Communities Through Education & Development
              </h1>

              {/* Description */}
              <p className="text-lg md:text-xl text-primary-foreground/90 mb-8 leading-relaxed animate-fade-up animation-delay-200">
                Chaithanya Grameena Abhivruddhi Educational Trust (R) is dedicated to creating self-reliant, educated, and healthy rural communities in Karnataka through comprehensive development programs.
              </p>
            </div>
            
            {/* Right side - spacer */}
            <div className="hidden lg:block"></div>
          </div>
        </div>

        {/* Decorative Elements */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent z-10" />
      </section>

      {/* Stats Section */}
      <section className="section-padding py-16 bg-background">
        <div className="container-narrow mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
            <AnimatedStatItem 
              icon={Users} 
              value={impactData?.yearsActive?.toString() || "4"} 
              suffix="+" 
              label="Years of Service" 
            />
            <AnimatedStatItem 
              icon={BookOpen} 
              value={impactData?.totalPrograms?.toString() || "24"} 
              suffix="+" 
              label="Programs Conducted" 
            />
            <AnimatedStatItem 
              icon={MapPin} 
              value={impactData?.villagesReached || "Multiple"} 
              suffix="" 
              label="Villages Reached" 
            />
            <AnimatedStatItem 
              icon={Heart} 
              value={impactData?.livesImpacted || "100"} 
              suffix={impactData?.livesImpacted?.includes('+') ? '' : 's'} 
              label="Beneficiaries" 
            />
          </div>
        </div>
      </section>
    </>
  );
};

interface StatItemProps {
  icon: React.ElementType;
  value: string;
  suffix: string;
  label: string;
}

const AnimatedStatItem = ({ icon: Icon, value, suffix, label }: StatItemProps) => {
  const [displayValue, setDisplayValue] = useState(0);
  const [displayText, setDisplayText] = useState("");
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (hasAnimated) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setHasAnimated(true);
          
          // Check if value is non-numeric (like "Multiple", "25+", etc.)
          const numericValue = parseInt(value);
          if (isNaN(numericValue) || value.includes('+') || value.toLowerCase().includes('multiple')) {
            setDisplayText(value);
            return;
          }

          // Animate numeric values
          let current = 0;
          const increment = numericValue / 30;
          const timer = setInterval(() => {
            current += increment;
            if (current >= numericValue) {
              setDisplayValue(numericValue);
              clearInterval(timer);
            } else {
              setDisplayValue(Math.floor(current));
            }
          }, 50);

          return () => clearInterval(timer);
        }
      },
      { threshold: 0.5 }
    );

    const element = document.getElementById(`stat-${label.replace(/\s+/g, '-').toLowerCase()}`);
    if (element) observer.observe(element);

    return () => observer.disconnect();
  }, [value, label, hasAnimated]);

  const isNumeric = !isNaN(parseInt(value)) && !value.includes('+') && !value.toLowerCase().includes('multiple');

  return (
    <div id={`stat-${label.replace(/\s+/g, '-').toLowerCase()}`} className="flex flex-col items-center text-center min-h-[80px] justify-center">
      <div className="flex items-center gap-3 mb-3">
        <Icon className="w-6 h-6 text-primary" />
        <span className="text-3xl md:text-4xl font-bold text-foreground">
          {isNumeric ? displayValue : displayText || value}{suffix}
        </span>
      </div>
      <span className="text-sm text-muted-foreground font-medium leading-tight">{label}</span>
    </div>
  );
};

const StatItem = ({ icon: Icon, value, label }: { icon: React.ElementType; value: string; label: string }) => (
  <div className="flex flex-col items-start">
    <div className="flex items-center gap-2 mb-1">
      <Icon className="w-5 h-5 text-primary" />
      <span className="text-2xl md:text-3xl font-bold text-primary-foreground">{value}</span>
    </div>
    <span className="text-sm text-primary-foreground/60">{label}</span>
  </div>
);
