import Hero from "@/components/Hero";
import { Shield, Target, Eye, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const About = () => {
  const values = [
    {
      icon: Shield,
      title: "Integrity",
      description: "We operate with transparency and honesty, building trust through every interaction.",
    },
    {
      icon: Target,
      title: "Innovation",
      description: "We embrace cutting-edge technologies and methodologies to deliver forward-thinking solutions.",
    },
    {
      icon: Award,
      title: "Reliability",
      description: "Our clients depend on us for consistent, high-quality service delivery and support.",
    },
    {
      icon: Eye,
      title: "Security",
      description: "We prioritize security in every solution, protecting our clients' most valuable assets.",
    },
  ];

  return (
    <div>
      <Hero
        title="About Wayllis Systems"
        subtitle="Your trusted partner in comprehensive IT services and cybersecurity solutions"
        variant="compact"
      />

      {/* Company Story */}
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
          <div className="max-w-4xl mx-auto">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-6 text-center">
              Our Story
            </h2>
            <div className="space-y-6 text-primary-foreground/90">
              <p className="text-lg">
                Wayllis Systems LLC is a Texas-based IT services and cybersecurity firm dedicated to delivering enterprise-grade solutions for organizations of all sizes. From small businesses to government agencies, we provide the expertise and support needed to navigate today's complex technology landscape.
              </p>
              <p className="text-lg">
                Founded on the principle that every organization deserves access to world-class IT and security solutions, we combine deep technical expertise with a commitment to personalized service. Our team brings decades of combined experience in IT infrastructure, cybersecurity, cloud engineering, and compliance.
              </p>
              <p className="text-lg">
                We understand that technology is not just about systems and software—it's about enabling your mission, protecting your data, and empowering your people to work securely and efficiently.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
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
          <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card className="border-secondary/30 bg-primary/40 backdrop-blur-sm">
              <CardContent className="p-8">
                <h3 className="text-2xl font-display font-bold text-primary-foreground mb-4">Our Mission</h3>
                <p className="text-primary-foreground/90 text-lg">
                  To deliver secure, scalable, and intelligent IT solutions that protect organizations and enable them to achieve their strategic objectives with confidence.
                </p>
              </CardContent>
            </Card>
            <Card className="border-accent/30 bg-primary/40 backdrop-blur-sm">
              <CardContent className="p-8">
                <h3 className="text-2xl font-display font-bold text-primary-foreground mb-4">Our Vision</h3>
                <p className="text-primary-foreground/90 text-lg">
                  To be the trusted partner that organizations turn to for protecting and powering their digital future in an increasingly complex threat landscape.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Core Values */}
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
          <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-12 text-center">
            Our Core Values
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto">
            {values.map((value, index) => (
              <Card key={index} className="border-secondary/30 bg-primary/40 backdrop-blur-sm hover:border-secondary transition-all group hover:scale-[1.02]">
                <CardContent className="p-6 text-center">
                  <div className="inline-block p-4 bg-accent/20 rounded-lg mb-4 group-hover:bg-accent/30 transition-colors">
                    <value.icon className="w-10 h-10 text-accent" />
                  </div>
                  <h3 className="text-xl font-display font-semibold text-primary-foreground mb-3">
                    {value.title}
                  </h3>
                  <p className="text-primary-foreground/80">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
