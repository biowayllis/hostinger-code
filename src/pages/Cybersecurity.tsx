import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import { Shield, Eye, Lock, AlertTriangle } from "lucide-react";

const Cybersecurity = () => {
  const services = [
    {
      icon: Shield,
      title: "Threat Defense Services",
      description: "Multi-layered security to detect and prevent cyber threats before they impact your business.",
      features: [
        "Endpoint Detection & Response (EDR/XDR)",
        "Threat intelligence integration",
        "24/7 security monitoring",
        "Brute-force attack prevention",
        "Email and phishing protection",
        "Advanced malware protection",
      ],
    },
    {
      icon: Lock,
      title: "Secure Access & Identity",
      description: "Ensure only authorized users access your systems with zero-trust principles.",
      features: [
        "Multi-factor authentication (MFA)",
        "Zero Trust architecture",
        "Single sign-on (SSO)",
        "Least privilege access models",
        "Identity governance",
        "Privileged access management",
      ],
    },
    {
      icon: Eye,
      title: "Vulnerability & Risk Management",
      description: "Proactive identification and remediation of security weaknesses.",
      features: [
        "Network vulnerability scanning",
        "Configuration hardening",
        "Attack surface reduction",
        "Patch management",
        "Security posture assessments",
        "Penetration testing coordination",
      ],
    },
    {
      icon: AlertTriangle,
      title: "Incident Response",
      description: "Rapid response and recovery when security incidents occur.",
      features: [
        "Incident containment",
        "Recovery and restoration",
        "Root-cause analysis",
        "Digital forensics (Level 1-2)",
        "Post-incident reporting",
        "Lessons learned documentation",
      ],
    },
  ];

  return (
    <div>
      <Hero
        title="Cybersecurity & Threat Protection"
        subtitle="Defend your organization against evolving cyber threats with enterprise-grade security solutions and expert threat intelligence."
        showBackground={true}
        backgroundTheme="cybersecurity"
      />

      <section className="relative py-20 bg-gradient-cyber overflow-hidden">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(hsl(211 100% 50% / 0.1) 1px, transparent 1px), linear-gradient(90deg, hsl(211 100% 50% / 0.1) 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }} />
        </div>
        
        {/* Glow effects */}
        <div className="absolute top-20 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto mb-16 text-center">
            <p className="text-lg text-primary-foreground/90">
              In today's threat landscape, cybersecurity is not optional—it's essential. Wayllis Systems provides comprehensive security services that protect your data, systems, and reputation from increasingly sophisticated cyber threats.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-6">
            {services.map((service, index) => (
              <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <ServiceCard {...service} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Security Approach */}
      <section className="relative py-20 bg-gradient-cyber overflow-hidden">
        {/* Subtle grid pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(hsl(211 100% 50% / 0.1) 1px, transparent 1px), linear-gradient(90deg, hsl(211 100% 50% / 0.1) 1px, transparent 1px)',
            backgroundSize: '50px 50px'
          }} />
        </div>
        
        {/* Glow effects */}
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-8 text-center">
              Our Security Approach
            </h2>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-accent mb-2">1</div>
                <h3 className="text-xl font-display font-semibold text-primary-foreground mb-2">Assess</h3>
                <p className="text-primary-foreground/90">Identify vulnerabilities and security gaps in your environment.</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-accent mb-2">2</div>
                <h3 className="text-xl font-display font-semibold text-primary-foreground mb-2">Protect</h3>
                <p className="text-primary-foreground/90">Implement layered defenses and security controls.</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-accent mb-2">3</div>
                <h3 className="text-xl font-display font-semibold text-primary-foreground mb-2">Monitor</h3>
                <p className="text-primary-foreground/90">Continuous monitoring and threat detection 24/7.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Cybersecurity;
