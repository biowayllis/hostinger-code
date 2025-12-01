import Hero from "@/components/Hero";
import { Card, CardContent } from "@/components/ui/card";
import { Shield, FileText, Award, CheckCircle } from "lucide-react";

const Federal = () => {
  return (
    <div>
      <Hero
        title="Federal Contracting"
        subtitle="SAM-registered IT and cybersecurity services provider supporting federal agencies and prime contractors."
        showBackground={true}
        backgroundTheme="federal"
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
          <div className="max-w-4xl mx-auto">
            {/* Registration Status */}
            <Card className="mb-12 border-accent/30 bg-primary/40 backdrop-blur-sm">
              <CardContent className="p-8">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-xl font-display font-semibold mb-4 flex items-center gap-2">
                      <CheckCircle className="w-6 h-6 text-accent" />
                      Registration Details
                    </h3>
                    <ul className="space-y-2 text-primary-foreground/80">
                      <li><strong>Status:</strong> SAM Registered</li>
                      <li><strong>CAGE Code:</strong> [Placeholder]</li>
                      <li><strong>DUNS:</strong> [Placeholder]</li>
                      <li><strong>Business Type:</strong> SBA Small Business</li>
                      <li><strong>Location:</strong> HUBZone-ready</li>
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-xl font-display font-semibold mb-4">NAICS Codes</h3>
                    <ul className="space-y-2 text-primary-foreground/80">
                      <li>541512 - Computer Systems Design Services</li>
                      <li>541513 - Computer Facilities Management</li>
                      <li>541519 - Other Computer Related Services</li>
                      <li>541690 - Other Scientific & Technical Consulting</li>
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Capabilities */}
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-8 text-center">
              Core Capabilities
            </h2>

            <div className="grid md:grid-cols-2 gap-6 mb-12">
              <Card className="border-secondary/30 bg-primary/40 backdrop-blur-sm hover:border-secondary transition-all hover:scale-[1.02]">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-accent/20 rounded-lg">
                      <Shield className="w-8 h-8 text-accent" />
                    </div>
                    <div>
                      <h3 className="text-xl font-display font-semibold text-primary-foreground mb-2">IT Services</h3>
                      <ul className="space-y-1 text-sm text-primary-foreground/80">
                        <li>• Managed IT support and infrastructure</li>
                        <li>• Network design and implementation</li>
                        <li>• System integration and deployment</li>
                        <li>• Technical support (Tier 1-3)</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-secondary/30 bg-primary/40 backdrop-blur-sm hover:border-secondary transition-all hover:scale-[1.02]">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-accent/10 rounded-lg">
                      <FileText className="w-8 h-8 text-accent" />
                    </div>
                    <div>
                      <h3 className="text-xl font-display font-semibold text-primary-foreground mb-2">Cybersecurity</h3>
                      <ul className="space-y-1 text-sm text-primary-foreground/80">
                        <li>• Threat detection and response</li>
                        <li>• Security assessments and audits</li>
                        <li>• CMMC compliance support (L1-L2)</li>
                        <li>• Incident response services</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-secondary/30 bg-primary/40 backdrop-blur-sm hover:border-secondary transition-all hover:scale-[1.02]">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-accent/20 rounded-lg">
                      <Award className="w-8 h-8 text-accent" />
                    </div>
                    <div>
                      <h3 className="text-xl font-display font-semibold text-primary-foreground mb-2">Cloud Solutions</h3>
                      <ul className="space-y-1 text-sm text-primary-foreground/80">
                        <li>• FedRAMP-aligned cloud services</li>
                        <li>• Azure Government and AWS GovCloud</li>
                        <li>• Secure cloud migrations</li>
                        <li>• Cloud security and compliance</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="border-secondary/30 bg-primary/40 backdrop-blur-sm hover:border-secondary transition-all hover:scale-[1.02]">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-accent/10 rounded-lg">
                      <CheckCircle className="w-8 h-8 text-accent" />
                    </div>
                    <div>
                      <h3 className="text-xl font-display font-semibold text-primary-foreground mb-2">Compliance Consulting</h3>
                      <ul className="space-y-1 text-sm text-primary-foreground/80">
                        <li>• NIST 800-53 implementation</li>
                        <li>• Risk assessments and POA&Ms</li>
                        <li>• Policy and procedure development</li>
                        <li>• Continuous monitoring support</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Differentiators */}
            <div className="bg-primary/20 backdrop-blur-sm rounded-lg p-8 border border-secondary/20">
              <h3 className="text-2xl font-display font-bold text-primary-foreground mb-6 text-center">
                Why Partner With Wayllis Systems?
              </h3>
              <div className="grid md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent mb-2">15+</div>
                  <p className="font-semibold text-primary-foreground">Years Combined Experience</p>
                  <p className="text-sm text-primary-foreground/70 mt-1">In federal IT and cybersecurity</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent mb-2">100%</div>
                  <p className="font-semibold text-primary-foreground">Small Business</p>
                  <p className="text-sm text-primary-foreground/70 mt-1">Supporting federal set-asides</p>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-accent mb-2">24/7</div>
                  <p className="font-semibold text-primary-foreground">Support Available</p>
                  <p className="text-sm text-primary-foreground/70 mt-1">For critical security operations</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Past Performance Placeholder */}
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
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-display font-bold text-primary-foreground mb-6">
              Ready to Work Together?
            </h2>
            <p className="text-lg text-primary-foreground/90 mb-8">
              Contact us to discuss your federal IT or cybersecurity requirements. We're ready to support your mission.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Federal;
