import { Link } from "react-router-dom";
import { Phone, MapPin, Mail } from "lucide-react";
import cgaetLogo from "@/assets/cgaet-logo.jpeg";

export const Footer = () => {
  const quickLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Programs", href: "/programs" },
    { name: "Legal", href: "/legal" },
  ];

  const resourceLinks = [
    { name: "News", href: "/news" },
    { name: "Gallery", href: "/gallery" },
    { name: "Contact", href: "/contact" },
  ];
  return (
    <footer className="bg-foreground text-primary-foreground">
      {/* Main Footer */}
      <div className="container-narrow mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* About */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-full bg-primary/20 flex items-center justify-center overflow-hidden">
                <img 
                  src={cgaetLogo} 
                  alt="Chaithanya Logo" 
                  className="w-10 h-10 object-contain"
                />
              </div>
              <div>
                <span className="text-lg font-serif font-semibold block">
                  Chaithanya
                </span>
              </div>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed mb-4">
              Empowering rural communities through education, skill development, and social welfare initiatives.
            </p>
            <p className="text-xs text-primary-foreground/50">
              Registered under Indian Trusts Act
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-primary-foreground/70 hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6">Resources</h4>
            <ul className="space-y-3">
              {resourceLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="text-primary-foreground/70 hover:text-primary transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-serif text-lg font-semibold mb-6">Contact Info</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary mt-0.5 shrink-0" />
                <span className="text-primary-foreground/70 text-sm">
                  Devalapura, Hosapete (Taluk),<br />
                  Vijayanagara District,<br />
                  Karnataka – 583222
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <a 
                  href="tel:+919448832917" 
                  className="text-primary-foreground/70 hover:text-primary transition-colors text-sm"
                >
                  +91 94488 32917
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a 
                  href="mailto:chaithanya.gaet@gmail.com" 
                  className="text-primary-foreground/70 hover:text-primary transition-colors text-sm"
                >
                  chaithanya.gaet@gmail.com
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-primary-foreground/10">
        <div className="container-narrow mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-primary-foreground/50 text-sm text-center md:text-left">
              © 2024 Chaithanya. All rights reserved.
            </p>
            <div className="flex items-center gap-2 text-xs text-primary-foreground/50">
              <span className="px-2 py-1 rounded bg-primary/20 text-primary">12A Certified</span>
              <span className="px-2 py-1 rounded bg-primary/20 text-primary">80G Certified</span>
              <span className="px-2 py-1 rounded bg-secondary/20 text-secondary">CSR-1 Registered</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
