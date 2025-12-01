import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface IndustryCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  challenges: string[];
  link?: string;
}

const IndustryCard = ({ icon: Icon, title, description, challenges, link }: IndustryCardProps) => {
  return (
    <Card className="group border-secondary/30 hover:border-secondary transition-all duration-300 bg-primary/40 backdrop-blur-sm hover:shadow-glow-primary hover:scale-[1.02] h-full">
      <CardContent className="p-6 flex flex-col h-full">
        <div className="mb-4 inline-block p-3 bg-accent/20 rounded-lg group-hover:bg-accent/30 transition-colors w-fit">
          <Icon className="w-8 h-8 text-accent" />
        </div>
        <h3 className="text-xl font-display font-semibold mb-3 text-primary-foreground">{title}</h3>
        <p className="text-primary-foreground/90 mb-4">{description}</p>
        <div className="space-y-2 flex-grow">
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
        {link && (
          <Link to={link} className="mt-4">
            <Button variant="outline" className="w-full border-accent text-accent hover:bg-accent hover:text-accent-foreground">
              Learn More
            </Button>
          </Link>
        )}
      </CardContent>
    </Card>
  );
};

export default IndustryCard;
