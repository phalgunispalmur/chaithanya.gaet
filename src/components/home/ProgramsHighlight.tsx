import { Link } from "react-router-dom";
import { ArrowRight, GraduationCap, Users, Heart, Leaf, Scale } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const ProgramsHighlight = () => {

  const programs = [
    {
      icon: GraduationCap,
      title: "Computer & Skill Training",
      description: "Providing computer and skill training to rural youth and women for better employment opportunities.",
      color: "bg-primary/10 text-primary",
    },
    {
      icon: Heart,
      title: "Health Awareness & Prevention",
      description: "Promoting health awareness and preventive healthcare through camps and education programs.",
      color: "bg-secondary/10 text-secondary",
    },
    {
      icon: Users,
      title: "Women Empowerment",
      description: "Supporting women empowerment through sewing, vocational training, and self-help groups.",
      color: "bg-primary/10 text-primary",
    },
    {
      icon: Scale,
      title: "Child Protection Awareness",
      description: "Creating awareness about child protection laws, POCSO Act, and child marriage prevention.",
      color: "bg-secondary/10 text-secondary",
    },
    {
      icon: Leaf,
      title: "Social Responsibility",
      description: "Encouraging social responsibility and community participation in development activities.",
      color: "bg-primary/10 text-primary",
    },
  ];

  return (
    <section className="section-padding bg-background">
      <div className="container-narrow mx-auto">
        {/* Section Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
            What We Do
          </span>
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
            Our Key Programs
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            We work across multiple focus areas to bring sustainable development and positive change to rural communities.
          </p>
        </div>

        {/* Programs Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {programs.map((program, index) => (
            <ProgramCard key={index} {...program} index={index} />
          ))}
        </div>

        {/* CTA */}
        <div className="text-center">
          <Button asChild variant="outline" size="lg">
            <Link to="/programs">
              View All Programs
              <ArrowRight className="w-4 h-4" />
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

interface ProgramCardProps {
  icon: React.ElementType;
  title: string;
  description: string;
  color: string;
  index: number;
}

const ProgramCard = ({ icon: Icon, title, description, color, index }: ProgramCardProps) => (
  <div 
    className={cn(
      "group p-6 bg-card rounded-xl border border-border hover:border-primary/30 transition-all duration-300 card-hover",
      index === 4 && "md:col-span-2 lg:col-span-1"
    )}
  >
    <div className={cn("w-14 h-14 rounded-xl flex items-center justify-center mb-5", color)}>
      <Icon className="w-7 h-7" />
    </div>
    <h3 className="text-xl font-serif font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
      {title}
    </h3>
    <p className="text-muted-foreground text-sm leading-relaxed">
      {description}
    </p>
  </div>
);
