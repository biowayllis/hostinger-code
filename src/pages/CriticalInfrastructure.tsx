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

      {/* Case Studies */}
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
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-4 text-center">
              Success Stories
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-12 text-center max-w-3xl mx-auto">
              Real-world examples of how we have helped critical infrastructure organizations strengthen their security posture and operational resilience.
            </p>

            <div className="space-y-8">
              {/* Case Study 1 */}
              <div className="bg-primary/40 backdrop-blur-sm border border-secondary/30 rounded-lg p-8 hover:border-secondary transition-all hover:scale-[1.01]">
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-accent/20 rounded-lg">
                    <Zap className="w-8 h-8 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-bold text-primary-foreground mb-2">
                      Regional Energy Utility
                    </h3>
                    <p className="text-sm text-accent font-semibold">Energy Distribution | NERC CIP Compliance</p>
                  </div>
                </div>
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-primary-foreground mb-3">Challenge</h4>
                  <p className="text-primary-foreground/90 mb-4">
                    A regional power distribution company serving over 500,000 customers faced increasing cybersecurity threats targeting their SCADA systems. They needed to achieve NERC CIP compliance while modernizing their operational technology infrastructure without disrupting critical power delivery operations.
                  </p>
                  <h4 className="text-lg font-semibold text-primary-foreground mb-3">Solution</h4>
                  <p className="text-primary-foreground/90 mb-4">
                    We implemented a comprehensive security program including network segmentation, continuous monitoring, and Zero Trust architecture for their OT environment. Our team deployed advanced threat detection systems and established a 24/7 SOC with specialized expertise in industrial control systems.
                  </p>
                  <h4 className="text-lg font-semibold text-primary-foreground mb-3">Results</h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-primary/20 p-4 rounded-lg border border-accent/20">
                      <div className="text-3xl font-bold text-accent mb-1">100%</div>
                      <p className="text-sm text-primary-foreground/80">NERC CIP compliance achieved in 8 months</p>
                    </div>
                    <div className="bg-primary/20 p-4 rounded-lg border border-accent/20">
                      <div className="text-3xl font-bold text-accent mb-1">Zero</div>
                      <p className="text-sm text-primary-foreground/80">Security incidents since implementation</p>
                    </div>
                    <div className="bg-primary/20 p-4 rounded-lg border border-accent/20">
                      <div className="text-3xl font-bold text-accent mb-1">99.98%</div>
                      <p className="text-sm text-primary-foreground/80">System uptime maintained</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Case Study 2 */}
              <div className="bg-primary/40 backdrop-blur-sm border border-secondary/30 rounded-lg p-8 hover:border-secondary transition-all hover:scale-[1.01]">
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-accent/20 rounded-lg">
                    <Radio className="w-8 h-8 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-bold text-primary-foreground mb-2">
                      Municipal Water Authority
                    </h3>
                    <p className="text-sm text-accent font-semibold">Water Treatment | Emergency Response</p>
                  </div>
                </div>
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-primary-foreground mb-3">Challenge</h4>
                  <p className="text-primary-foreground/90 mb-4">
                    A water treatment facility serving a metropolitan area of 1.2 million residents experienced a sophisticated ransomware attack that threatened to disrupt water distribution systems. They required immediate incident response and long-term security improvements to prevent future attacks.
                  </p>
                  <h4 className="text-lg font-semibold text-primary-foreground mb-3">Solution</h4>
                  <p className="text-primary-foreground/90 mb-4">
                    Our incident response team contained the threat within 6 hours, preventing any disruption to water services. We conducted forensic analysis, implemented enhanced endpoint protection, established network segmentation between IT and OT systems, and deployed continuous monitoring with automated threat detection.
                  </p>
                  <h4 className="text-lg font-semibold text-primary-foreground mb-3">Results</h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-primary/20 p-4 rounded-lg border border-accent/20">
                      <div className="text-3xl font-bold text-accent mb-1">6hrs</div>
                      <p className="text-sm text-primary-foreground/80">Time to threat containment and eradication</p>
                    </div>
                    <div className="bg-primary/20 p-4 rounded-lg border border-accent/20">
                      <div className="text-3xl font-bold text-accent mb-1">$0</div>
                      <p className="text-sm text-primary-foreground/80">Ransom paid, no operational downtime</p>
                    </div>
                    <div className="bg-primary/20 p-4 rounded-lg border border-accent/20">
                      <div className="text-3xl font-bold text-accent mb-1">85%</div>
                      <p className="text-sm text-primary-foreground/80">Reduction in security incidents post-implementation</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Case Study 3 */}
              <div className="bg-primary/40 backdrop-blur-sm border border-secondary/30 rounded-lg p-8 hover:border-secondary transition-all hover:scale-[1.01]">
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-accent/20 rounded-lg">
                    <Network className="w-8 h-8 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-bold text-primary-foreground mb-2">
                      Regional Transportation Authority
                    </h3>
                    <p className="text-sm text-accent font-semibold">Public Transit | TSA Security Directives</p>
                  </div>
                </div>
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-primary-foreground mb-3">Challenge</h4>
                  <p className="text-primary-foreground/90 mb-4">
                    A major metropolitan transit system needed to comply with new TSA cybersecurity directives while modernizing legacy systems controlling train operations, fare collection, and passenger information. The challenge was balancing security requirements with maintaining 24/7 service to millions of daily riders.
                  </p>
                  <h4 className="text-lg font-semibold text-primary-foreground mb-3">Solution</h4>
                  <p className="text-primary-foreground/90 mb-4">
                    We designed and implemented a phased modernization plan with redundant systems to ensure zero service disruption. Our solution included network segmentation, multi-factor authentication, continuous vulnerability scanning, and a cybersecurity training program for all staff. We established a dedicated SOC monitoring transit-specific threats.
                  </p>
                  <h4 className="text-lg font-semibold text-primary-foreground mb-3">Results</h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-primary/20 p-4 rounded-lg border border-accent/20">
                      <div className="text-3xl font-bold text-accent mb-1">Full</div>
                      <p className="text-sm text-primary-foreground/80">TSA compliance achieved ahead of deadline</p>
                    </div>
                    <div className="bg-primary/20 p-4 rounded-lg border border-accent/20">
                      <div className="text-3xl font-bold text-accent mb-1">Zero</div>
                      <p className="text-sm text-primary-foreground/80">Service disruptions during implementation</p>
                    </div>
                    <div className="bg-primary/20 p-4 rounded-lg border border-accent/20">
                      <div className="text-3xl font-bold text-accent mb-1">92%</div>
                      <p className="text-sm text-primary-foreground/80">Staff cybersecurity awareness improvement</p>
                    </div>
                  </div>
                </div>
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
