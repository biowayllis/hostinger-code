import { LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  features: string[];
  link?: string;
}

const ServiceCard = ({ icon: Icon, title, description, features, link }: ServiceCardProps) => {
  return (
    <Card className="group border-secondary/30 hover:border-secondary transition-all duration-300 hover:shadow-glow-primary bg-primary/40 backdrop-blur-sm h-full hover:scale-[1.02]">
      <CardContent className="p-6 flex flex-col h-full">
        <div className="mb-4 inline-block p-3 bg-accent/20 rounded-lg group-hover:bg-accent/30 transition-colors w-fit">
          <Icon className="w-8 h-8 text-accent" />
        </div>
        <h3 className="text-xl font-display font-semibold mb-3 text-primary-foreground">{title}</h3>
        <p className="text-primary-foreground/90 mb-4">{description}</p>
        <ul className="space-y-2 mb-6 flex-grow">
          {features.map((feature, index) => (
            <li key={index} className="flex items-start gap-2 text-sm text-primary-foreground/80">
              <span className="text-accent mt-1">▸</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
        {link && (
          <Link to={link}>
            <Button variant="outline" className="w-full border-accent text-accent hover:bg-accent hover:text-accent-foreground">
              Learn More
            </Button>
          </Link>
        )}
      </CardContent>
    </Card>
  );
};

export default ServiceCard;
