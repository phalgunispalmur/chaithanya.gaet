import { useState, useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { 
  GraduationCap, 
  Users, 
  Heart, 
  Scale, 
  Leaf, 
  Calendar,
  MapPin,
  ArrowRight
} from "lucide-react";
import { getPrograms, Program } from "@/services/firestore";
import { cn } from "@/lib/utils";

const programCategories = [
  {
    id: "education",
    icon: GraduationCap,
    title: "Computer & Skill Training",
    description: "Provide computer and skill training to rural youth and women",
    color: "primary",
  },
  {
    id: "health",
    icon: Heart,
    title: "Health Awareness & Prevention",
    description: "Promote health awareness and preventive healthcare",
    color: "secondary",
  },
  {
    id: "women",
    icon: Users,
    title: "Women Empowerment",
    description: "Support women empowerment through sewing and vocational training",
    color: "primary",
  },
  {
    id: "child",
    icon: Scale,
    title: "Child Protection Awareness",
    description: "Create awareness about child protection laws, POCSO Act, and child marriage prevention",
    color: "secondary",
  },
  {
    id: "social",
    icon: Leaf,
    title: "Social Responsibility",
    description: "Encourage social responsibility and community participation",
    color: "primary",
  },
];

const Programs = () => {
  const [programs, setPrograms] = useState<Program[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPrograms = async () => {
      try {
        const programsData = await getPrograms();
        setPrograms(programsData);
      } catch (error) {
        console.error('Error fetching programs:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPrograms();
  }, []);

  // Get all unique categories from programs
  const allCategories = new Set(programs.map(p => p.category?.toLowerCase() || 'other'));
  
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative section-padding bg-gradient-programs pt-32 overflow-hidden">
        {/* Decorative elements - positioned to avoid text overlap */}
        <div className="absolute top-20 right-12 w-60 h-60 bg-gradient-radial-secondary rounded-full blur-3xl opacity-65"></div>
        <div className="absolute bottom-16 left-12 w-72 h-72 bg-gradient-radial-primary rounded-full blur-3xl opacity-55"></div>
        <div className="absolute top-1/3 right-1/3 w-44 h-44 bg-gradient-radial-accent rounded-full blur-2xl opacity-50"></div>
        
        {/* Additional geometric shapes - positioned away from text */}
        <div className="absolute top-28 right-20 w-18 h-18 border-2 border-secondary/30 rounded-lg rotate-45"></div>
        <div className="absolute bottom-28 left-20 w-14 h-14 bg-primary/20 rounded-full"></div>
        
        <div className="container-narrow mx-auto relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
              Comprehensive Development Initiatives
            </span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
              Our Programs
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Discover our comprehensive range of programs designed to empower rural communities through education, skill development, and social welfare.
            </p>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="section-padding">
        <div className="container-narrow mx-auto">
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
          ) : programs.length > 0 ? (
            <div className="space-y-20">
              {/* Show predefined categories first */}
              {programCategories.map((category, catIndex) => {
                // Match programs by category (case-insensitive)
                const categoryPrograms = programs.filter(p => 
                  p.category?.toLowerCase() === category.id.toLowerCase()
                );
                
                if (categoryPrograms.length === 0) {
                  return null; // Skip categories with no programs
                }

                return (
                  <div key={category.id} id={category.id}>
                    {/* Category Header */}
                    <div className="flex items-start gap-6 mb-10">
                      <div 
                        className={cn(
                          "w-16 h-16 rounded-2xl flex items-center justify-center shrink-0",
                          category.color === "primary" ? "bg-primary/10" : "bg-secondary/10"
                        )}
                      >
                        <category.icon 
                          className={cn(
                            "w-8 h-8",
                            category.color === "primary" ? "text-primary" : "text-secondary"
                          )} 
                        />
                      </div>
                      <div>
                        <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-2">
                          {category.title}
                        </h2>
                        <p className="text-muted-foreground">
                          {category.description}
                        </p>
                      </div>
                    </div>

                    {/* Programs Grid */}
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 pl-0 md:pl-22">
                      {categoryPrograms.map((program) => (
                        <div 
                          key={program.id}
                          className="bg-card rounded-xl p-6 border border-border hover:border-primary/30 transition-all card-hover"
                        >
                          <h3 className="text-lg font-serif font-semibold text-foreground mb-3">
                            {program.title}
                          </h3>
                          <div className="flex flex-wrap gap-3 mb-4">
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                              <Calendar className="w-3.5 h-3.5" />
                              {program.year}
                            </span>
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                              <MapPin className="w-3.5 h-3.5" />
                              {program.location}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {program.description}
                          </p>
                        </div>
                      ))}
                    </div>

                    {catIndex < programCategories.length - 1 && (
                      <div className="border-t border-border mt-16" />
                    )}
                  </div>
                );
              })}
              
              {/* Show programs in other categories that don't match predefined ones */}
              {Array.from(allCategories).filter(cat => 
                !programCategories.some(predefined => predefined.id.toLowerCase() === cat.toLowerCase())
              ).map((otherCategory, index) => {
                const categoryPrograms = programs.filter(p => 
                  p.category?.toLowerCase() === otherCategory.toLowerCase()
                );
                if (categoryPrograms.length === 0) return null;
                
                return (
                  <div key={`other-${otherCategory}`}>
                    {index > 0 && <div className="border-t border-border mb-16" />}
                    <div className="flex items-start gap-6 mb-10">
                      <div className="w-16 h-16 rounded-2xl flex items-center justify-center shrink-0 bg-primary/10">
                        <Leaf className="w-8 h-8 text-primary" />
                      </div>
                      <div>
                        <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-2 capitalize">
                          {otherCategory}
                        </h2>
                      </div>
                    </div>
                    
                    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 pl-0 md:pl-22">
                      {categoryPrograms.map((program) => (
                        <div 
                          key={program.id}
                          className="bg-card rounded-xl p-6 border border-border hover:border-primary/30 transition-all card-hover"
                        >
                          <h3 className="text-lg font-serif font-semibold text-foreground mb-3">
                            {program.title}
                          </h3>
                          <div className="flex flex-wrap gap-3 mb-4">
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                              <Calendar className="w-3.5 h-3.5" />
                              {program.year}
                            </span>
                            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
                              <MapPin className="w-3.5 h-3.5" />
                              {program.location}
                            </span>
                          </div>
                          <p className="text-sm text-muted-foreground leading-relaxed">
                            {program.description}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground">No programs available at the moment.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-muted/30">
        <div className="container-narrow mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-4">
            Want to Support Our Programs?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Partner with us through CSR initiatives, volunteer opportunities, or direct support to amplify our impact.
          </p>
          <a 
            href="/contact"
            className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-lg font-semibold hover:bg-primary/90 transition-all shadow-soft hover:shadow-hover"
          >
            Get In Touch
            <ArrowRight className="w-5 h-5" />
          </a>
        </div>
      </section>
    </Layout>
  );
};

export default Programs;