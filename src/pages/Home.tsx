import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowUpRight, CheckCircle } from "lucide-react";
import { Link } from "react-router-dom";
import heroBg from "@/assets/hero-bg.jpg";
import { ParticlesBackground } from "@/components/ParticlesBackground";
import { useScrollAnimation } from "@/hooks/use-scroll-animation";
import { useSiteContent } from "@/context/SiteContentContext";

const Home = () => {
  const { content } = useSiteContent();
  const servicesSection = useScrollAnimation();
  const portfolioSection = useScrollAnimation();
  const pricingSection = useScrollAnimation();
  const contactSection = useScrollAnimation();

  return (
    <div>
      <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden">
        <ParticlesBackground />
        <div className="absolute inset-0 z-0">
          <img src={heroBg} alt="Hero background" className="w-full h-full object-cover opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-br from-background via-background/95 to-primary-light/20" />
        </div>

        <div className="container mx-auto px-4 z-10">
          <div className="grid lg:grid-cols-[1.1fr,0.9fr] gap-12 items-center">
            <div>
              <p className="text-primary font-semibold mb-3">
                {content.profile.name} · {content.profile.role}
              </p>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-primary bg-clip-text text-transparent">
                {content.hero.heading}
              </h1>
              <p className="text-lg text-muted-foreground mb-6 max-w-2xl">
                {content.hero.subheading}
              </p>
              <p className="text-base text-muted-foreground mb-8">
                {content.profile.name}, {content.profile.age} lat, {content.profile.city}
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-primary hover:bg-primary-dark text-primary-foreground shadow-medium">
                  <Link to="/portfolio">{content.hero.ctaPrimary}</Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="border-primary text-primary hover:bg-primary-light">
                  <Link to="/contact">{content.hero.ctaSecondary}</Link>
                </Button>
              </div>
            </div>
            <div className="flex justify-center lg:justify-end">
              <div className="relative">
                <div className="absolute -inset-4 rounded-3xl bg-primary/10 blur-2xl" />
                <div className="relative bg-card border border-border rounded-3xl p-6 shadow-large text-center">
                  {content.profile.photo ? (
                    <img
                      src={content.profile.photo}
                      alt={content.profile.name}
                      className="w-40 h-40 rounded-full object-cover mx-auto mb-4 border border-border"
                    />
                  ) : (
                    <div className="w-40 h-40 rounded-full bg-muted flex items-center justify-center mx-auto mb-4 text-sm text-muted-foreground">
                      Dodaj zdjęcie w panelu admina
                    </div>
                  )}
                  <h2 className="text-2xl font-semibold">{content.profile.name}</h2>
                  <p className="text-sm text-muted-foreground mb-3">{content.profile.role}</p>
                  <p className="text-sm text-muted-foreground">{content.profile.tagline}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        ref={servicesSection.ref}
        className={`py-20 bg-muted/40 transition-all duration-700 ${
          servicesSection.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">{content.services.title}</h2>
            <p className="text-lg text-muted-foreground">{content.services.subtitle}</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {content.services.items.map((item) => (
              <Card key={item.title} className="p-6 hover:shadow-large transition-all border-border bg-card">
                <CheckCircle className="w-6 h-6 text-primary mb-4" />
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section
        ref={portfolioSection.ref}
        className={`py-20 transition-all duration-700 ${
          portfolioSection.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-12">
            <div>
              <h2 className="text-4xl font-bold mb-3">{content.portfolio.title}</h2>
              <p className="text-muted-foreground max-w-2xl">{content.portfolio.subtitle}</p>
            </div>
            <Button asChild variant="outline">
              <Link to="/portfolio" className="inline-flex items-center gap-2">
                Zobacz więcej <ArrowUpRight className="w-4 h-4" />
              </Link>
            </Button>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {content.portfolio.projects.slice(0, 3).map((project) => (
              <Card key={project.title} className="p-6 border-border hover:shadow-large transition-all">
                <h3 className="text-lg font-semibold mb-2">{project.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{project.description}</p>
                <a
                  href={project.link}
                  className="text-primary hover:underline inline-flex items-center gap-2 text-sm"
                >
                  Zobacz realizację <ArrowUpRight className="w-4 h-4" />
                </a>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section
        ref={pricingSection.ref}
        className={`py-20 bg-muted/30 transition-all duration-700 ${
          pricingSection.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4">{content.pricing.title}</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            {content.pricing.subtitle}
          </p>
          <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {content.pricing.items.map((item) => (
              <Card
                key={item.title}
                className={`p-6 border-border hover:shadow-large transition-all ${
                  item.featured ? "border-primary shadow-medium" : ""
                }`}
              >
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground mb-4">{item.description}</p>
                <p className="text-2xl font-bold text-primary">{item.price}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section
        ref={contactSection.ref}
        className={`py-20 bg-gradient-primary text-primary-foreground transition-all duration-700 ${
          contactSection.isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold mb-4">Masz pomysł na stronę?</h2>
          <p className="text-lg mb-8 opacity-90 max-w-2xl mx-auto">
            Wspólnie ustalimy zakres prac i wybierzemy najlepsze rozwiązanie dla Twojej marki.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary" className="bg-background text-primary hover:bg-background/90">
              <Link to="/contact">Napisz do mnie</Link>
            </Button>
            <Button asChild size="lg" variant="secondary" className="bg-background/90 text-primary hover:bg-background">
              <a href={`tel:${content.contact.phone}`}>Zadzwoń</a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
