import { cn } from "@/lib/utils";

interface LogoProps {
  variant?: "full" | "icon";
  theme?: "dark" | "light" | "auto";
  className?: string;
  size?: "sm" | "md" | "lg";
}

const Logo = ({ variant = "full", theme = "auto", className, size = "md" }: LogoProps) => {
  const sizes = {
    sm: { icon: 24, text: "text-base", subtext: "text-[8px]" },
    md: { icon: 32, text: "text-xl", subtext: "text-[10px]" },
    lg: { icon: 40, text: "text-2xl", subtext: "text-xs" },
  };

  const currentSize = sizes[size];

  // Color classes based on theme
  const getThemeClasses = () => {
    if (theme === "light") {
      return {
        hex: "text-primary",
        shield: "text-primary",
        shieldFill: "text-primary opacity-10",
        node: "text-secondary",
        nodeLine: "text-secondary opacity-40",
        text: "text-primary",
        subtext: "text-secondary",
      };
    }
    if (theme === "dark") {
      return {
        hex: "text-accent",
        shield: "text-accent",
        shieldFill: "text-accent opacity-20",
        node: "text-secondary",
        nodeLine: "text-secondary opacity-60",
        text: "text-primary-foreground",
        subtext: "text-accent",
      };
    }
    // Auto theme - uses CSS variables
    return {
      hex: "text-accent",
      shield: "text-accent",
      shieldFill: "text-accent opacity-20",
      node: "text-secondary",
      nodeLine: "text-secondary opacity-60",
      text: "text-foreground",
      subtext: "text-accent",
    };
  };

  const colors = getThemeClasses();

  const IconSvg = () => (
    <svg
      width={currentSize.icon}
      height={currentSize.icon}
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="group-hover:drop-shadow-[0_0_8px_rgba(27,242,140,0.6)] transition-all flex-shrink-0"
    >
      {/* Outer hexagon frame */}
      <path
        d="M16 2L27.8564 9V23L16 30L4.14359 23V9L16 2Z"
        stroke="currentColor"
        strokeWidth="1.5"
        className={colors.hex}
      />
      
      {/* Inner shield/lock shape - filled */}
      <path
        d="M16 7L22 10.5V17.5C22 20.5 19.5 23 16 25C12.5 23 10 20.5 10 17.5V10.5L16 7Z"
        fill="currentColor"
        className={colors.shieldFill}
      />
      {/* Inner shield/lock shape - stroke */}
      <path
        d="M16 7L22 10.5V17.5C22 20.5 19.5 23 16 25C12.5 23 10 20.5 10 17.5V10.5L16 7Z"
        stroke="currentColor"
        strokeWidth="1.2"
        className={colors.shield}
      />
      
      {/* Central data node */}
      <circle cx="16" cy="15" r="2" fill="currentColor" className={colors.node} />
      {/* Network connection lines */}
      <line x1="16" y1="15" x2="16" y2="11" stroke="currentColor" strokeWidth="1.5" className={colors.nodeLine} />
      <line x1="16" y1="15" x2="19" y2="17" stroke="currentColor" strokeWidth="1.5" className={colors.nodeLine} />
      <line x1="16" y1="15" x2="13" y2="17" stroke="currentColor" strokeWidth="1.5" className={colors.nodeLine} />
    </svg>
  );

  if (variant === "icon") {
    return (
      <div className={cn("flex items-center justify-center", className)}>
        <IconSvg />
      </div>
    );
  }

  return (
    <div className={cn("flex items-center gap-3 group", className)}>
      <IconSvg />
      <div className="flex flex-col leading-tight">
        <span className={cn("font-display font-bold tracking-tight", currentSize.text, colors.text)}>
          WAYLLIS
        </span>
        <span className={cn("font-medium tracking-[0.2em] -mt-1", currentSize.subtext, colors.subtext)}>
          SYSTEMS
        </span>
      </div>
    </div>
  );
};

export default Logo;
