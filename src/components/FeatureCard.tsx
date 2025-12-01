import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

const FeatureCard = ({ icon: Icon, title, description }: FeatureCardProps) => {
  return (
    <Card className="group border-secondary/30 hover:border-secondary bg-primary/40 backdrop-blur-sm transition-all duration-300 hover:shadow-glow-primary hover:scale-[1.02]">
      <CardContent className="p-6">
        <div className="mb-4 inline-block p-3 bg-accent/20 rounded-lg group-hover:bg-accent/30 transition-colors">
          <Icon className="w-8 h-8 text-accent" />
        </div>
        <h3 className="text-xl font-display font-semibold mb-2 text-primary-foreground">{title}</h3>
        <p className="text-primary-foreground/80">{description}</p>
      </CardContent>
    </Card>
  );
};

export default FeatureCard;
