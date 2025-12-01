import Hero from "@/components/Hero";
import { Card, CardContent } from "@/components/ui/card";

const TermsOfService = () => {
  return (
    <div>
      <Hero 
        title="Terms of Service" 
        subtitle="Please read these terms carefully before using our services"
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

        <div className="container mx-auto px-4 relative z-10 max-w-4xl">
          <Card className="border-secondary/30 bg-primary/40 backdrop-blur-sm">
            <CardContent className="p-8 md:p-12">
              <div className="prose prose-invert max-w-none">
                <p className="text-primary-foreground/80 mb-8">
                  <strong>Last Updated:</strong> {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                </p>

                <h2 className="text-2xl font-display font-bold text-primary-foreground mb-4 mt-8">
                  1. Agreement to Terms
                </h2>
                <p className="text-primary-foreground/80 mb-6">
                  By accessing or using Wayllis Systems LLC's services, you agree to be bound by these Terms of Service and all applicable laws and regulations. If you do not agree with any of these terms, you are prohibited from using our services.
                </p>

                <h2 className="text-2xl font-display font-bold text-primary-foreground mb-4 mt-8">
                  2. Services Description
                </h2>
                <p className="text-primary-foreground/80 mb-4">
                  Wayllis Systems LLC provides:
                </p>
                <ul className="list-disc pl-6 text-primary-foreground/80 space-y-2 mb-6">
                  <li>Managed IT services and support</li>
                  <li>Cybersecurity solutions and consulting</li>
                  <li>Cloud engineering and infrastructure services</li>
                  <li>Compliance and risk management services</li>
                  <li>Federal contracting IT services</li>
                </ul>

                <h2 className="text-2xl font-display font-bold text-primary-foreground mb-4 mt-8">
                  3. User Obligations
                </h2>
                <p className="text-primary-foreground/80 mb-4">
                  You agree to:
                </p>
                <ul className="list-disc pl-6 text-primary-foreground/80 space-y-2 mb-6">
                  <li>Provide accurate and complete information</li>
                  <li>Maintain the confidentiality of account credentials</li>
                  <li>Notify us immediately of any unauthorized access</li>
                  <li>Use our services in compliance with all applicable laws</li>
                  <li>Not attempt to interfere with or disrupt our services</li>
                </ul>

                <h2 className="text-2xl font-display font-bold text-primary-foreground mb-4 mt-8">
                  4. Intellectual Property
                </h2>
                <p className="text-primary-foreground/80 mb-6">
                  All content, features, and functionality of our services, including but not limited to text, graphics, logos, and software, are owned by Wayllis Systems LLC and protected by intellectual property laws. You may not reproduce, distribute, or create derivative works without our express written permission.
                </p>

                <h2 className="text-2xl font-display font-bold text-primary-foreground mb-4 mt-8">
                  5. Service Level Agreements
                </h2>
                <p className="text-primary-foreground/80 mb-6">
                  Specific service level agreements (SLAs) are defined in individual service contracts. We strive to maintain high availability and performance but do not guarantee uninterrupted service. Scheduled maintenance windows will be communicated in advance.
                </p>

                <h2 className="text-2xl font-display font-bold text-primary-foreground mb-4 mt-8">
                  6. Payment Terms
                </h2>
                <p className="text-primary-foreground/80 mb-6">
                  Payment terms are specified in individual service agreements. Generally, invoices are due within 30 days of receipt. Late payments may result in service suspension and additional fees. All fees are non-refundable unless otherwise stated in your service agreement.
                </p>

                <h2 className="text-2xl font-display font-bold text-primary-foreground mb-4 mt-8">
                  7. Confidentiality
                </h2>
                <p className="text-primary-foreground/80 mb-6">
                  Both parties agree to maintain the confidentiality of proprietary information shared during the course of our business relationship. This obligation survives termination of services and extends for a period of five years.
                </p>

                <h2 className="text-2xl font-display font-bold text-primary-foreground mb-4 mt-8">
                  8. Limitation of Liability
                </h2>
                <p className="text-primary-foreground/80 mb-6">
                  To the maximum extent permitted by law, Wayllis Systems LLC shall not be liable for any indirect, incidental, special, consequential, or punitive damages arising from your use of our services. Our total liability shall not exceed the amount paid by you for services in the twelve months preceding the claim.
                </p>

                <h2 className="text-2xl font-display font-bold text-primary-foreground mb-4 mt-8">
                  9. Indemnification
                </h2>
                <p className="text-primary-foreground/80 mb-6">
                  You agree to indemnify and hold harmless Wayllis Systems LLC from any claims, losses, damages, liabilities, and expenses arising from your use of our services or violation of these terms.
                </p>

                <h2 className="text-2xl font-display font-bold text-primary-foreground mb-4 mt-8">
                  10. Termination
                </h2>
                <p className="text-primary-foreground/80 mb-6">
                  Either party may terminate services with 30 days written notice. We reserve the right to immediately suspend or terminate services if you breach these terms or engage in conduct harmful to our business or other clients.
                </p>

                <h2 className="text-2xl font-display font-bold text-primary-foreground mb-4 mt-8">
                  11. Dispute Resolution
                </h2>
                <p className="text-primary-foreground/80 mb-6">
                  Any disputes arising from these terms shall be resolved through binding arbitration in accordance with the rules of the American Arbitration Association. The arbitration shall take place in Texas, USA.
                </p>

                <h2 className="text-2xl font-display font-bold text-primary-foreground mb-4 mt-8">
                  12. Governing Law
                </h2>
                <p className="text-primary-foreground/80 mb-6">
                  These terms shall be governed by and construed in accordance with the laws of the State of Texas, without regard to its conflict of law provisions.
                </p>

                <h2 className="text-2xl font-display font-bold text-primary-foreground mb-4 mt-8">
                  13. Changes to Terms
                </h2>
                <p className="text-primary-foreground/80 mb-6">
                  We reserve the right to modify these terms at any time. We will notify you of any changes by posting the new Terms of Service on this page and updating the "Last Updated" date. Your continued use of our services constitutes acceptance of the modified terms.
                </p>

                <h2 className="text-2xl font-display font-bold text-primary-foreground mb-4 mt-8">
                  14. Contact Information
                </h2>
                <p className="text-primary-foreground/80 mb-2">
                  For questions about these Terms of Service, please contact us:
                </p>
                <ul className="list-none text-primary-foreground/80 space-y-2">
                  <li>Email: info@wayllissystems.com</li>
                  <li>Phone: (430) 600-2010</li>
                  <li>Address: Navasota, Texas, USA</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default TermsOfService;
