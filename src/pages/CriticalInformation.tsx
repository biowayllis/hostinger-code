import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import BreachCostCalculator from "@/components/BreachCostCalculator";
import { Database, Shield, Lock, FileCheck, Cloud, Eye } from "lucide-react";

const CriticalInformation = () => {
  const services = [
    {
      icon: Database,
      title: "Data Classification & Governance",
      description: "Establish frameworks to identify, categorize, and protect sensitive information assets.",
      features: [
        "Data discovery and mapping",
        "Classification policies and procedures",
        "Data ownership and stewardship",
        "Retention and disposal management",
        "Information lifecycle governance",
        "Regulatory compliance alignment",
      ],
    },
    {
      icon: Shield,
      title: "Information Security Management",
      description: "Comprehensive security controls to protect confidentiality, integrity, and availability of critical data.",
      features: [
        "ISO 27001 ISMS implementation",
        "Security policy development",
        "Risk assessment and treatment",
        "Security awareness training",
        "Incident response planning",
        "Continuous security monitoring",
      ],
    },
    {
      icon: Lock,
      title: "Data Loss Prevention (DLP)",
      description: "Advanced technologies and processes to prevent unauthorized data exfiltration.",
      features: [
        "Endpoint DLP deployment",
        "Network traffic monitoring",
        "Email and cloud DLP",
        "USB and removable media controls",
        "Data masking and tokenization",
        "Insider threat detection",
      ],
    },
    {
      icon: FileCheck,
      title: "Compliance & Audit Support",
      description: "Navigate complex regulatory requirements for data protection and privacy.",
      features: [
        "GDPR and CCPA compliance",
        "SOC 2 Type II readiness",
        "HIPAA privacy and security",
        "PCI DSS data protection",
        "Evidence collection and documentation",
        "Third-party audit coordination",
      ],
    },
    {
      icon: Cloud,
      title: "Secure Data Storage & Backup",
      description: "Resilient infrastructure for storing and protecting critical information assets.",
      features: [
        "Encrypted data repositories",
        "Immutable backup solutions",
        "Geographic redundancy",
        "Air-gapped backup systems",
        "Disaster recovery planning",
        "Business continuity strategies",
      ],
    },
    {
      icon: Eye,
      title: "Access Control & Identity Management",
      description: "Ensure only authorized personnel access sensitive information based on need-to-know principles.",
      features: [
        "Role-based access control (RBAC)",
        "Privileged access management (PAM)",
        "Multi-factor authentication (MFA)",
        "Single sign-on (SSO) implementation",
        "Access certification and review",
        "Just-in-time access provisioning",
      ],
    },
  ];

  return (
    <div>
      <Hero
        title="Critical Information Protection"
        subtitle="Specialized security solutions for organizations managing sensitive data, intellectual property, and mission-critical information assets."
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
              Organizations handling critical information face evolving threats from data breaches, insider threats, and regulatory non-compliance. Wayllis Systems delivers comprehensive information security solutions tailored to protect your most valuable data assets throughout their lifecycle.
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

      {/* Critical Information Sectors */}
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
              Industries We Serve
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="text-center p-6 bg-primary/40 backdrop-blur-sm border border-secondary/30 rounded-lg">
                <h3 className="text-xl font-display font-semibold text-primary-foreground mb-2">Financial Services</h3>
                <p className="text-sm text-primary-foreground/80">Banks, investment firms, payment processors, and fintech companies</p>
              </div>
              <div className="text-center p-6 bg-primary/40 backdrop-blur-sm border border-secondary/30 rounded-lg">
                <h3 className="text-xl font-display font-semibold text-primary-foreground mb-2">Healthcare & Life Sciences</h3>
                <p className="text-sm text-primary-foreground/80">Electronic health records, research data, and patient privacy</p>
              </div>
              <div className="text-center p-6 bg-primary/40 backdrop-blur-sm border border-secondary/30 rounded-lg">
                <h3 className="text-xl font-display font-semibold text-primary-foreground mb-2">Legal & Professional Services</h3>
                <p className="text-sm text-primary-foreground/80">Attorney-client privilege, case files, and confidential documents</p>
              </div>
              <div className="text-center p-6 bg-primary/40 backdrop-blur-sm border border-secondary/30 rounded-lg">
                <h3 className="text-xl font-display font-semibold text-primary-foreground mb-2">Technology & SaaS</h3>
                <p className="text-sm text-primary-foreground/80">Source code, intellectual property, and customer data protection</p>
              </div>
              <div className="text-center p-6 bg-primary/40 backdrop-blur-sm border border-secondary/30 rounded-lg">
                <h3 className="text-xl font-display font-semibold text-primary-foreground mb-2">Government Agencies</h3>
                <p className="text-sm text-primary-foreground/80">Classified information, CUI, and sensitive government records</p>
              </div>
              <div className="text-center p-6 bg-primary/40 backdrop-blur-sm border border-secondary/30 rounded-lg">
                <h3 className="text-xl font-display font-semibold text-primary-foreground mb-2">Research & Education</h3>
                <p className="text-sm text-primary-foreground/80">Research data, student records, and academic intellectual property</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Breach Cost Calculator */}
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
          <div className="max-w-6xl mx-auto">
            <BreachCostCalculator />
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
              Real-world examples of how we have helped organizations protect their critical information assets and achieve compliance.
            </p>

            <div className="space-y-8">
              {/* Case Study 1 */}
              <div className="bg-primary/40 backdrop-blur-sm border border-secondary/30 rounded-lg p-8 hover:border-secondary transition-all hover:scale-[1.01]">
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-accent/20 rounded-lg">
                    <Database className="w-8 h-8 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-bold text-primary-foreground mb-2">
                      National Law Firm
                    </h3>
                    <p className="text-sm text-accent font-semibold">Legal Services | Data Loss Prevention</p>
                  </div>
                </div>
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-primary-foreground mb-3">Challenge</h4>
                  <p className="text-primary-foreground/90 mb-4">
                    A 200-attorney law firm handling high-profile cases needed to protect attorney-client privileged communications and prevent inadvertent disclosure of confidential case files. They faced regulatory requirements under ABA Model Rules and state bar ethics requirements.
                  </p>
                  <h4 className="text-lg font-semibold text-primary-foreground mb-3">Solution</h4>
                  <p className="text-primary-foreground/90 mb-4">
                    We implemented a comprehensive DLP solution with document classification, email filtering, and endpoint controls. Our solution included encrypted file sharing, privileged access management for case files, and attorney training on information security best practices.
                  </p>
                  <h4 className="text-lg font-semibold text-primary-foreground mb-3">Results</h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-primary/20 p-4 rounded-lg border border-accent/20">
                      <div className="text-3xl font-bold text-accent mb-1">100%</div>
                      <p className="text-sm text-primary-foreground/80">Prevention of inadvertent disclosures</p>
                    </div>
                    <div className="bg-primary/20 p-4 rounded-lg border border-accent/20">
                      <div className="text-3xl font-bold text-accent mb-1">92%</div>
                      <p className="text-sm text-primary-foreground/80">Reduction in information security incidents</p>
                    </div>
                    <div className="bg-primary/20 p-4 rounded-lg border border-accent/20">
                      <div className="text-3xl font-bold text-accent mb-1">Full</div>
                      <p className="text-sm text-primary-foreground/80">Compliance with bar ethics requirements</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Case Study 2 */}
              <div className="bg-primary/40 backdrop-blur-sm border border-secondary/30 rounded-lg p-8 hover:border-secondary transition-all hover:scale-[1.01]">
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-accent/20 rounded-lg">
                    <Shield className="w-8 h-8 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-bold text-primary-foreground mb-2">
                      Biotech Research Company
                    </h3>
                    <p className="text-sm text-accent font-semibold">Life Sciences | Intellectual Property Protection</p>
                  </div>
                </div>
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-primary-foreground mb-3">Challenge</h4>
                  <p className="text-primary-foreground/90 mb-4">
                    A biotechnology company with groundbreaking research data faced threats from corporate espionage and needed to protect valuable intellectual property worth millions in R&D investment. They required robust information security while enabling collaboration among research teams.
                  </p>
                  <h4 className="text-lg font-semibold text-primary-foreground mb-3">Solution</h4>
                  <p className="text-primary-foreground/90 mb-4">
                    We designed a comprehensive information security program including data classification, encrypted research repositories, role-based access controls, and continuous monitoring. We implemented secure collaboration platforms and established insider threat detection capabilities.
                  </p>
                  <h4 className="text-lg font-semibold text-primary-foreground mb-3">Results</h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-primary/20 p-4 rounded-lg border border-accent/20">
                      <div className="text-3xl font-bold text-accent mb-1">Zero</div>
                      <p className="text-sm text-primary-foreground/80">IP theft incidents post-implementation</p>
                    </div>
                    <div className="bg-primary/20 p-4 rounded-lg border border-accent/20">
                      <div className="text-3xl font-bold text-accent mb-1">256-bit</div>
                      <p className="text-sm text-primary-foreground/80">Encryption for all research data at rest</p>
                    </div>
                    <div className="bg-primary/20 p-4 rounded-lg border border-accent/20">
                      <div className="text-3xl font-bold text-accent mb-1">100%</div>
                      <p className="text-sm text-primary-foreground/80">Audit trail coverage for data access</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Case Study 3 */}
              <div className="bg-primary/40 backdrop-blur-sm border border-secondary/30 rounded-lg p-8 hover:border-secondary transition-all hover:scale-[1.01]">
                <div className="flex items-start gap-4 mb-4">
                  <div className="p-3 bg-accent/20 rounded-lg">
                    <FileCheck className="w-8 h-8 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-2xl font-display font-bold text-primary-foreground mb-2">
                      Financial Services Firm
                    </h3>
                    <p className="text-sm text-accent font-semibold">Finance | SOC 2 Type II Compliance</p>
                  </div>
                </div>
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-primary-foreground mb-3">Challenge</h4>
                  <p className="text-primary-foreground/90 mb-4">
                    A rapidly growing fintech company processing billions in transactions needed SOC 2 Type II certification to win enterprise customers. They had to demonstrate robust information security controls while maintaining rapid development cycles and system availability.
                  </p>
                  <h4 className="text-lg font-semibold text-primary-foreground mb-3">Solution</h4>
                  <p className="text-primary-foreground/90 mb-4">
                    We established a comprehensive information security management system aligned with SOC 2 trust service criteria. Our team implemented access controls, change management, incident response, monitoring, and risk assessment processes. We provided ongoing support through the audit process.
                  </p>
                  <h4 className="text-lg font-semibold text-primary-foreground mb-3">Results</h4>
                  <div className="grid md:grid-cols-3 gap-4">
                    <div className="bg-primary/20 p-4 rounded-lg border border-accent/20">
                      <div className="text-3xl font-bold text-accent mb-1">Clean</div>
                      <p className="text-sm text-primary-foreground/80">SOC 2 Type II report with zero findings</p>
                    </div>
                    <div className="bg-primary/20 p-4 rounded-lg border border-accent/20">
                      <div className="text-3xl font-bold text-accent mb-1">8 Months</div>
                      <p className="text-sm text-primary-foreground/80">Time to achieve certification</p>
                    </div>
                    <div className="bg-primary/20 p-4 rounded-lg border border-accent/20">
                      <div className="text-3xl font-bold text-accent mb-1">3x</div>
                      <p className="text-sm text-primary-foreground/80">Increase in enterprise customer wins</p>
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
              Why Critical Information Protection Matters
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-8">
              Data breaches cost organizations an average of $4.45 million per incident. Beyond financial losses, breaches damage reputation, customer trust, and competitive advantage. Our specialized expertise ensures your critical information remains secure, compliant, and protected throughout its lifecycle.
            </p>
            <div className="grid md:grid-cols-3 gap-6 mt-12">
              <div className="text-center">
                <div className="text-4xl font-bold text-accent mb-2">$4.45M</div>
                <p className="font-semibold text-primary-foreground">Average Breach Cost</p>
                <p className="text-sm text-primary-foreground/80 mt-1">Industry average in 2023</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-accent mb-2">277 Days</div>
                <p className="font-semibold text-primary-foreground">Average Detection Time</p>
                <p className="text-sm text-primary-foreground/80 mt-1">Time to identify and contain breaches</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-accent mb-2">83%</div>
                <p className="font-semibold text-primary-foreground">Organizations Breached</p>
                <p className="text-sm text-primary-foreground/80 mt-1">Have experienced multiple breaches</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CriticalInformation;
