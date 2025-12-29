import { Layout } from "@/components/layout/Layout";
import { Users, Target, Eye, FileText, Award } from "lucide-react";

const leadership = [
  {
    name: "Mariyappa H",
    role: "President",
    description: "Leading the trust's vision for rural development and community empowerment.",
  },
  {
    name: "Ashoka M",
    role: "Secretary",
    description: "Managing operations and ensuring effective program implementation.",
  },
  {
    name: "Chandrashekara R",
    role: "Vice President",
    description: "Supporting strategic initiatives and stakeholder engagement.",
  },
];

const About = () => {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="section-padding bg-muted/30 pt-32">
        <div className="container-narrow mx-auto">
          <div className="max-w-3xl">
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
              About Us
            </span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
              Transforming Rural Lives Through{" "}
              <span className="text-primary">Education</span> &{" "}
              <span className="text-secondary">Development</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Chaithanya Grameena Abhivruddhi Educational Trust (R) is a registered 
              non-governmental organization committed to the holistic development 
              of rural communities in Karnataka.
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
                  Established with the vision of creating self-sufficient and empowered 
                  rural communities, CGAE Trust has been working at the grassroots level 
                  in Vijayanagara District, Karnataka.
                </p>
                <p>
                  Our focus areas include education and skill development, women 
                  empowerment, health initiatives, child welfare, legal awareness, 
                  and environmental conservation.
                </p>
                <p>
                  We believe in sustainable development that is community-driven 
                  and culturally sensitive, ensuring lasting positive change in the 
                  lives of rural populations.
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
                  <dd className="font-medium text-foreground text-right">CGAE Trust (R)</dd>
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

      {/* Vision & Mission */}
      <section className="section-padding bg-muted/30">
        <div className="container-narrow mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Vision */}
            <div className="bg-card rounded-2xl p-8 border border-border card-hover">
              <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6">
                <Eye className="w-7 h-7 text-primary" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-foreground mb-4">
                Our Vision
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                To create self-reliant, educated, and empowered rural communities 
                where every individual has access to quality education, healthcare, 
                and opportunities for sustainable livelihood.
              </p>
            </div>

            {/* Mission */}
            <div className="bg-card rounded-2xl p-8 border border-border card-hover">
              <div className="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center mb-6">
                <Target className="w-7 h-7 text-secondary" />
              </div>
              <h3 className="text-2xl font-serif font-bold text-foreground mb-4">
                Our Mission
              </h3>
              <ul className="space-y-3 text-muted-foreground">
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 shrink-0" />
                  Provide quality education and skill development opportunities
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 shrink-0" />
                  Empower women through self-help groups and financial literacy
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 shrink-0" />
                  Ensure child welfare and protection of rights
                </li>
                <li className="flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 shrink-0" />
                  Promote environmental sustainability and awareness
                </li>
              </ul>
            </div>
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
              Trust Leadership
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Our dedicated leadership team brings together expertise and passion 
              for rural development.
            </p>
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

      {/* Values */}
      <section className="section-padding bg-foreground">
        <div className="container-narrow mx-auto text-center">
          <Award className="w-12 h-12 text-primary mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-primary-foreground mb-6">
            Our Core Values
          </h2>
          <div className="flex flex-wrap justify-center gap-4">
            {["Integrity", "Transparency", "Compassion", "Sustainability", "Community First"].map((value) => (
              <span 
                key={value}
                className="px-6 py-3 rounded-full bg-primary/20 text-primary font-medium"
              >
                {value}
              </span>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default About;
