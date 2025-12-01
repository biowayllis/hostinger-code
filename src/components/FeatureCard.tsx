import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface FeatureCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

const FeatureCard = ({ icon: Icon, title, description }: FeatureCardProps) => {
  return (
    <Card className="group border-border hover:border-secondary transition-all duration-300 hover:shadow-glow-primary bg-card">
      <CardContent className="p-6">
        <div className="mb-4 inline-block p-3 bg-secondary/10 rounded-lg group-hover:bg-secondary/20 transition-colors">
          <Icon className="w-8 h-8 text-secondary" />
        </div>
        <h3 className="text-xl font-display font-semibold mb-2 text-card-foreground">{title}</h3>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
};

export default FeatureCard;
