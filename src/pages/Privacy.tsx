import { Shield, Lock, Eye, Database, UserCheck, FileText } from "lucide-react";

const Privacy = () => {
  return (
    <div className="min-h-screen bg-gradient-cyber">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/20 mb-4">
              <Shield className="w-8 h-8 text-accent" />
            </div>
            <h1 className="text-4xl md:text-5xl font-display font-bold text-primary-foreground mb-4">
              Privacy Policy
            </h1>
            <p className="text-primary-foreground/70">Last updated: {new Date().toLocaleDateString()}</p>
          </div>

          <div className="space-y-8">
            {/* Introduction */}
            <section className="bg-primary/40 backdrop-blur-sm border border-secondary/30 rounded-lg p-6 hover:scale-[1.02] transition-transform">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <FileText className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h2 className="text-2xl font-display font-semibold text-primary-foreground mb-3">
                    Introduction
                  </h2>
                  <p className="text-primary-foreground/80 leading-relaxed">
                    Wayllis Systems LLC ("we," "our," or "us") is committed to protecting your privacy. This Privacy Policy explains how we collect, use, disclose, and safeguard your information when you visit our website or use our services.
                  </p>
                </div>
              </div>
            </section>

            {/* Information We Collect */}
            <section className="bg-primary/40 backdrop-blur-sm border border-secondary/30 rounded-lg p-6 hover:scale-[1.02] transition-transform">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <Database className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h2 className="text-2xl font-display font-semibold text-primary-foreground mb-3">
                    Information We Collect
                  </h2>
                  <div className="space-y-4 text-primary-foreground/80">
                    <div>
                      <h3 className="font-semibold text-primary-foreground mb-2">Personal Information</h3>
                      <p className="leading-relaxed">
                        We may collect personal information that you voluntarily provide to us when you contact us, request a consultation, or use our services, including:
                      </p>
                      <ul className="list-disc list-inside ml-4 mt-2 space-y-1">
                        <li>Name and contact information (email, phone number)</li>
                        <li>Company name and job title</li>
                        <li>Information about your IT infrastructure and security needs</li>
                        <li>Payment and billing information</li>
                      </ul>
                    </div>
                    <div>
                      <h3 className="font-semibold text-primary-foreground mb-2">Automatically Collected Information</h3>
                      <p className="leading-relaxed">
                        When you visit our website, we may automatically collect certain information about your device and browsing actions, including IP address, browser type, operating system, and usage data.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* How We Use Your Information */}
            <section className="bg-primary/40 backdrop-blur-sm border border-secondary/30 rounded-lg p-6 hover:scale-[1.02] transition-transform">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <UserCheck className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h2 className="text-2xl font-display font-semibold text-primary-foreground mb-3">
                    How We Use Your Information
                  </h2>
                  <p className="text-primary-foreground/80 leading-relaxed mb-3">
                    We use the information we collect to:
                  </p>
                  <ul className="list-disc list-inside ml-4 space-y-2 text-primary-foreground/80">
                    <li>Provide, maintain, and improve our services</li>
                    <li>Respond to your inquiries and provide customer support</li>
                    <li>Send you technical notices and security alerts</li>
                    <li>Process transactions and send related information</li>
                    <li>Monitor and analyze trends, usage, and activities</li>
                    <li>Detect, prevent, and address technical issues and security threats</li>
                    <li>Comply with legal obligations and enforce our terms</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Data Security */}
            <section className="bg-primary/40 backdrop-blur-sm border border-secondary/30 rounded-lg p-6 hover:scale-[1.02] transition-transform">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <Lock className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h2 className="text-2xl font-display font-semibold text-primary-foreground mb-3">
                    Data Security
                  </h2>
                  <p className="text-primary-foreground/80 leading-relaxed">
                    We implement appropriate technical and organizational security measures to protect your personal information. However, no method of transmission over the internet or electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your information, we cannot guarantee absolute security.
                  </p>
                </div>
              </div>
            </section>

            {/* Information Sharing */}
            <section className="bg-primary/40 backdrop-blur-sm border border-secondary/30 rounded-lg p-6 hover:scale-[1.02] transition-transform">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <Eye className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h2 className="text-2xl font-display font-semibold text-primary-foreground mb-3">
                    Information Sharing and Disclosure
                  </h2>
                  <p className="text-primary-foreground/80 leading-relaxed mb-3">
                    We do not sell your personal information. We may share your information in the following circumstances:
                  </p>
                  <ul className="list-disc list-inside ml-4 space-y-2 text-primary-foreground/80">
                    <li>With service providers who perform services on our behalf</li>
                    <li>To comply with legal obligations or respond to lawful requests</li>
                    <li>To protect our rights, property, or safety, or that of others</li>
                    <li>In connection with a business transaction (merger, acquisition, etc.)</li>
                    <li>With your consent or at your direction</li>
                  </ul>
                </div>
              </div>
            </section>

            {/* Your Rights */}
            <section className="bg-primary/40 backdrop-blur-sm border border-secondary/30 rounded-lg p-6 hover:scale-[1.02] transition-transform">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-lg bg-accent/20 flex items-center justify-center flex-shrink-0">
                  <Shield className="w-6 h-6 text-accent" />
                </div>
                <div>
                  <h2 className="text-2xl font-display font-semibold text-primary-foreground mb-3">
                    Your Privacy Rights
                  </h2>
                  <p className="text-primary-foreground/80 leading-relaxed mb-3">
                    Depending on your location, you may have certain rights regarding your personal information, including:
                  </p>
                  <ul className="list-disc list-inside ml-4 space-y-2 text-primary-foreground/80">
                    <li>Access to your personal information</li>
                    <li>Correction of inaccurate information</li>
                    <li>Deletion of your information</li>
                    <li>Objection to or restriction of certain processing</li>
                    <li>Data portability</li>
                    <li>Withdrawal of consent</li>
                  </ul>
                  <p className="text-primary-foreground/80 leading-relaxed mt-3">
                    To exercise these rights, please contact us at info@wayllissystems.com.
                  </p>
                </div>
              </div>
            </section>

            {/* Contact Information */}
            <section className="bg-primary/40 backdrop-blur-sm border border-secondary/30 rounded-lg p-6 hover:scale-[1.02] transition-transform">
              <h2 className="text-2xl font-display font-semibold text-primary-foreground mb-3">
                Contact Us
              </h2>
              <p className="text-primary-foreground/80 leading-relaxed">
                If you have questions or concerns about this Privacy Policy, please contact us at:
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

export default Privacy;
