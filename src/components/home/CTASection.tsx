import { Link } from "react-router-dom";
import { ArrowRight, Phone, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";

export const CTASection = () => {
  return (
    <section className="section-padding bg-foreground relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-0 left-0 w-96 h-96 bg-primary rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary rounded-full blur-3xl" />
      </div>

      <div className="container-narrow mx-auto relative z-10">
        <div className="text-center max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif font-bold text-primary-foreground mb-6">
            Partner With Us for{" "}
            <span className="text-primary">Meaningful Impact</span>
          </h2>
          <p className="text-lg text-primary-foreground/70 mb-10 leading-relaxed">
            Whether you're looking for CSR partnerships, volunteer opportunities, 
            or want to support our initiatives, we'd love to connect with you.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <Button asChild variant="hero" size="xl">
              <Link to="/contact">
                Contact Us
                <ArrowRight className="w-5 h-5" />
              </Link>
            </Button>
            <Button asChild variant="heroOutline" size="xl">
              <Link to="/programs">
                Explore Programs
              </Link>
            </Button>
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 text-primary-foreground/60">
            <a 
              href="tel:+919448832917"
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Phone className="w-5 h-5" />
              <span>+91 94488 32917</span>
            </a>
            <span className="hidden sm:block">•</span>
            <a 
              href="mailto:cgaetrust@gmail.com"
              className="flex items-center gap-2 hover:text-primary transition-colors"
            >
              <Mail className="w-5 h-5" />
              <span>cgaetrust@gmail.com</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
