import { Card } from "@/components/ui/card";
import { Heart, Sparkles, Users } from "lucide-react";
import { useSiteContent } from "@/context/SiteContentContext";

const About = () => {
  const { content } = useSiteContent();

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-5xl font-bold mb-6 text-center">{content.about.title}</h1>
          <p className="text-xl text-muted-foreground text-center mb-12">
            {content.profile.name} · {content.profile.city}
          </p>

          <div className="grid md:grid-cols-[0.9fr,1.1fr] gap-10 items-center mb-12">
            <Card className="p-6 shadow-medium border-border text-center">
              {content.profile.photo ? (
                <img
                  src={content.profile.photo}
                  alt={content.profile.name}
                  className="w-40 h-40 rounded-full object-cover mx-auto mb-4 border border-border"
                />
              ) : (
                <div className="w-40 h-40 rounded-full bg-muted mx-auto mb-4 flex items-center justify-center text-sm text-muted-foreground">
                  Brak zdjęcia
                </div>
              )}
              <h2 className="text-2xl font-semibold">{content.profile.name}</h2>
              <p className="text-sm text-muted-foreground">{content.profile.role}</p>
            </Card>

            <Card className="p-8 shadow-medium border-border">
              <p className="text-lg leading-relaxed mb-4">{content.about.description}</p>
              <p className="text-lg font-semibold text-primary">{content.about.highlight}</p>
            </Card>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            <Card className="p-6 text-center hover:shadow-large transition-shadow">
              <div className="flex justify-center mb-4">
                <Heart className="w-12 h-12 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Empatia i zrozumienie</h3>
              <p className="text-muted-foreground text-sm">
                Słucham Twoich potrzeb, aby stworzyć stronę, która naprawdę odpowiada na oczekiwania.
              </p>
            </Card>

            <Card className="p-6 text-center hover:shadow-large transition-shadow">
              <div className="flex justify-center mb-4">
                <Sparkles className="w-12 h-12 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Nowoczesny styl</h3>
              <p className="text-muted-foreground text-sm">
                Stawiam na przejrzystość, dobre CTA i płynne animacje, które robią wrażenie.
              </p>
            </Card>

            <Card className="p-6 text-center hover:shadow-large transition-shadow">
              <div className="flex justify-center mb-4">
                <Users className="w-12 h-12 text-primary" />
              </div>
              <h3 className="font-semibold text-lg mb-2">Klient na pierwszym miejscu</h3>
              <p className="text-muted-foreground text-sm">
                Dla mnie najważniejszy jest klient — dlatego oferuję niskie ceny i jasne zasady współpracy.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
