import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

const WayllisLogo = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M16 2L27.8564 9V23L16 30L4.14359 23V9L16 2Z" stroke="currentColor" strokeWidth="1.5" className="text-accent" />
    <path d="M16 7L22 10.5V17.5C22 20.5 19.5 23 16 25C12.5 23 10 20.5 10 17.5V10.5L16 7Z" fill="currentColor" className="text-accent opacity-20" />
    <path d="M16 7L22 10.5V17.5C22 20.5 19.5 23 16 25C12.5 23 10 20.5 10 17.5V10.5L16 7Z" stroke="currentColor" strokeWidth="1.2" className="text-accent" />
    <circle cx="16" cy="15" r="2" fill="currentColor" className="text-secondary" />
    <line x1="16" y1="15" x2="16" y2="11" stroke="currentColor" strokeWidth="1.5" className="text-secondary opacity-60" />
    <line x1="16" y1="15" x2="19" y2="17" stroke="currentColor" strokeWidth="1.5" className="text-secondary opacity-60" />
    <line x1="16" y1="15" x2="13" y2="17" stroke="currentColor" strokeWidth="1.5" className="text-secondary opacity-60" />
  </svg>
);

const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground border-t border-secondary/20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <WayllisLogo />
              <div className="flex flex-col leading-tight">
                <span className="text-xl font-display font-bold tracking-tight">WAYLLIS</span>
                <span className="text-[10px] font-medium text-accent tracking-[0.2em] -mt-1">SYSTEMS</span>
              </div>
            </div>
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
        </div>
      </div>
    </footer>
  );
};

export default Footer;
