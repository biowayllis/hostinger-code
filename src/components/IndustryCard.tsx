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
    <Card className="group border-border hover:border-secondary transition-all duration-300 bg-card">
      <CardContent className="p-6">
        <div className="mb-4 inline-block p-3 bg-secondary/10 rounded-lg group-hover:bg-secondary/20 transition-colors">
          <Icon className="w-8 h-8 text-secondary" />
        </div>
        <h3 className="text-xl font-display font-semibold mb-3 text-card-foreground">{title}</h3>
        <p className="text-muted-foreground mb-4">{description}</p>
        <div className="space-y-2">
          <p className="text-sm font-semibold text-card-foreground">Key Solutions:</p>
          <ul className="space-y-1">
            {challenges.map((challenge, index) => (
              <li key={index} className="flex items-start gap-2 text-sm text-muted-foreground">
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
