import Hero from "@/components/Hero";
import IndustryCard from "@/components/IndustryCard";
import { Building2, Briefcase, Hospital, GraduationCap, Landmark, Heart, Scale, Database } from "lucide-react";

const Industries = () => {
  const industries = [
    {
      icon: Building2,
      title: "Small & Medium Businesses",
      description: "Right-sized IT solutions that grow with your business, without enterprise complexity.",
      challenges: [
        "Affordable managed IT services",
        "Cybersecurity protection",
        "Cloud migration and management",
        "IT strategy and planning",
      ],
    },
    {
      icon: Briefcase,
      title: "Enterprise Technology",
      description: "Scalable infrastructure and security for large organizations with complex requirements.",
      challenges: [
        "Enterprise architecture design",
        "Multi-site network management",
        "Advanced threat protection",
        "Compliance and governance",
      ],
    },
    {
      icon: Hospital,
      title: "Healthcare",
      description: "HIPAA-compliant IT solutions that protect patient data and ensure availability.",
      challenges: [
        "HIPAA compliance and BAA management",
        "EHR/EMR system support",
        "Medical device security",
        "Telehealth infrastructure",
      ],
    },
    {
      icon: GraduationCap,
      title: "Biotech & Pharmaceuticals",
      description: "Secure research environments with data integrity and regulatory compliance.",
      challenges: [
        "Research data protection",
        "Regulatory compliance (FDA, GxP)",
        "Collaboration platform security",
        "IP protection and data loss prevention",
      ],
    },
    {
      icon: Scale,
      title: "Legal & Finance",
      description: "Confidentiality and compliance for firms handling sensitive client information.",
      challenges: [
        "Attorney-client privilege protection",
        "Document management security",
        "SOC 2 and industry compliance",
        "Secure client communications",
      ],
    },
    {
      icon: Landmark,
      title: "Government Agencies",
      description: "Secure, compliant IT solutions for federal, state, and local government organizations.",
      challenges: [
        "NIST 800-53 and CMMC compliance",
        "FedRAMP-aligned cloud solutions",
        "Secure communications",
        "Public sector procurement support",
      ],
    },
    {
      icon: Heart,
      title: "Nonprofits",
      description: "Mission-focused IT support that maximizes impact while minimizing costs.",
      challenges: [
        "Budget-conscious IT solutions",
        "Donor data protection",
        "Cloud collaboration tools",
        "Volunteer access management",
      ],
    },
    {
      icon: Database,
      title: "Critical Information Sector",
      description: "Comprehensive data protection and information security for organizations managing sensitive and mission-critical information assets.",
      challenges: [
        "Data classification and governance",
        "Encryption and access controls",
        "Information security management",
        "Data loss prevention (DLP)",
        "Compliance and audit readiness",
        "Secure data lifecycle management",
      ],
      link: "/critical-information",
    },
  ];

  return (
    <div>
      <Hero
        title="Industries We Serve"
        subtitle="Specialized IT and cybersecurity solutions tailored to the unique challenges of your industry."
        variant="compact"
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
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="max-w-4xl mx-auto mb-16 text-center">
            <p className="text-lg text-primary-foreground/90">
              Every industry has unique technology challenges, compliance requirements, and security concerns. Wayllis Systems brings deep expertise across multiple sectors, delivering solutions that address your specific needs.
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {industries.map((industry, index) => (
              <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <IndustryCard {...industry} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Industries;
