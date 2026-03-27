import { Card } from "@/components/ui/card";
import { CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useSiteContent } from "@/context/SiteContentContext";

const Services = () => {
  const { content } = useSiteContent();

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-5xl font-bold mb-6 text-center">{content.services.title}</h1>
          <p className="text-xl text-muted-foreground text-center mb-12 max-w-2xl mx-auto">
            {content.services.subtitle}
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {content.services.items.map((service) => (
              <Card key={service.title} className="p-6 hover:shadow-large transition-all hover:border-primary/50 border-border">
                <div className="text-primary mb-4">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-xl font-semibold mb-2">{service.title}</h3>
                <p className="text-muted-foreground text-sm">{service.description}</p>
              </Card>
            ))}
          </div>

          <Card className="p-8 bg-primary-light/50 border-primary/30 text-center">
            <h2 className="text-2xl font-bold mb-4">Masz inny pomysł?</h2>
            <p className="text-muted-foreground mb-6">
              Jeśli potrzebujesz niestandardowego rozwiązania, napisz — wspólnie ustalimy zakres i wycenę.
            </p>
            <Button asChild className="bg-primary hover:bg-primary-dark text-primary-foreground">
              <Link to="/contact">Skontaktuj się</Link>
            </Button>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Services;
