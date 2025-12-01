import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import { Zap, Shield, Network, AlertTriangle, Radio, Lock } from "lucide-react";

const CriticalInfrastructure = () => {
  const services = [
    {
      icon: Zap,
      title: "ICS/SCADA Security",
      description: "Protect industrial control systems and supervisory control and data acquisition infrastructure.",
      features: [
        "OT network segmentation",
        "ICS vulnerability assessments",
        "Anomaly detection and monitoring",
        "Secure remote access solutions",
        "Protocol-level security controls",
        "Asset inventory and management",
      ],
    },
    {
      icon: Network,
      title: "High-Availability Infrastructure",
      description: "Mission-critical IT systems designed for 24/7 uptime and resilience.",
      features: [
        "Redundant network architecture",
        "Failover and load balancing",
        "Real-time monitoring and alerting",
        "Performance optimization",
        "Predictive maintenance",
        "Geographic redundancy",
      ],
    },
    {
      icon: Shield,
      title: "Compliance & Regulatory Support",
      description: "Navigate complex regulatory requirements specific to critical infrastructure sectors.",
      features: [
        "NERC CIP compliance",
        "TSA Pipeline Security Guidelines",
        "NIST Cybersecurity Framework",
        "Sector-specific regulations",
        "Audit readiness and documentation",
        "Continuous compliance monitoring",
      ],
    },
    {
      icon: AlertTriangle,
      title: "Threat Intelligence & Response",
      description: "Advanced threat detection and rapid incident response for critical operations.",
      features: [
        "Sector-specific threat intelligence",
        "24/7 Security Operations Center (SOC)",
        "Incident response planning",
        "Forensic analysis capabilities",
        "Threat hunting services",
        "Emergency response coordination",
      ],
    },
    {
      icon: Radio,
      title: "Communications Security",
      description: "Secure, reliable communication systems for emergency and operational needs.",
      features: [
        "Encrypted voice and data systems",
        "Radio frequency security",
        "Backup communication channels",
        "Emergency alert systems",
        "Interoperable communications",
        "Secure collaboration platforms",
      ],
    },
    {
      icon: Lock,
      title: "Physical-Cyber Convergence",
      description: "Integrated security approach combining physical and digital protection.",
      features: [
        "Access control systems integration",
        "Video surveillance security",
        "Biometric authentication",
        "Perimeter security monitoring",
        "Environmental controls protection",
        "Physical security information management",
      ],
    },
  ];

  return (
    <div>
      <Hero
        title="Critical Infrastructure Protection"
        subtitle="Specialized IT and cybersecurity solutions for organizations operating essential services and critical infrastructure."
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
              Critical infrastructure organizations face unique security challenges requiring specialized expertise. Wayllis Systems delivers comprehensive IT and cybersecurity solutions tailored to the demands of energy, utilities, transportation, communications, and other essential services.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <ServiceCard {...service} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Critical Infrastructure Sectors */}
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
              Sectors We Serve
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-primary/40 backdrop-blur-sm border border-secondary/30 rounded-lg">
                <h3 className="text-xl font-display font-semibold text-primary-foreground mb-2">Energy & Utilities</h3>
                <p className="text-sm text-primary-foreground/80">Power generation, transmission, distribution, water, and wastewater</p>
              </div>
              <div className="text-center p-6 bg-primary/40 backdrop-blur-sm border border-secondary/30 rounded-lg">
                <h3 className="text-xl font-display font-semibold text-primary-foreground mb-2">Transportation</h3>
                <p className="text-sm text-primary-foreground/80">Aviation, rail, maritime, pipeline, and mass transit systems</p>
              </div>
              <div className="text-center p-6 bg-primary/40 backdrop-blur-sm border border-secondary/30 rounded-lg">
                <h3 className="text-xl font-display font-semibold text-primary-foreground mb-2">Communications</h3>
                <p className="text-sm text-primary-foreground/80">Telecommunications, internet service providers, broadcast systems</p>
              </div>
              <div className="text-center p-6 bg-primary/40 backdrop-blur-sm border border-secondary/30 rounded-lg">
                <h3 className="text-xl font-display font-semibold text-primary-foreground mb-2">Emergency Services</h3>
                <p className="text-sm text-primary-foreground/80">911 centers, first responders, emergency management agencies</p>
              </div>
              <div className="text-center p-6 bg-primary/40 backdrop-blur-sm border border-secondary/30 rounded-lg">
                <h3 className="text-xl font-display font-semibold text-primary-foreground mb-2">Manufacturing</h3>
                <p className="text-sm text-primary-foreground/80">Chemical plants, food production, defense industrial base</p>
              </div>
              <div className="text-center p-6 bg-primary/40 backdrop-blur-sm border border-secondary/30 rounded-lg">
                <h3 className="text-xl font-display font-semibold text-primary-foreground mb-2">Financial Services</h3>
                <p className="text-sm text-primary-foreground/80">Banking systems, payment networks, financial institutions</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why It Matters */}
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
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-6">
              Why Critical Infrastructure Security Matters
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-8">
              Critical infrastructure sectors face sophisticated nation-state actors, ransomware groups, and insider threats. A security breach can impact public safety, economic stability, and national security. Our specialized expertise ensures your organization maintains operational resilience while meeting stringent regulatory requirements.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <div className="text-center">
                <div className="text-4xl font-bold text-accent mb-2">99.99%</div>
                <p className="font-semibold text-primary-foreground">Target Uptime</p>
                <p className="text-sm text-primary-foreground/80 mt-1">Mission-critical availability</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-accent mb-2">24/7</div>
                <p className="font-semibold text-primary-foreground">Monitoring & Support</p>
                <p className="text-sm text-primary-foreground/80 mt-1">Round-the-clock security operations</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-accent mb-2">&lt;15min</div>
                <p className="font-semibold text-primary-foreground">Incident Response</p>
                <p className="text-sm text-primary-foreground/80 mt-1">Rapid threat containment</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CriticalInfrastructure;
