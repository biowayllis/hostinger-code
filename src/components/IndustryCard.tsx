import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface IndustryCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  challenges: string[];
}

const IndustryCard = ({ icon: Icon, title, description, challenges }: IndustryCardProps) => {
  return (
    <Card className="group border-secondary/30 hover:border-secondary transition-all duration-300 bg-primary/40 backdrop-blur-sm hover:shadow-glow-primary hover:scale-[1.02]">
      <CardContent className="p-6">
        <div className="mb-4 inline-block p-3 bg-accent/20 rounded-lg group-hover:bg-accent/30 transition-colors">
          <Icon className="w-8 h-8 text-accent" />
        </div>
        <h3 className="text-xl font-display font-semibold mb-3 text-primary-foreground">{title}</h3>
        <p className="text-primary-foreground/90 mb-4">{description}</p>
        <div className="space-y-2">
          <p className="text-sm font-semibold text-primary-foreground">Key Solutions:</p>
          <ul className="space-y-1">
            {challenges.map((challenge, index) => (
              <li key={index} className="flex items-start gap-2 text-sm text-primary-foreground/80">
                <span className="text-accent">•</span>
                <span>{challenge}</span>
              </li>
            ))}
          </ul>
        </div>
      </CardContent>
    </Card>
  );
};

export default IndustryCard;
