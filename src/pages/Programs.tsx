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
import { cn } from "@/lib/utils";

const programCategories = [
  {
    id: "education",
    icon: GraduationCap,
    title: "Education & Skill Development",
    description: "Empowering youth and adults through education, vocational training, and capacity building programs.",
    color: "primary",
    programs: [
      {
        title: "Rural School Support Program",
        year: "2019-Present",
        location: "Multiple villages, Vijayanagara District",
        description: "Providing educational materials, infrastructure support, and scholarship assistance to students in government schools.",
      },
      {
        title: "Vocational Training for Youth",
        year: "2020-Present",
        location: "Hosapete & surrounding areas",
        description: "Skills training in tailoring, computer literacy, and agricultural practices for unemployed youth.",
      },
      {
        title: "Adult Literacy Programs",
        year: "2018-Present",
        location: "Rural villages",
        description: "Enabling adults to read, write, and manage basic financial transactions through literacy classes.",
      },
    ],
  },
  {
    id: "women",
    icon: Users,
    title: "Women Empowerment",
    description: "Enabling women to achieve financial independence and leadership through self-help groups and training.",
    color: "secondary",
    programs: [
      {
        title: "Self-Help Groups (SHGs)",
        year: "2017-Present",
        location: "25+ villages",
        description: "Formation and support of women's self-help groups for savings, micro-credit, and collective enterprises.",
      },
      {
        title: "Financial Literacy Workshops",
        year: "2019-Present",
        location: "Vijayanagara District",
        description: "Training women on banking, savings, budgeting, and accessing government schemes.",
      },
      {
        title: "Entrepreneurship Development",
        year: "2021-Present",
        location: "Hosapete Taluk",
        description: "Supporting women entrepreneurs with training, market linkages, and seed funding.",
      },
    ],
  },
  {
    id: "health",
    icon: Heart,
    title: "Health Camps",
    description: "Bringing healthcare access to underserved communities through free medical camps and awareness programs.",
    color: "primary",
    programs: [
      {
        title: "Free Medical Camps",
        year: "Annual",
        location: "Rural villages",
        description: "General health checkups, eye camps, dental camps, and distribution of free medicines.",
      },
      {
        title: "Health Awareness Drives",
        year: "Ongoing",
        location: "Schools & villages",
        description: "Awareness on hygiene, nutrition, maternal health, and disease prevention.",
      },
      {
        title: "Blood Donation Camps",
        year: "Bi-annual",
        location: "Hosapete",
        description: "Organizing blood donation drives in partnership with local hospitals.",
      },
    ],
  },
  {
    id: "child",
    icon: Scale,
    title: "Child Welfare & Legal Awareness",
    description: "Protecting children's rights and spreading legal awareness in rural communities.",
    color: "secondary",
    programs: [
      {
        title: "Child Rights Awareness",
        year: "2019-Present",
        location: "Schools across district",
        description: "Educating children and parents about child rights, protection laws, and reporting mechanisms.",
      },
      {
        title: "Legal Literacy Camps",
        year: "Quarterly",
        location: "Village panchayats",
        description: "Free legal awareness sessions on property rights, domestic violence laws, and government schemes.",
      },
      {
        title: "Child Protection Programs",
        year: "Ongoing",
        location: "Vijayanagara District",
        description: "Working with authorities to identify and support vulnerable children.",
      },
    ],
  },
  {
    id: "environment",
    icon: Leaf,
    title: "Environment & Animal Welfare",
    description: "Promoting environmental sustainability and compassion towards animals.",
    color: "primary",
    programs: [
      {
        title: "Tree Plantation Drives",
        year: "Annual",
        location: "Schools, public spaces",
        description: "Planting saplings and promoting green cover in villages and urban areas.",
      },
      {
        title: "Environmental Awareness",
        year: "Ongoing",
        location: "Schools & communities",
        description: "Programs on waste management, water conservation, and sustainable practices.",
      },
      {
        title: "Animal Welfare Initiatives",
        year: "2020-Present",
        location: "District-wide",
        description: "Supporting animal shelters and organizing veterinary camps for livestock.",
      },
    ],
  },
];

const Programs = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="section-padding bg-muted/30 pt-32">
        <div className="container-narrow mx-auto">
          <div className="max-w-3xl">
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
              Our Work
            </span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
              Programs & Activities
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              We implement diverse programs across education, health, women empowerment, 
              child welfare, and environmental sustainability to create lasting positive 
              change in rural communities.
            </p>
          </div>
        </div>
      </section>

      {/* Programs Section */}
      <section className="section-padding">
        <div className="container-narrow mx-auto">
          <div className="space-y-20">
            {programCategories.map((category, catIndex) => (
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
                  {category.programs.map((program, progIndex) => (
                    <div 
                      key={progIndex}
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
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-muted/30">
        <div className="container-narrow mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-4">
            Want to Support Our Programs?
          </h2>
          <p className="text-muted-foreground mb-8 max-w-2xl mx-auto">
            Partner with us through CSR initiatives, volunteer opportunities, 
            or direct support to amplify our impact.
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
