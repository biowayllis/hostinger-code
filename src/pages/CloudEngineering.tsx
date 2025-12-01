import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import { Cloud, Database, Shield, RefreshCw } from "lucide-react";

const CloudEngineering = () => {
  const services = [
    {
      icon: Cloud,
      title: "Cloud Infrastructure",
      description: "Design, deploy, and manage cloud environments on Azure, AWS, or hybrid architectures.",
      features: [
        "Azure and AWS cloud deployments",
        "Hybrid cloud architecture design",
        "Cloud cost optimization",
        "Infrastructure as Code (IaC)",
        "Cloud security configuration",
      ],
    },
    {
      icon: Shield,
      title: "Modern Workplace",
      description: "Enable secure, productive work from anywhere with Microsoft 365 and modern tools.",
      features: [
        "Microsoft Intune MDM",
        "Microsoft 365 security configuration",
        "Cloud governance and policies",
        "Conditional access implementation",
        "Device management and compliance",
      ],
    },
    {
      icon: Database,
      title: "Data & Storage Solutions",
      description: "Secure, scalable storage and data management in the cloud.",
      features: [
        "Cloud storage architecture",
        "Database migration and management",
        "Data encryption and protection",
        "Archive and retention policies",
      ],
    },
    {
      icon: RefreshCw,
      title: "Backup & Recovery",
      description: "Ensure business continuity with robust backup and disaster recovery solutions.",
      features: [
        "Cloud backup solutions",
        "Disaster recovery planning",
        "Business continuity strategy",
        "Recovery time objective (RTO) optimization",
        "Regular backup testing",
      ],
    },
  ];

  return (
    <div>
      <Hero
        title="Cloud Engineering & Migrations"
        subtitle="Modernize your IT infrastructure with secure, scalable cloud solutions that enable flexibility and growth."
        showBackground={true}
        backgroundTheme="cloud"
      />

      <section className="py-20 bg-background">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto mb-16 text-center">
            <p className="text-lg text-muted-foreground">
              The cloud offers unprecedented flexibility, scalability, and cost efficiency. Wayllis Systems helps you navigate cloud adoption with expert migration services, architecture design, and ongoing management.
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

      {/* Cloud Migration Process */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-8 text-center">
              Our Cloud Migration Process
            </h2>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center">
                <div className="text-4xl font-bold text-secondary mb-2">1</div>
                <h3 className="text-lg font-display font-semibold mb-2">Assess</h3>
                <p className="text-sm text-muted-foreground">Evaluate current infrastructure and cloud readiness.</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-secondary mb-2">2</div>
                <h3 className="text-lg font-display font-semibold mb-2">Plan</h3>
                <p className="text-sm text-muted-foreground">Design cloud architecture and migration strategy.</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-secondary mb-2">3</div>
                <h3 className="text-lg font-display font-semibold mb-2">Migrate</h3>
                <p className="text-sm text-muted-foreground">Execute migration with minimal disruption.</p>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-secondary mb-2">4</div>
                <h3 className="text-lg font-display font-semibold mb-2">Optimize</h3>
                <p className="text-sm text-muted-foreground">Ongoing management and cost optimization.</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CloudEngineering;
