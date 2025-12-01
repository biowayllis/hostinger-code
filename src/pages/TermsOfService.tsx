const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-gradient-cyber py-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <h1 className="text-4xl font-display font-bold mb-8 text-foreground">Terms of Service</h1>
        
        <div className="bg-primary/40 backdrop-blur-sm border border-secondary/20 rounded-lg p-8 space-y-6 text-foreground/80">
          <section>
            <p className="text-sm text-muted-foreground mb-4">Last Updated: {new Date().toLocaleDateString()}</p>
            <p className="mb-4">
              Welcome to Wayllis Systems LLC. These Terms of Service ("Terms") govern your use of our website and services. By accessing or using our services, you agree to be bound by these Terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-semibold mb-3 text-foreground">1. Acceptance of Terms</h2>
            <p>
              By accessing and using this website and our services, you accept and agree to be bound by the terms and provisions of this agreement. If you do not agree to these Terms, please do not use our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-semibold mb-3 text-foreground">2. Services Description</h2>
            <p className="mb-3">
              Wayllis Systems LLC provides comprehensive IT services including:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Cybersecurity solutions and consulting</li>
              <li>Cloud engineering and infrastructure services</li>
              <li>Compliance and risk management</li>
              <li>Managed IT services</li>
              <li>Federal contracting services</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-display font-semibold mb-3 text-foreground">3. User Responsibilities</h2>
            <p className="mb-3">You agree to:</p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Provide accurate and complete information when using our services</li>
              <li>Maintain the confidentiality of your account credentials</li>
              <li>Use our services in compliance with all applicable laws and regulations</li>
              <li>Not engage in any activity that could harm our systems or other users</li>
              <li>Not attempt to gain unauthorized access to our systems or networks</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-display font-semibold mb-3 text-foreground">4. Intellectual Property</h2>
            <p>
              All content on this website, including but not limited to text, graphics, logos, images, and software, is the property of Wayllis Systems LLC and is protected by United States and international copyright laws. You may not reproduce, distribute, or create derivative works without our express written permission.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-semibold mb-3 text-foreground">5. Service Level Agreements</h2>
            <p>
              Specific service level agreements (SLAs) will be defined in individual service contracts. We strive to provide reliable and high-quality services but do not guarantee uninterrupted or error-free service availability.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-semibold mb-3 text-foreground">6. Payment Terms</h2>
            <p className="mb-3">
              Payment terms for services will be specified in individual contracts. Generally:
            </p>
            <ul className="list-disc list-inside space-y-2 ml-4">
              <li>Payment is due according to the terms specified in your service agreement</li>
              <li>Late payments may result in service suspension or termination</li>
              <li>All fees are non-refundable unless otherwise stated in writing</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-display font-semibold mb-3 text-foreground">7. Confidentiality</h2>
            <p>
              We maintain strict confidentiality regarding client information and proprietary data. Both parties agree to protect confidential information disclosed during the course of business and not to disclose such information to third parties without prior written consent.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-semibold mb-3 text-foreground">8. Limitation of Liability</h2>
            <p>
              To the maximum extent permitted by law, Wayllis Systems LLC shall not be liable for any indirect, incidental, special, consequential, or punitive damages, or any loss of profits or revenues, whether incurred directly or indirectly, or any loss of data, use, goodwill, or other intangible losses resulting from your use of our services.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-semibold mb-3 text-foreground">9. Indemnification</h2>
            <p>
              You agree to indemnify and hold harmless Wayllis Systems LLC, its officers, directors, employees, and agents from any claims, damages, losses, liabilities, and expenses arising out of your use of our services or violation of these Terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-semibold mb-3 text-foreground">10. Termination</h2>
            <p>
              We reserve the right to terminate or suspend your access to our services at any time, without prior notice, for conduct that we believe violates these Terms or is harmful to other users, us, or third parties, or for any other reason.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-semibold mb-3 text-foreground">11. Governing Law</h2>
            <p>
              These Terms shall be governed by and construed in accordance with the laws of the State of Texas, United States, without regard to its conflict of law provisions.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-semibold mb-3 text-foreground">12. Changes to Terms</h2>
            <p>
              We reserve the right to modify these Terms at any time. We will notify users of any material changes by posting the updated Terms on this page. Your continued use of our services after such modifications constitutes acceptance of the updated Terms.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-display font-semibold mb-3 text-foreground">13. Contact Information</h2>
            <p>
              If you have any questions about these Terms of Service, please contact us at:
            </p>
            <p className="mt-2">
              <strong>Wayllis Systems LLC</strong><br />
              Email: info@wayllissystems.com<br />
              Phone: (430) 600-2010<br />
              Address: Navasota, Texas, USA
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export default TermsOfService;
