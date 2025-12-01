import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import Logo from "@/components/Logo";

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
          {/* Logo - Icon only on mobile, full on desktop */}
          <Link to="/" className="flex items-center">
            <Logo variant="icon" theme="dark" className="md:hidden" />
            <Logo variant="full" theme="dark" className="hidden md:flex" />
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
