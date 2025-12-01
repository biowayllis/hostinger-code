import { ReactNode } from "react";
import heroBackground from "@/assets/hero-background.jpg";
import servicesBackground from "@/assets/services-background.jpg";
import federalBackground from "@/assets/federal-background.jpg";

interface HeroProps {
  title: string;
  subtitle?: string;
  children?: ReactNode;
  variant?: "default" | "compact";
  showBackground?: boolean;
  backgroundTheme?: "home" | "services" | "federal";
}

const Hero = ({ title, subtitle, children, variant = "default", showBackground = false, backgroundTheme = "home" }: HeroProps) => {
  const paddingClass = variant === "compact" ? "py-20" : "py-32";
  
  // Select background image based on theme
  const getBackgroundImage = () => {
    switch (backgroundTheme) {
      case "services":
        return servicesBackground;
      case "federal":
        return federalBackground;
      default:
        return heroBackground;
    }
  };
  
  return (
    <section className={`relative ${paddingClass} overflow-hidden ${showBackground ? '' : 'bg-gradient-cyber'}`}>
      {/* Hero background image */}
      {showBackground && (
        <>
          <div 
            className="absolute inset-0 bg-cover bg-center bg-no-repeat"
            style={{ backgroundImage: `url(${getBackgroundImage()})` }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-primary/95 via-primary/80 to-primary/60" />
        </>
      )}

      {/* Code overlay effects - theme-specific */}
      {showBackground && backgroundTheme === "home" && (
        <>
          {/* Left side code snippets */}
          <div className="absolute left-0 top-1/4 w-1/3 opacity-30 pointer-events-none">
            <div className="font-mono text-accent text-xs md:text-sm space-y-2 animate-fade-in">
              <div className="animate-pulse" style={{ animationDelay: "0s" }}>
                $ ssh secure-gateway.wayllis.net
              </div>
              <div className="animate-pulse" style={{ animationDelay: "0.3s" }}>
                Initializing security protocols...
              </div>
              <div className="animate-pulse" style={{ animationDelay: "0.6s" }}>
                [OK] Firewall: ACTIVE | Status: PROTECTED
              </div>
              <div className="animate-pulse" style={{ animationDelay: "0.9s" }}>
                [OK] Threat Detection: MONITORING
              </div>
              <div className="animate-pulse" style={{ animationDelay: "1.2s" }}>
                [OK] Encryption: AES-256 | TLS 1.3
              </div>
            </div>
          </div>

          {/* Bottom code elements */}
          <div className="absolute left-0 bottom-12 w-1/4 opacity-20 pointer-events-none">
            <div className="font-mono text-accent text-xs space-y-1">
              <div>function secureConnection() {'{'}</div>
              <div className="pl-4">return encrypt(data);</div>
              <div>{'}'}</div>
            </div>
          </div>
        </>
      )}

      {/* Services page overlay */}
      {showBackground && backgroundTheme === "services" && (
        <div className="absolute left-0 top-1/4 w-1/3 opacity-30 pointer-events-none">
          <div className="font-mono text-accent text-xs md:text-sm space-y-2 animate-fade-in">
            <div className="animate-pulse" style={{ animationDelay: "0s" }}>
              $ systemctl status infrastructure
            </div>
            <div className="animate-pulse" style={{ animationDelay: "0.3s" }}>
              ● Network: OPTIMIZED | Latency: 12ms
            </div>
            <div className="animate-pulse" style={{ animationDelay: "0.6s" }}>
              ● Cloud Services: SYNCHRONIZED
            </div>
            <div className="animate-pulse" style={{ animationDelay: "0.9s" }}>
              ● Endpoints: 847 SECURED | 0 THREATS
            </div>
            <div className="animate-pulse" style={{ animationDelay: "1.2s" }}>
              ● Backup: ACTIVE | RPO: 15min
            </div>
          </div>
        </div>
      )}

      {/* Federal page overlay */}
      {showBackground && backgroundTheme === "federal" && (
        <div className="absolute left-0 top-1/4 w-1/3 opacity-30 pointer-events-none">
          <div className="font-mono text-accent text-xs md:text-sm space-y-2 animate-fade-in">
            <div className="animate-pulse" style={{ animationDelay: "0s" }}>
              $ compliance-check --framework NIST-800-53
            </div>
            <div className="animate-pulse" style={{ animationDelay: "0.3s" }}>
              [VERIFIED] SAM Registration: ACTIVE
            </div>
            <div className="animate-pulse" style={{ animationDelay: "0.6s" }}>
              [VERIFIED] CMMC Level 2: IN PROGRESS
            </div>
            <div className="animate-pulse" style={{ animationDelay: "0.9s" }}>
              [OK] Security Controls: 147/147 PASSED
            </div>
            <div className="animate-pulse" style={{ animationDelay: "1.2s" }}>
              [OK] FedRAMP Alignment: COMPLIANT
            </div>
          </div>
        </div>
      )}

      {/* Animated background grid - for non-background pages */}
      {!showBackground && (
        <div className="absolute inset-0 opacity-10">
          <div 
            className="absolute inset-0 animate-cyber-grid"
            style={{
              backgroundImage: 'linear-gradient(hsl(211 100% 50% / 0.1) 1px, transparent 1px), linear-gradient(90deg, hsl(211 100% 50% / 0.1) 1px, transparent 1px)',
              backgroundSize: '50px 50px',
            }}
          />
        </div>
      )}

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-display font-bold text-primary-foreground mb-6 animate-fade-in drop-shadow-lg">
            {title}
          </h1>
          {subtitle && (
            <p className="text-lg md:text-xl text-primary-foreground/95 mb-8 animate-fade-in drop-shadow-md" style={{ animationDelay: "0.1s" }}>
              {subtitle}
            </p>
          )}
          {children && (
            <div className="animate-fade-in" style={{ animationDelay: "0.2s" }}>
              {children}
            </div>
          )}
        </div>
      </div>

      {/* Glow effects */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-accent/10 rounded-full blur-3xl"></div>
    </section>
  );
};

export default Hero;
