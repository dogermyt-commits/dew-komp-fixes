import { Card } from "@/components/ui/card";
import { CheckCircle, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import { useSiteContent } from "@/context/SiteContentContext";

const Pricing = () => {
  const { content } = useSiteContent();

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-5xl font-bold mb-6 text-center">{content.pricing.title}</h1>
          <p className="text-xl text-muted-foreground text-center mb-12">{content.pricing.subtitle}</p>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {content.pricing.items.map((item) => (
              <Card
                key={item.title}
                className={`p-6 hover:shadow-large transition-all ${
                  item.featured ? "border-primary shadow-medium md:col-span-2" : "border-border"
                }`}
              >
                <div className="flex items-start gap-3 mb-4">
                  <CheckCircle className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground text-sm mb-3">{item.description}</p>
                    <p className="text-3xl font-bold text-primary">{item.price}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>

          <Card className="p-8 bg-muted border-border text-center">
            <Mail className="w-12 h-12 text-primary mx-auto mb-4" />
            <h2 className="text-2xl font-bold mb-4">Potrzebujesz indywidualnej wyceny?</h2>
            <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
              Opisz swój projekt, a przygotuję propozycję dopasowaną do Twojego budżetu i potrzeb.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" className="bg-primary hover:bg-primary-dark">
                <Link to="/contact">Napisz do mnie</Link>
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Pricing;
