import Hero from "@/components/Hero";
import ServiceCard from "@/components/ServiceCard";
import { Server, Shield, Cloud, Activity, FileCheck, Wrench } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: Server,
      title: "Managed IT Services",
      description: "Complete IT support and management to keep your business running smoothly.",
      features: [
        "24/7 helpdesk support",
        "Workstation setup and management",
        "Remote system monitoring",
        "Proactive maintenance and updates",
        "Hardware and software procurement",
      ],
    },
    {
      icon: Shield,
      title: "Cybersecurity Services",
      description: "Comprehensive security solutions to protect against evolving threats.",
      features: [
        "Next-gen antivirus and EDR/XDR",
        "Threat detection and response",
        "Network security and firewalls",
        "Zero Trust implementation",
        "Vulnerability assessments",
        "Email security and MFA",
      ],
      link: "/cybersecurity",
    },
    {
      icon: Cloud,
      title: "Cloud & Modern Workplace",
      description: "Cloud migration and management for modern, flexible organizations.",
      features: [
        "Azure AD / Microsoft 365 setup",
        "Cloud migration services",
        "Secure file sharing and collaboration",
        "Backup and disaster recovery",
        "Identity and access management",
      ],
      link: "/cloud-engineering",
    },
    {
      icon: Activity,
      title: "IT Infrastructure Engineering",
      description: "Design, build, and optimize your IT infrastructure for peak performance.",
      features: [
        "Network architecture and design",
        "Server builds and deployment",
        "Virtualization (VMware, Hyper-V)",
        "Storage systems (NAS/SAN)",
        "Infrastructure modernization",
      ],
    },
    {
      icon: FileCheck,
      title: "Compliance & Governance",
      description: "Ensure your organization meets regulatory requirements and industry standards.",
      features: [
        "NIST Cybersecurity Framework",
        "CMMC readiness assessments",
        "HIPAA compliance support",
        "SOC 2 alignment",
        "Policy documentation",
        "Risk assessments",
      ],
      link: "/compliance",
    },
    {
      icon: Wrench,
      title: "Technical Support",
      description: "Expert troubleshooting and support when you need it most.",
      features: [
        "Tier 1-3 technical support",
        "System troubleshooting",
        "Performance optimization",
        "User training and documentation",
        "Emergency support services",
      ],
    },
  ];

  return (
    <div>
      <Hero
        title="Comprehensive IT Services"
        subtitle="From managed IT to advanced cybersecurity, we deliver the full spectrum of technology solutions your organization needs to thrive."
        showBackground={true}
        backgroundTheme="services"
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
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <div key={index} className="animate-fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
                <ServiceCard {...service} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
