import { useState, useEffect } from "react";
import { Layout } from "@/components/layout/Layout";
import { Users, Target, Eye, FileText, ChevronDown, ChevronRight } from "lucide-react";
import { getActiveVisionVersion, getWebsiteData } from "@/services/firestore";
import { VisionVersion } from "@/services/firestore";
import { cn } from "@/lib/utils";

const leadership = [
  {
    name: "Bhimaraja U",
    role: "President",
    description: "M.A. Journalism",
  },
  {
    name: "Usha U R",
    role: "Secretary", 
    description: "B.A",
  },
  {
    name: "Nagarathnamma",
    role: "Vice President",
    description: "5th Standard",
  },
];

const About = () => {
  const [visionVersion, setVisionVersion] = useState<VisionVersion | null>(null);
  const [objectives, setObjectives] = useState<string[]>([]);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [vision, websiteData] = await Promise.all([
          getActiveVisionVersion(),
          getWebsiteData()
        ]);
        
        setVisionVersion(vision);
        if (websiteData?.about?.objectives) {
          setObjectives(websiteData.about.objectives);
        }
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };

    fetchData();
  }, []);

  const toggleSection = (sectionTitle: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(sectionTitle)) {
      newExpanded.delete(sectionTitle);
    } else {
      newExpanded.add(sectionTitle);
    }
    setExpandedSections(newExpanded);
  };

  // Parse objectives into sections
  const parseObjectives = () => {
    const sections: { title: string; bullets: string[] }[] = [];
    let currentSection: { title: string; bullets: string[] } | null = null;
    let introText = '';

    objectives.forEach((line) => {
      const trimmedLine = line.trim();
      
      // Category heading (starts with **)
      if (trimmedLine.startsWith('**') && trimmedLine.endsWith('**')) {
        // Save previous section
        if (currentSection) {
          sections.push(currentSection);
        }
        // Start new section
        const categoryTitle = trimmedLine.slice(2, -2).trim();
        currentSection = { title: categoryTitle, bullets: [] };
      }
      // Bullet point (starts with *)
      else if (trimmedLine.startsWith('* ')) {
        const bulletText = trimmedLine.slice(2).trim();
        if (currentSection) {
          currentSection.bullets.push(bulletText);
        }
      }
      // Intro text (before any sections)
      else if (trimmedLine && !currentSection) {
        introText = trimmedLine;
      }
    });

    // Add last section
    if (currentSection) {
      sections.push(currentSection);
    }

    return { introText, sections };
  };

  const { introText, sections } = parseObjectives();
  
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative section-padding bg-gradient-about pt-32 overflow-hidden">
        {/* Decorative elements - positioned to avoid text overlap */}
        <div className="absolute top-16 right-8 w-64 h-64 bg-gradient-radial-primary rounded-full blur-3xl opacity-60"></div>
        <div className="absolute bottom-20 left-8 w-80 h-80 bg-gradient-radial-gray rounded-full blur-3xl opacity-50"></div>
        <div className="absolute top-1/2 right-1/4 w-48 h-48 bg-gradient-radial-secondary rounded-full blur-2xl opacity-45"></div>
        
        {/* Additional geometric shapes - positioned away from text */}
        <div className="absolute top-32 right-16 w-20 h-20 border border-primary/25 rounded-full"></div>
        <div className="absolute bottom-32 left-16 w-16 h-16 bg-secondary/15 rounded-lg rotate-12"></div>
        
        <div className="container-narrow mx-auto relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
              Empowering Communities Since 2021
            </span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
              About Chaithanya
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Chaithanya Grameena Abhivruddhi Educational Trust (R) is a registered non-governmental organization committed to the holistic development of rural communities in Karnataka.
            </p>
          </div>
        </div>
      </section>

      {/* Overview Section */}
      <section className="section-padding">
        <div className="container-narrow mx-auto">
          <div className="grid lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-6">
                Trust Overview
              </h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                <p>
                  Established with the vision of creating self-sufficient and empowered rural communities, Chaithanya has been working at the grassroots level in Vijayanagara District, Karnataka.
                </p>
                <p>
                  Our focus areas include education and skill development, women empowerment, health initiatives, child welfare, legal awareness, and environmental conservation.
                </p>
                <p>
                  We believe in sustainable development that is community-driven and culturally sensitive, ensuring lasting positive change in the lives of rural populations.
                </p>
              </div>
            </div>

            <div className="bg-card rounded-2xl p-8 border border-border">
              <div className="flex items-center gap-3 mb-6">
                <FileText className="w-6 h-6 text-primary" />
                <h3 className="text-xl font-serif font-semibold">Registration Details</h3>
              </div>
              <dl className="space-y-4">
                <div className="flex justify-between py-3 border-b border-border">
                  <dt className="text-muted-foreground">Trust Name</dt>
                  <dd className="font-medium text-foreground text-right">Chaithanya (R)</dd>
                </div>
                <div className="flex justify-between py-3 border-b border-border">
                  <dt className="text-muted-foreground">Type</dt>
                  <dd className="font-medium text-foreground">Charitable Trust</dd>
                </div>
                <div className="flex justify-between py-3 border-b border-border">
                  <dt className="text-muted-foreground">Location</dt>
                  <dd className="font-medium text-foreground text-right">Hosapete, Karnataka</dd>
                </div>
                <div className="flex justify-between py-3 border-b border-border">
                  <dt className="text-muted-foreground">District</dt>
                  <dd className="font-medium text-foreground">Vijayanagara</dd>
                </div>
                <div className="flex justify-between py-3">
                  <dt className="text-muted-foreground">State</dt>
                  <dd className="font-medium text-foreground">Karnataka, India</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Objectives */}
      <section className="section-padding bg-muted/30">
        <div className="container-narrow mx-auto">
          <div className="max-w-4xl mx-auto space-y-8">
            {/* Vision */}
            <div className="bg-card rounded-2xl p-8 border border-border card-hover">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-foreground mb-4">
                Our Vision
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {visionVersion ? visionVersion.content : "To build an inclusive, empowered, and healthy society where rural communities, youth, and women have equal access to education, opportunities, and resources for sustainable development."}
              </p>
            </div>

            {/* Objectives */}
            {objectives.length > 0 && (
              <div className="bg-card rounded-2xl p-8 border border-border card-hover">
                <div className="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center mb-6">
                  <Target className="w-7 h-7 text-secondary" />
                </div>
                <h3 className="text-2xl font-serif font-bold text-foreground mb-6">
                  Our Objectives
                </h3>
                
                {/* Intro Text */}
                {introText && (
                  <p className="text-lg font-medium text-foreground mb-8 pb-4 border-b border-border">
                    {introText}
                  </p>
                )}

                {/* Collapsible Sections */}
                <div className="space-y-4">
                  {sections.map((section, index) => {
                    const isExpanded = expandedSections.has(section.title);
                    return (
                      <div key={index} className="border border-border rounded-lg overflow-hidden">
                        {/* Section Header - Clickable */}
                        <button
                          onClick={() => toggleSection(section.title)}
                          className="w-full flex items-center justify-between p-4 bg-muted/30 hover:bg-muted/50 transition-colors text-left"
                        >
                          <h4 className="text-lg font-serif font-semibold text-foreground">
                            {section.title}
                          </h4>
                          {isExpanded ? (
                            <ChevronDown className="w-5 h-5 text-muted-foreground" />
                          ) : (
                            <ChevronRight className="w-5 h-5 text-muted-foreground" />
                          )}
                        </button>
                        
                        {/* Section Content - Collapsible */}
                        <div className={cn(
                          "overflow-hidden transition-all duration-300 ease-in-out",
                          isExpanded ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                        )}>
                          <div className="p-4 pt-0">
                            <div className="space-y-3">
                              {section.bullets.map((bullet, bulletIndex) => (
                                <div key={bulletIndex} className="flex items-start gap-3">
                                  <div className="w-2 h-2 rounded-full bg-secondary/60 shrink-0 mt-2"></div>
                                  <p className="text-muted-foreground leading-relaxed">
                                    {bullet}
                                  </p>
                                </div>
                              ))}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className="section-padding">
        <div className="container-narrow mx-auto">
          <div className="text-center mb-12">
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
              Leadership
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              Trust Members
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {leadership.map((member, index) => (
              <div 
                key={index}
                className="bg-card rounded-2xl p-8 border border-border text-center card-hover"
              >
                <div className="w-20 h-20 rounded-full bg-muted mx-auto mb-6 flex items-center justify-center">
                  <Users className="w-10 h-10 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-serif font-semibold text-foreground mb-2">
                  {member.name}
                </h3>
                <span className="inline-block px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
                  {member.role}
                </span>
                <p className="text-sm text-muted-foreground">
                  {member.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;