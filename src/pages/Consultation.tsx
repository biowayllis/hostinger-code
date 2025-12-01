import { useState } from "react";
import Hero from "@/components/Hero";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { CheckCircle } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Consultation = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    name: "",
    organization: "",
    email: "",
    phone: "",
    needs: "",
    message: "",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    toast({
      title: "Consultation Request Received!",
      description: "We'll contact you within 24 hours to schedule your session.",
    });
    setFormData({ name: "", organization: "", email: "", phone: "", needs: "", message: "" });
  };

  return (
    <div>
      <Hero
        title="Schedule Your Secure IT Strategy Session"
        subtitle="Let's discuss how we can protect your organization and optimize your IT infrastructure."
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
        <div className="absolute top-20 right-1/4 w-96 h-96 bg-secondary/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>

        <div className="container mx-auto px-4 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
            {/* What to Expect */}
            <div>
              <h2 className="text-3xl font-display font-bold text-foreground mb-6">
                What to Expect
              </h2>
              <p className="text-muted-foreground mb-8">
                Our free consultation is designed to understand your unique challenges and provide actionable recommendations for your IT and security posture.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="p-2 bg-accent/10 rounded-lg">
                    <CheckCircle className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-card-foreground mb-1">
                      30-60 Minute Discovery Call
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      We'll learn about your current IT environment, pain points, and security concerns.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 bg-accent/10 rounded-lg">
                    <CheckCircle className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-card-foreground mb-1">
                      Initial Assessment
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Receive high-level recommendations for improving your security and IT operations.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 bg-accent/10 rounded-lg">
                    <CheckCircle className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-card-foreground mb-1">
                      Custom Roadmap
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Get a tailored proposal outlining solutions, timelines, and investment.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="p-2 bg-accent/10 rounded-lg">
                    <CheckCircle className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-card-foreground mb-1">
                      No Obligation
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      The consultation is completely free with no commitment required.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Consultation Form */}
            <Card className="border-border">
              <CardContent className="p-8">
                <h3 className="text-2xl font-display font-bold text-card-foreground mb-6">
                  Book Your Consultation
                </h3>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-card-foreground mb-2">
                      Name *
                    </label>
                    <Input
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-card-foreground mb-2">
                      Organization *
                    </label>
                    <Input
                      required
                      value={formData.organization}
                      onChange={(e) => setFormData({ ...formData, organization: e.target.value })}
                      placeholder="Company or organization name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-card-foreground mb-2">
                      Email *
                    </label>
                    <Input
                      required
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="your@email.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-card-foreground mb-2">
                      Phone *
                    </label>
                    <Input
                      required
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="(555) 123-4567"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-card-foreground mb-2">
                      Primary IT/Cyber Need *
                    </label>
                    <Select value={formData.needs} onValueChange={(value) => setFormData({ ...formData, needs: value })}>
                      <SelectTrigger>
                        <SelectValue placeholder="Select your primary need" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="managed-it">Managed IT Services</SelectItem>
                        <SelectItem value="cybersecurity">Cybersecurity & Threat Protection</SelectItem>
                        <SelectItem value="cloud">Cloud Migration & Management</SelectItem>
                        <SelectItem value="compliance">Compliance & Risk Assessment</SelectItem>
                        <SelectItem value="infrastructure">IT Infrastructure Modernization</SelectItem>
                        <SelectItem value="incident">Incident Response</SelectItem>
                        <SelectItem value="federal">Federal Contracting</SelectItem>
                        <SelectItem value="assessment">General IT Assessment</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-card-foreground mb-2">
                      Message
                    </label>
                    <Textarea
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      placeholder="Tell us more about your needs or any specific concerns..."
                      rows={4}
                    />
                  </div>

                  <Button type="submit" className="w-full bg-accent text-accent-foreground hover:bg-accent/90 shadow-glow-accent">
                    Book Consultation
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Consultation;
