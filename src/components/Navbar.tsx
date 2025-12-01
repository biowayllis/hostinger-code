import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

const WayllisLogo = () => (
  <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg" className="group-hover:drop-shadow-[0_0_8px_rgba(27,242,140,0.6)] transition-all">
    {/* Outer hexagon frame */}
    <path d="M16 2L27.8564 9V23L16 30L4.14359 23V9L16 2Z" stroke="currentColor" strokeWidth="1.5" className="text-accent" />
    
    {/* Inner shield/lock shape */}
    <path d="M16 7L22 10.5V17.5C22 20.5 19.5 23 16 25C12.5 23 10 20.5 10 17.5V10.5L16 7Z" fill="currentColor" className="text-accent opacity-20" />
    <path d="M16 7L22 10.5V17.5C22 20.5 19.5 23 16 25C12.5 23 10 20.5 10 17.5V10.5L16 7Z" stroke="currentColor" strokeWidth="1.2" className="text-accent" />
    
    {/* Central data node lines */}
    <circle cx="16" cy="15" r="2" fill="currentColor" className="text-secondary" />
    <line x1="16" y1="15" x2="16" y2="11" stroke="currentColor" strokeWidth="1.5" className="text-secondary opacity-60" />
    <line x1="16" y1="15" x2="19" y2="17" stroke="currentColor" strokeWidth="1.5" className="text-secondary opacity-60" />
    <line x1="16" y1="15" x2="13" y2="17" stroke="currentColor" strokeWidth="1.5" className="text-secondary opacity-60" />
  </svg>
);

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Industries", path: "/industries" },
    { name: "Federal", path: "/federal" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-primary/95 backdrop-blur-sm border-b border-secondary/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 group">
            <WayllisLogo />
            <div className="flex flex-col leading-tight">
              <span className="text-xl font-display font-bold text-primary-foreground tracking-tight">
                WAYLLIS
              </span>
              <span className="text-[10px] font-medium text-accent tracking-[0.2em] -mt-1">
                SYSTEMS
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className="text-primary-foreground/80 hover:text-accent transition-colors font-medium"
              >
                {link.name}
              </Link>
            ))}
            <Link to="/consultation">
              <Button variant="default" className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-glow-accent">
                Book Consultation
              </Button>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-primary-foreground"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden py-4 animate-fade-in">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setIsOpen(false)}
                className="block py-2 text-primary-foreground/80 hover:text-accent transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <Link to="/consultation" onClick={() => setIsOpen(false)}>
              <Button variant="default" className="w-full mt-4 bg-accent text-accent-foreground hover:bg-accent/90">
                Book Consultation
              </Button>
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
