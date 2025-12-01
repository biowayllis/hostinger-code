import { FileText, AlertCircle, Scale, CheckCircle, XCircle, Shield } from "lucide-react";

const Terms = () => {
  return (
    <div className="min-h-screen bg-gradient-cyber">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/20 mb-4">
              <Scale className="w-8 h-8 text-accent" />
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mb-4">
              Terms of Service
            </h1>
            <p className="text-primary-foreground/70">Last updated: {new Date().toLocaleDateString()}</p>
          </div>

          <div className="space-y-8">
            {/* Agreement to Terms */}
            <section className="bg-primary/40 backdrop-blur-sm border border-secondary/30 rounded-lg p-6 hover:scale-[1.02] transition-transform">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h2 className="text-2xl font-display font-semibold text-primary-foreground mb-3">
                    Agreement to Terms
                  </h2>
                  <p className="text-primary-foreground/80 leading-relaxed">
                    These Terms of Service ("Terms") constitute a legally binding agreement between you and Wayllis Systems LLC ("Company," "we," "us," or "our") concerning your access to and use of our website and services. By accessing or using our services, you agree to be bound by these Terms.
                  </p>
                </div>
              </div>
            </section>

            {/* Services */}
            <section className="bg-primary/40 backdrop-blur-sm border border-secondary/30 rounded-lg p-6 hover:scale-[1.02] transition-transform">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h2 className="text-2xl font-display font-semibold text-primary-foreground mb-3">
                    Our Services
                  </h2>
                  <p className="text-primary-foreground/80 leading-relaxed mb-3">
                    Wayllis Systems provides comprehensive IT services including:
                  </p>
                  <ul className="list-disc list-inside ml-4 space-y-2 text-primary-foreground/80">
                    <li>Cybersecurity solutions and managed security services</li>
                    <li>Cloud engineering and infrastructure management</li>
                    <li>Compliance and risk management services</li>
                    <li>Managed IT services and support</li>
                    <li>Federal contracting and specialized government solutions</li>
                  </ul>
                  <p className="text-primary-foreground/80 leading-relaxed mt-3">
                    Specific terms for each service will be detailed in separate service agreements.
                  </p>
                </div>
              </div>
            </section>

            {/* User Obligations */}
            <section className="bg-primary/40 backdrop-blur-sm border border-secondary/30 rounded-lg p-6 hover:scale-[1.02] transition-transform">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h2 className="text-2xl font-display font-semibold text-primary-foreground mb-3">
                    User Obligations
                  </h2>
                  <p className="text-primary-foreground/80 leading-relaxed mb-3">
                    You agree to:
                  </p>
                  <ul className="list-disc list-inside ml-4 space-y-2 text-primary-foreground/80">
                    <li>Provide accurate and complete information when using our services</li>
                    <li>Maintain the confidentiality of any account credentials</li>
                    <li>Use our services only for lawful purposes</li>
                    <li>Comply with all applicable laws and regulations</li>
                    <li>Not interfere with or disrupt our services or servers</li>
                    <li>Not attempt to gain unauthorized access to our systems</li>
                    <li>Cooperate with security protocols and recommendations</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Intellectual Property */}
            <section className="bg-primary/40 backdrop-blur-sm border border-secondary/30 rounded-lg p-6 hover:scale-[1.02] transition-transform">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h2 className="text-2xl font-display font-semibold text-primary-foreground mb-3">
                    Intellectual Property Rights
                  </h2>
                  <p className="text-primary-foreground/80 leading-relaxed">
                    All content, features, and functionality of our services, including but not limited to text, graphics, logos, software, and documentation, are owned by Wayllis Systems LLC and protected by copyright, trademark, and other intellectual property laws. You may not copy, modify, distribute, or create derivative works without our express written permission.
                  </p>
                </div>
              </div>
            </section>

            {/* Limitation of Liability */}
            <section className="bg-primary/40 backdrop-blur-sm border border-secondary/30 rounded-lg p-6 hover:scale-[1.02] transition-transform">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <XCircle className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h2 className="text-2xl font-display font-semibold text-primary-foreground mb-3">
                    Limitation of Liability
                  </h2>
                  <p className="text-primary-foreground/80 leading-relaxed mb-3">
                    To the fullest extent permitted by law, Wayllis Systems LLC shall not be liable for:
                  </p>
                  <ul className="list-disc list-inside ml-4 space-y-2 text-primary-foreground/80">
                    <li>Indirect, incidental, special, or consequential damages</li>
                    <li>Loss of profits, data, or business opportunities</li>
                    <li>Service interruptions or technical failures</li>
                    <li>Damages resulting from unauthorized access to our systems</li>
                    <li>Any damages exceeding the amount paid for services in the preceding 12 months</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Service Warranties */}
            <section className="bg-primary/40 backdrop-blur-sm border border-secondary/30 rounded-lg p-6 hover:scale-[1.02] transition-transform">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <CheckCircle className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h2 className="text-2xl font-display font-semibold text-primary-foreground mb-3">
                    Service Level and Warranties
                  </h2>
                  <p className="text-primary-foreground/80 leading-relaxed">
                    We strive to provide high-quality services with reasonable skill and care. However, our services are provided "as is" without warranties of any kind, either express or implied. We do not warrant that our services will be uninterrupted, error-free, or completely secure. Specific service level agreements (SLAs) will be outlined in individual service contracts.
                  </p>
                </div>
              </div>
            </section>

            {/* Termination */}
            <section className="bg-primary/40 backdrop-blur-sm border border-secondary/30 rounded-lg p-6 hover:scale-[1.02] transition-transform">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <AlertCircle className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h2 className="text-2xl font-display font-semibold text-primary-foreground mb-3">
                    Termination
                  </h2>
                  <p className="text-primary-foreground/80 leading-relaxed">
                    We reserve the right to suspend or terminate your access to our services at any time, with or without notice, for conduct that we believe violates these Terms or is harmful to other users, us, or third parties, or for any other reason in our sole discretion. Upon termination, your right to use our services will immediately cease.
                  </p>
                </div>
              </div>
            </section>

            {/* Governing Law */}
            <section className="bg-primary/40 backdrop-blur-sm border border-secondary/30 rounded-lg p-6 hover:scale-[1.02] transition-transform">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <Scale className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h2 className="text-2xl font-display font-semibold text-primary-foreground mb-3">
                    Governing Law and Disputes
                  </h2>
                  <p className="text-primary-foreground/80 leading-relaxed">
                    These Terms shall be governed by and construed in accordance with the laws of the State of Texas, United States, without regard to its conflict of law provisions. Any disputes arising from these Terms or our services shall be resolved through binding arbitration in Texas, except where prohibited by law.
                  </p>
                </div>
              </div>
            </section>

            {/* Changes to Terms */}
            <section className="bg-primary/40 backdrop-blur-sm border border-secondary/30 rounded-lg p-6 hover:scale-[1.02] transition-transform">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h2 className="text-2xl font-display font-semibold text-primary-foreground mb-3">
                    Changes to Terms
                  </h2>
                  <p className="text-primary-foreground/80 leading-relaxed">
                    We reserve the right to modify these Terms at any time. We will notify you of material changes by posting the updated Terms on our website with a new "Last Updated" date. Your continued use of our services after such modifications constitutes acceptance of the updated Terms.
                  </p>
                </div>
              </div>
            </section>

            {/* Contact Information */}
            <section className="bg-primary/40 backdrop-blur-sm border border-secondary/30 rounded-lg p-6 hover:scale-[1.02] transition-transform">
              <h2 className="text-2xl font-display font-semibold text-primary-foreground mb-3">
                Contact Information
              </h2>
              <p className="text-primary-foreground/80 leading-relaxed">
                If you have questions about these Terms of Service, please contact us at:
              </p>
              <div className="mt-4 space-y-2 text-primary-foreground/80">
                <p>Wayllis Systems LLC</p>
                <p>Email: info@wayllissystems.com</p>
                <p>Phone: (555) 123-4567</p>
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Terms;
