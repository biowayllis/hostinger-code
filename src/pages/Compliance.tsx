import Hero from "@/components/Hero";
import { Card, CardContent } from "@/components/ui/card";
import { FileCheck, Shield, ClipboardCheck, FileText } from "lucide-react";

const Compliance = () => {
  const frameworks = [
    {
      title: "NIST Cybersecurity Framework",
      description: "Comprehensive risk management and security controls based on NIST 800-53 and CSF.",
      icon: Shield,
    },
    {
      title: "ISO 27001",
      description: "Information security management system (ISMS) implementation and certification support.",
      icon: FileCheck,
    },
    {
      title: "HIPAA",
      description: "Healthcare compliance including risk assessments, policy development, and BAA management.",
      icon: ClipboardCheck,
    },
    {
      title: "CMMC",
      description: "Level 1-2 readiness assessments and implementation for defense contractors.",
      icon: FileText,
    },
  ];

  return (
    <div>
      <Hero
        title="Compliance & Risk Management"
        subtitle="Navigate complex regulatory requirements with confidence through expert compliance assessments, policy development, and ongoing governance."
        showBackground={true}
        backgroundTheme="compliance"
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
              Regulatory compliance is more than checking boxes—it's about building a culture of security and risk management. Wayllis Systems helps you achieve and maintain compliance across multiple frameworks and standards.
            </p>
          </div>

          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-8 text-center">
            Supported Frameworks
          </h2>
          
          <div className="grid md:grid-cols-2 gap-6 mb-16">
            {frameworks.map((framework, index) => (
              <Card key={index} className="border-border hover:border-accent transition-all">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-accent/10 rounded-lg">
                      <framework.icon className="w-8 h-8 text-accent" />
                    </div>
                    <div>
                      <h3 className="text-xl font-display font-semibold mb-2">{framework.title}</h3>
                      <p className="text-muted-foreground">{framework.description}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Additional Standards */}
          <div className="bg-muted/30 rounded-lg p-8">
            <h3 className="text-2xl font-display font-bold text-foreground mb-4 text-center">
              Additional Standards & Controls
            </h3>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="text-center">
                <p className="font-semibold text-card-foreground">CIS Controls</p>
                <p className="text-sm text-muted-foreground">Critical security controls implementation</p>
              </div>
              <div className="text-center">
                <p className="font-semibold text-card-foreground">SOC 2</p>
                <p className="text-sm text-muted-foreground">Trust service criteria alignment</p>
              </div>
              <div className="text-center">
                <p className="font-semibold text-card-foreground">PCI DSS</p>
                <p className="text-sm text-muted-foreground">Payment card industry standards</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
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
              Our Compliance Services
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="text-xl font-display font-semibold mb-3">Risk Assessments</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-accent">▸</span>
                      <span>Comprehensive risk identification and analysis</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent">▸</span>
                      <span>Threat modeling and vulnerability assessment</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent">▸</span>
                      <span>Risk mitigation planning</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="text-xl font-display font-semibold mb-3">Policy Development</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-accent">▸</span>
                      <span>Security policy documentation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent">▸</span>
                      <span>Procedure and standard development</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent">▸</span>
                      <span>Data classification frameworks</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="text-xl font-display font-semibold mb-3">Governance Frameworks</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-accent">▸</span>
                      <span>Information security governance</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent">▸</span>
                      <span>Compliance program development</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent">▸</span>
                      <span>Security awareness training</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>

              <Card className="border-border">
                <CardContent className="p-6">
                  <h3 className="text-xl font-display font-semibold mb-3">Audit Support</h3>
                  <ul className="space-y-2 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <span className="text-accent">▸</span>
                      <span>Pre-audit readiness assessments</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent">▸</span>
                      <span>Evidence collection and documentation</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-accent">▸</span>
                      <span>Remediation planning and tracking</span>
                    </li>
                  </ul>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Compliance;
