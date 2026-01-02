import { Layout } from "@/components/layout/Layout";
import { Shield, FileCheck, CheckCircle2, ExternalLink } from "lucide-react";
import { cn } from "@/lib/utils";

const trustIdentity = {
  fullName: "Chaithanya Grameena Abhivruddhi Educational Trust (R)",
  type: "Registered Trust",
  category: "Charitable/Educational",
  location: "Devalapura, Hosapete",
  district: "Vijayanagara",
  pinCode: "583222"
};

const csrInfo = {
  title: "CSR Partnership Ready",
  description: "Chaithanya is registered under CSR-1 and is eligible to receive Corporate Social Responsibility funds. Our programs align with Schedule VII activities under the Companies Act, 2013.",
  complianceTitle: "Our Compliance Standards",
  categories: ["Education", "Women Empowerment", "Rural Development", "Healthcare"]
};

const certifications = [
  {
    title: "Trust Registration",
    number: "HSP-400026-2020-21",
    description: "Official trust registration number issued by the Registrar of Trusts",
    category: "Legal Identity",
  },
  // {
  //   title: "PAN Number",
  //   // number: "AADTC1891Q",
  //   description: "Permanent Account Number issued by Income Tax Department of India",
  //   category: "Tax Identity",
  // },
  {
    title: "12A Registration",
    number: "AADTC1891QE2023180",
    description: "Tax exemption certificate under Section 12A of Income Tax Act, 1961",
    category: "Tax Exemption",
  },
  {
    title: "80G Certification",
    number: "AADTC1891QF20231",
    description: "Donors can claim 50% tax deduction on donations under Section 80G",
    category: "Donor Benefits",
  },
  {
    title: "CSR-1 Registration",
    number: "CSR-1 Registered",
    description: "Registered entity eligible for CSR funding under Companies Act, 2013",
    category: "Corporate Partnership",
  },
  {
    title: "DARPAN (NGO-PS)",
    number: "BKIV/26//2020/21",
    description: "Listed on NITI Aayog's NGO-DARPAN portal for government partnerships",
    category: "Government Portal",
  },
  {
    title: "LEI Code",
    number: "9845005CF7C98136L083",
    description: "Legal Entity Identifier for global financial transactions",
    category: "Financial Identity",
  },
];

const compliancePoints = [
  "Annual audited financial statements",
  "Regular compliance with Income Tax filings",
  "Transparent utilization of funds",
  "Proper documentation of all programs",
  "Regular board meetings and governance",
  "Adherence to Trust Act regulations",
];

const Legal = () => {
  
  return (
    <Layout>
      {/* Hero Section */}
      <section className="relative section-padding bg-gradient-legal pt-32 overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-10 right-1/4 w-56 h-56 bg-gradient-radial-primary rounded-full blur-3xl opacity-70"></div>
        <div className="absolute bottom-16 left-1/3 w-72 h-72 bg-gradient-radial-secondary rounded-full blur-3xl opacity-60"></div>
        <div className="absolute top-1/2 right-10 w-40 h-40 bg-gradient-radial-accent rounded-full blur-2xl opacity-75"></div>
        <div className="absolute bottom-1/4 right-1/2 w-32 h-32 bg-gradient-radial-gray rounded-full blur-xl opacity-50"></div>
        
        {/* Additional geometric shapes */}
        <div className="absolute top-28 left-20 w-18 h-18 border-2 border-accent/25 rounded-lg rotate-12"></div>
        <div className="absolute bottom-40 right-1/4 w-14 h-14 bg-primary/20 rounded-full"></div>
        
        <div className="container-narrow mx-auto relative z-10">
          <div className="max-w-3xl">
            <span className="inline-block text-sm font-semibold text-primary uppercase tracking-wider mb-4">
              Transparency & Accountability
            </span>
            <h1 className="text-4xl md:text-5xl font-serif font-bold text-foreground mb-6">
              Legal & Compliance
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Our commitment to transparency and legal compliance in all our operations and programs.
            </p>
          </div>
        </div>
      </section>

      {/* Trust Identity */}
      <section className="section-padding">
        <div className="container-narrow mx-auto">
          <div className="bg-card rounded-2xl p-8 md:p-12 border border-border mb-12">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 rounded-xl bg-secondary/10 flex items-center justify-center">
                <Shield className="w-7 h-7 text-secondary" />
              </div>
              <div>
                <h2 className="text-2xl font-serif font-bold text-foreground">
                  Trust Identity
                </h2>
                <p className="text-muted-foreground">Official registration details</p>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex justify-between py-3 border-b border-border">
                  <span className="text-muted-foreground">Full Name</span>
                  <span className="font-medium text-foreground text-right text-sm">
                    {trustIdentity.fullName}
                  </span>
                </div>
                <div className="flex justify-between py-3 border-b border-border">
                  <span className="text-muted-foreground">Type</span>
                  <span className="font-medium text-foreground">{trustIdentity.type}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-border">
                  <span className="text-muted-foreground">Category</span>
                  <span className="font-medium text-foreground">{trustIdentity.category}</span>
                </div>
              </div>
              <div className="space-y-4">
                <div className="flex justify-between py-3 border-b border-border">
                  <span className="text-muted-foreground">Location</span>
                  <span className="font-medium text-foreground text-right">{trustIdentity.location}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-border">
                  <span className="text-muted-foreground">District</span>
                  <span className="font-medium text-foreground">{trustIdentity.district}</span>
                </div>
                <div className="flex justify-between py-3 border-b border-border">
                  <span className="text-muted-foreground">PIN Code</span>
                  <span className="font-medium text-foreground">{trustIdentity.pinCode}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Certifications Grid */}
          <div className="mb-16">
            <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-8 text-center">
              Certifications & Registrations
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {certifications.map((cert, index) => (
                <div 
                  key={index}
                  className="bg-card rounded-xl p-6 border border-border hover:border-primary/30 transition-all card-hover"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <FileCheck className="w-5 h-5 text-primary" />
                    <span className="text-xs font-medium text-primary bg-primary/10 px-2 py-1 rounded-full">
                      {cert.category}
                    </span>
                  </div>
                  <h3 className="text-lg font-serif font-semibold text-foreground mb-2">
                    {cert.title}
                  </h3>
                  <p className="text-sm font-mono text-primary mb-3 bg-muted px-3 py-2 rounded-lg">
                    {cert.number}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {cert.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* CSR Eligibility */}
          <div className="bg-secondary/5 rounded-2xl p-8 md:p-12 border border-secondary/20 mb-12">
            <div className="grid lg:grid-cols-2 gap-8 items-center">
              <div>
                <span className="inline-block text-sm font-semibold text-secondary uppercase tracking-wider mb-4">
                  For Corporates
                </span>
                <h2 className="text-2xl md:text-3xl font-serif font-bold text-foreground mb-4">
                  {csrInfo.title}
                </h2>
                <p className="text-muted-foreground mb-6 leading-relaxed">
                  {csrInfo.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {csrInfo.categories.map((category, index) => (
                    <span key={index} className="px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-medium">
                      {category}
                    </span>
                  ))}
                </div>
              </div>
              <div className="bg-card rounded-xl p-6 border border-border">
                <h4 className="font-serif font-semibold text-foreground mb-4">
                  {csrInfo.complianceTitle}
                </h4>
                <ul className="space-y-3">
                  {compliancePoints.map((point, index) => (
                    <li key={index} className="flex items-start gap-3">
                      <CheckCircle2 className="w-5 h-5 text-secondary shrink-0 mt-0.5" />
                      <span className="text-sm text-muted-foreground">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Verification Note */}
          <div className="bg-muted/50 rounded-xl p-6 border border-border text-center">
            <p className="text-sm text-muted-foreground mb-3">
              All certifications can be verified through respective government portals.
            </p>
            <a 
              href="https://ngodarpan.gov.in" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary hover:text-primary/80 text-sm font-medium transition-colors"
            >
              Verify on NGO DARPAN Portal
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>
    </Layout>
  );
};

export default Legal;
