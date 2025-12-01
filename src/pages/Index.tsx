import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import Hero from "@/components/Hero";
import FeatureCard from "@/components/FeatureCard";
import { Shield, Server, Cloud, Lock, Activity, FileCheck, Building2, Hospital, Briefcase, GraduationCap, Landmark, Heart } from "lucide-react";

const Index = () => {
  const features = [
    {
      icon: Server,
      title: "Managed IT Services",
      description: "Comprehensive IT support, maintenance, and proactive monitoring to keep your systems running smoothly 24/7.",
    },
    {
      icon: Shield,
      title: "Endpoint Protection & Zero Trust",
      description: "Next-generation security with EDR/XDR, threat intelligence, and zero-trust architecture implementation.",
    },
    {
      icon: Cloud,
      title: "Cloud Solutions",
      description: "Azure, AWS, and hybrid cloud migrations, management, and optimization for modern workplaces.",
    },
    {
      icon: Activity,
      title: "Network Design & Modernization",
      description: "Enterprise-grade network architecture, implementation, and ongoing optimization for peak performance.",
    },
    {
      icon: Lock,
      title: "Incident Response & Threat Hunting",
      description: "Rapid incident containment, forensic analysis, and proactive threat detection services.",
    },
    {
      icon: FileCheck,
      title: "Compliance & Governance",
      description: "NIST, ISO 27001, CMMC, HIPAA compliance assessments, policy documentation, and risk management.",
    },
  ];

  const industries = [
    { icon: Building2, name: "Small Businesses" },
    { icon: Briefcase, name: "Enterprise" },
    { icon: Hospital, name: "Healthcare" },
    { icon: GraduationCap, name: "Biotech / Pharma" },
    { icon: Landmark, name: "Government" },
    { icon: Heart, name: "Nonprofits" },
  ];

  return (
    <div>
      <Hero
        title="Comprehensive Secure IT & Cybersecurity Solutions for a Safer Digital Future"
        subtitle="Wayllis Systems delivers enterprise-grade IT services, cybersecurity defense, cloud modernization, and managed support that empower organizations to operate securely, efficiently, and with confidence."
        showBackground={true}
      >
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link to="/consultation">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-glow-accent">
              Book Consultation
            </Button>
          </Link>
          <Link to="/services">
            <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground/10">
              Explore Services
            </Button>
          </Link>
        </div>
      </Hero>

      {/* Key Feature Pillars */}
      <section className="relative py-20 bg-gradient-cyber overflow-hidden">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-5">
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: 'linear-gradient(hsl(211 100% 50% / 0.1) 1px, transparent 1px), linear-gradient(90deg, hsl(211 100% 50% / 0.1) 1px, transparent 1px)',
              backgroundSize: '50px 50px',
            }}
          />
        </div>
        
        {/* Glow effects */}
        <div className="absolute top-20 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-4">
              Our Core Services
            </h2>
            <p className="text-primary-foreground/90 max-w-2xl mx-auto">
              Comprehensive IT and cybersecurity solutions tailored to protect and empower your organization.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <FeatureCard {...feature} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Industries Section */}
      <section className="relative py-20 bg-gradient-cyber overflow-hidden">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-5">
          <div 
            className="absolute inset-0"
            style={{
              backgroundImage: 'linear-gradient(hsl(211 100% 50% / 0.1) 1px, transparent 1px), linear-gradient(90deg, hsl(211 100% 50% / 0.1) 1px, transparent 1px)',
              backgroundSize: '50px 50px',
            }}
          />
        </div>
        
        {/* Glow effects */}
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-4">
              Industries We Serve
            </h2>
            <p className="text-primary-foreground/90 max-w-2xl mx-auto">
              Trusted by organizations across multiple sectors for mission-critical IT and security solutions.
            </p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {industries.map((industry, index) => (
              <div
                key={index}
                className="flex flex-col items-center justify-center p-6 bg-primary/40 backdrop-blur-sm border border-secondary/30 rounded-lg hover:border-secondary transition-all hover:shadow-glow-primary group"
              >
                <industry.icon className="w-12 h-12 text-accent mb-3 group-hover:scale-110 transition-transform" />
                <p className="text-sm font-medium text-primary-foreground text-center">{industry.name}</p>
              </div>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link to="/industries">
              <Button variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground">
                View All Industries
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-cyber">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-6">
            Ready to Secure Your Digital Future?
          </h2>
          <p className="text-primary-foreground/90 max-w-2xl mx-auto mb-8">
            Let's discuss how Wayllis Systems can protect your organization, modernize your IT infrastructure, and ensure compliance.
          </p>
          <Link to="/consultation">
            <Button size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-glow-accent">
              Schedule a Free Consultation
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Index;
