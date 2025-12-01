import Hero from "@/components/Hero";
import { Card, CardContent } from "@/components/ui/card";

const PrivacyPolicy = () => {
  return (
    <div>
      <Hero 
        title="Privacy Policy" 
        subtitle="How we collect, use, and protect your information"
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
                  1. Information We Collect
                </h2>
                <p className="text-primary-foreground/80 mb-4">
                  We collect information you provide directly to us, including:
                </p>
                <ul className="list-disc pl-6 text-primary-foreground/80 space-y-2 mb-6">
                  <li>Name, email address, phone number, and company information</li>
                  <li>Communication preferences and inquiry details</li>
                  <li>Information provided through our contact forms and consultation requests</li>
                  <li>Newsletter subscription information</li>
                </ul>

                <h2 className="text-2xl font-display font-bold text-primary-foreground mb-4 mt-8">
                  2. How We Use Your Information
                </h2>
                <p className="text-primary-foreground/80 mb-4">
                  We use the information we collect to:
                </p>
                <ul className="list-disc pl-6 text-primary-foreground/80 space-y-2 mb-6">
                  <li>Respond to your inquiries and provide requested services</li>
                  <li>Send you technical updates, security alerts, and support messages</li>
                  <li>Communicate with you about products, services, and promotional offers</li>
                  <li>Analyze and improve our services and website functionality</li>
                  <li>Comply with legal obligations and protect our rights</li>
                </ul>

                <h2 className="text-2xl font-display font-bold text-primary-foreground mb-4 mt-8">
                  3. Information Sharing
                </h2>
                <p className="text-primary-foreground/80 mb-6">
                  We do not sell, trade, or rent your personal information to third parties. We may share your information with:
                </p>
                <ul className="list-disc pl-6 text-primary-foreground/80 space-y-2 mb-6">
                  <li>Service providers who assist in our operations</li>
                  <li>Professional advisors, including lawyers and accountants</li>
                  <li>Law enforcement or regulatory agencies when required by law</li>
                </ul>

                <h2 className="text-2xl font-display font-bold text-primary-foreground mb-4 mt-8">
                  4. Data Security
                </h2>
                <p className="text-primary-foreground/80 mb-6">
                  We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. However, no internet transmission is completely secure, and we cannot guarantee absolute security.
                </p>

                <h2 className="text-2xl font-display font-bold text-primary-foreground mb-4 mt-8">
                  5. Cookies and Tracking
                </h2>
                <p className="text-primary-foreground/80 mb-6">
                  We use cookies and similar tracking technologies to collect information about your browsing activities. You can control cookies through your browser settings, though some features may not function properly if cookies are disabled.
                </p>

                <h2 className="text-2xl font-display font-bold text-primary-foreground mb-4 mt-8">
                  6. Your Rights
                </h2>
                <p className="text-primary-foreground/80 mb-4">
                  You have the right to:
                </p>
                <ul className="list-disc pl-6 text-primary-foreground/80 space-y-2 mb-6">
                  <li>Access and receive a copy of your personal information</li>
                  <li>Request correction of inaccurate or incomplete information</li>
                  <li>Request deletion of your personal information</li>
                  <li>Opt-out of marketing communications</li>
                  <li>Lodge a complaint with a supervisory authority</li>
                </ul>

                <h2 className="text-2xl font-display font-bold text-primary-foreground mb-4 mt-8">
                  7. Children's Privacy
                </h2>
                <p className="text-primary-foreground/80 mb-6">
                  Our services are not directed to individuals under the age of 18. We do not knowingly collect personal information from children.
                </p>

                <h2 className="text-2xl font-display font-bold text-primary-foreground mb-4 mt-8">
                  8. Changes to This Policy
                </h2>
                <p className="text-primary-foreground/80 mb-6">
                  We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new Privacy Policy on this page and updating the "Last Updated" date.
                </p>

                <h2 className="text-2xl font-display font-bold text-primary-foreground mb-4 mt-8">
                  9. Contact Us
                </h2>
                <p className="text-primary-foreground/80 mb-2">
                  If you have questions about this Privacy Policy, please contact us:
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

export default PrivacyPolicy;
