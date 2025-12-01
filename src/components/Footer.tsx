import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";
import Logo from "@/components/Logo";

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground border-t border-secondary/20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <Logo variant="full" theme="dark" className="mb-4" />
            <p className="text-primary-foreground/70 text-sm">
              Comprehensive IT services and cybersecurity solutions for a safer digital future.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-display font-semibold mb-4">Quick Links</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/about" className="text-primary-foreground/70 hover:text-accent transition-colors">About Us</Link></li>
              <li><Link to="/services" className="text-primary-foreground/70 hover:text-accent transition-colors">Services</Link></li>
              <li><Link to="/industries" className="text-primary-foreground/70 hover:text-accent transition-colors">Industries</Link></li>
              <li><Link to="/federal" className="text-primary-foreground/70 hover:text-accent transition-colors">Federal Contracting</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-display font-semibold mb-4">Services</h3>
            <ul className="space-y-2 text-sm">
              <li><Link to="/cybersecurity" className="text-primary-foreground/70 hover:text-accent transition-colors">Cybersecurity</Link></li>
              <li><Link to="/cloud-engineering" className="text-primary-foreground/70 hover:text-accent transition-colors">Cloud Engineering</Link></li>
              <li><Link to="/compliance" className="text-primary-foreground/70 hover:text-accent transition-colors">Compliance & Risk</Link></li>
              <li><Link to="/services" className="text-primary-foreground/70 hover:text-accent transition-colors">Managed IT</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-display font-semibold mb-4">Contact</h3>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2 text-primary-foreground/70">
                <Mail className="w-4 h-4 text-accent" />
                <span>info@wayllissystems.com</span>
              </li>
              <li className="flex items-center gap-2 text-primary-foreground/70">
                <Phone className="w-4 h-4 text-accent" />
                <span>(555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2 text-primary-foreground/70">
                <MapPin className="w-4 h-4 text-accent" />
                <span>Texas, USA</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 mt-8 pt-8 text-center text-sm text-primary-foreground/70">
          <p>&copy; {new Date().getFullYear()} Wayllis Systems LLC. All rights reserved.</p>
          <div className="flex items-center justify-center gap-4 mt-3">
            <Link to="/privacy" className="hover:text-accent transition-colors">Privacy Policy</Link>
            <span>•</span>
            <Link to="/terms" className="hover:text-accent transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
