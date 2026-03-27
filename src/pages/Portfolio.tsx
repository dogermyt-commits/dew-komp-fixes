import { Card } from "@/components/ui/card";
import { ArrowUpRight } from "lucide-react";
import { useSiteContent } from "@/context/SiteContentContext";

const Portfolio = () => {
  const { content } = useSiteContent();

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <h1 className="text-5xl font-bold mb-6 text-center">{content.portfolio.title}</h1>
          <p className="text-xl text-muted-foreground text-center mb-12">{content.portfolio.subtitle}</p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {content.portfolio.projects.map((item) => (
              <Card key={item.title} className="p-6 border-border hover:shadow-large transition-all">
                <h3 className="font-semibold text-lg mb-2">{item.title}</h3>
                <p className="text-muted-foreground text-sm mb-4">{item.description}</p>
                <a
                  href={item.link}
                  className="inline-flex items-center gap-2 text-primary hover:underline text-sm"
                >
                  Zobacz projekt <ArrowUpRight className="w-4 h-4" />
                </a>
              </Card>
            ))}
          </div>

          <Card className="mt-12 p-8 bg-primary-light/50 border-primary/30 text-center">
            <h2 className="text-2xl font-bold mb-4">Masz projekt, który mam dodać?</h2>
            <p className="text-muted-foreground mb-6">
              Dodaj link do realizacji w panelu admina, aby natychmiast pojawił się na stronie.
            </p>
            <a
              href="/admin"
              className="inline-block bg-primary text-primary-foreground px-6 py-3 rounded-lg font-semibold hover:bg-primary-dark transition-colors shadow-medium"
            >
              Przejdź do panelu admina
            </a>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Portfolio;
