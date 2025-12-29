import { Link } from "react-router-dom";
import { ArrowRight, Shield, FileCheck, Building2 } from "lucide-react";
import { Button } from "@/components/ui/button";

const certifications = [
  { label: "12A Certified", description: "Tax Exemption" },
  { label: "80G Certified", description: "Donor Tax Benefits" },
  { label: "CSR-1 Registered", description: "Corporate Partnerships" },
  { label: "DARPAN Listed", description: "NITI Aayog Portal" },
];

export const TrustSection = () => {
  return (
    <section className="section-padding bg-muted/50">
      <div className="container-narrow mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
              About The Trust
            </span>
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">
              Committed to{" "}
              <span className="text-primary">Transparency</span> &{" "}
              <span className="text-secondary">Impact</span>
            </h2>
            <p className="text-muted-foreground mb-6 leading-relaxed">
              Chaithanya Grameena Abhivruddhi Educational Trust (R) is a registered 
              non-profit organization based in Vijayanagara District, Karnataka. 
              Since our inception, we have been working tirelessly to uplift rural 
              communities through education, skill development, and welfare programs.
            </p>
            <p className="text-muted-foreground mb-8 leading-relaxed">
              We are fully compliant with all government regulations and maintain 
              complete transparency in our operations, making us a trusted partner 
              for CSR initiatives and donor contributions.
            </p>

            <div className="flex flex-wrap gap-4">
              <Button asChild variant="default" size="lg">
                <Link to="/about">
                  Learn More
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" size="lg">
                <Link to="/legal">
                  View Certifications
                </Link>
              </Button>
            </div>
          </div>

          {/* Certifications Card */}
          <div className="bg-card rounded-2xl p-8 shadow-soft border border-border">
            <div className="flex items-center gap-3 mb-8">
              <div className="w-12 h-12 rounded-xl bg-secondary/10 flex items-center justify-center">
                <Shield className="w-6 h-6 text-secondary" />
              </div>
              <div>
                <h3 className="font-serif text-xl font-semibold text-foreground">
                  Legal Certifications
                </h3>
                <p className="text-sm text-muted-foreground">
                  Fully compliant & transparent
                </p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-8">
              {certifications.map((cert, index) => (
                <div 
                  key={index}
                  className="p-4 rounded-xl bg-muted/50 border border-border hover:border-primary/30 transition-colors"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <FileCheck className="w-4 h-4 text-primary" />
                    <span className="text-sm font-semibold text-foreground">
                      {cert.label}
                    </span>
                  </div>
                  <span className="text-xs text-muted-foreground">
                    {cert.description}
                  </span>
                </div>
              ))}
            </div>

            <div className="flex items-center gap-3 p-4 rounded-xl bg-secondary/5 border border-secondary/20">
              <Building2 className="w-5 h-5 text-secondary shrink-0" />
              <p className="text-sm text-muted-foreground">
                Eligible for Corporate Social Responsibility (CSR) partnerships under Schedule VII
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
