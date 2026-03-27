import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useSiteContent, SiteContent, ServiceItem, ProjectItem, PricingItem } from "@/context/SiteContentContext";

const Admin = () => {
  const { content, updateContent, resetContent } = useSiteContent();
  const [draft, setDraft] = useState<SiteContent>(content);

  useEffect(() => {
    setDraft(content);
  }, [content]);

  const handlePhotoChange = (file?: File) => {
    if (!file) {
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      setDraft((prev) => ({
        ...prev,
        profile: {
          ...prev.profile,
          photo: String(reader.result ?? ""),
        },
      }));
    };
    reader.readAsDataURL(file);
  };

  const updateServiceItem = (index: number, item: ServiceItem) => {
    const items = [...draft.services.items];
    items[index] = item;
    setDraft((prev) => ({ ...prev, services: { ...prev.services, items } }));
  };

  const updateProjectItem = (index: number, item: ProjectItem) => {
    const projects = [...draft.portfolio.projects];
    projects[index] = item;
    setDraft((prev) => ({ ...prev, portfolio: { ...prev.portfolio, projects } }));
  };

  const updatePricingItem = (index: number, item: PricingItem) => {
    const items = [...draft.pricing.items];
    items[index] = item;
    setDraft((prev) => ({ ...prev, pricing: { ...prev.pricing, items } }));
  };

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto space-y-10">
          <div className="text-center space-y-3">
            <h1 className="text-5xl font-bold">Panel admina</h1>
            <p className="text-muted-foreground">
              Edytuj treści strony i zapisuj zmiany. Dane są przechowywane lokalnie w przeglądarce.
            </p>
          </div>

          <Card className="p-8 space-y-6 shadow-medium">
            <h2 className="text-2xl font-semibold">Profil</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="name">Imię</Label>
                <Input
                  id="name"
                  value={draft.profile.name}
                  onChange={(event) =>
                    setDraft((prev) => ({ ...prev, profile: { ...prev.profile, name: event.target.value } }))
                  }
                />
              </div>
              <div>
                <Label htmlFor="role">Rola</Label>
                <Input
                  id="role"
                  value={draft.profile.role}
                  onChange={(event) =>
                    setDraft((prev) => ({ ...prev, profile: { ...prev.profile, role: event.target.value } }))
                  }
                />
              </div>
              <div>
                <Label htmlFor="age">Wiek</Label>
                <Input
                  id="age"
                  value={draft.profile.age}
                  onChange={(event) =>
                    setDraft((prev) => ({ ...prev, profile: { ...prev.profile, age: event.target.value } }))
                  }
                />
              </div>
              <div>
                <Label htmlFor="city">Miasto</Label>
                <Input
                  id="city"
                  value={draft.profile.city}
                  onChange={(event) =>
                    setDraft((prev) => ({ ...prev, profile: { ...prev.profile, city: event.target.value } }))
                  }
                />
              </div>
            </div>
            <div>
              <Label htmlFor="tagline">Opis / tagline</Label>
              <Textarea
                id="tagline"
                rows={3}
                value={draft.profile.tagline}
                onChange={(event) =>
                  setDraft((prev) => ({ ...prev, profile: { ...prev.profile, tagline: event.target.value } }))
                }
              />
            </div>
            <div className="space-y-3">
              <Label htmlFor="photo">Twoje zdjęcie</Label>
              <Input
                id="photo"
                type="file"
                accept="image/*"
                onChange={(event) => handlePhotoChange(event.target.files?.[0])}
              />
              {draft.profile.photo ? (
                <div className="flex items-center gap-4">
                  <img
                    src={draft.profile.photo}
                    alt="Podgląd zdjęcia"
                    className="w-20 h-20 rounded-full object-cover border border-border"
                  />
                  <Button
                    variant="outline"
                    onClick={() =>
                      setDraft((prev) => ({ ...prev, profile: { ...prev.profile, photo: "" } }))
                    }
                  >
                    Usuń zdjęcie
                  </Button>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">Dodaj zdjęcie, aby pojawiło się na stronie głównej.</p>
              )}
            </div>
          </Card>

          <Card className="p-8 space-y-6">
            <h2 className="text-2xl font-semibold">Sekcja hero</h2>
            <div className="space-y-4">
              <div>
                <Label htmlFor="hero-heading">Nagłówek</Label>
                <Input
                  id="hero-heading"
                  value={draft.hero.heading}
                  onChange={(event) => setDraft((prev) => ({ ...prev, hero: { ...prev.hero, heading: event.target.value } }))}
                />
              </div>
              <div>
                <Label htmlFor="hero-subheading">Opis</Label>
                <Textarea
                  id="hero-subheading"
                  rows={3}
                  value={draft.hero.subheading}
                  onChange={(event) =>
                    setDraft((prev) => ({ ...prev, hero: { ...prev.hero, subheading: event.target.value } }))
                  }
                />
              </div>
            </div>
          </Card>

          <Card className="p-8 space-y-6">
            <h2 className="text-2xl font-semibold">O mnie</h2>
            <div className="space-y-4">
              <div>
                <Label htmlFor="about-title">Nagłówek</Label>
                <Input
                  id="about-title"
                  value={draft.about.title}
                  onChange={(event) =>
                    setDraft((prev) => ({ ...prev, about: { ...prev.about, title: event.target.value } }))
                  }
                />
              </div>
              <div>
                <Label htmlFor="about-description">Opis główny</Label>
                <Textarea
                  id="about-description"
                  rows={4}
                  value={draft.about.description}
                  onChange={(event) =>
                    setDraft((prev) => ({ ...prev, about: { ...prev.about, description: event.target.value } }))
                  }
                />
              </div>
              <div>
                <Label htmlFor="about-highlight">Dodatkowe zdanie</Label>
                <Textarea
                  id="about-highlight"
                  rows={2}
                  value={draft.about.highlight}
                  onChange={(event) =>
                    setDraft((prev) => ({ ...prev, about: { ...prev.about, highlight: event.target.value } }))
                  }
                />
              </div>
            </div>
          </Card>

          <Card className="p-8 space-y-6">
            <h2 className="text-2xl font-semibold">Usługi</h2>
            <div className="space-y-4">
              <div>
                <Label htmlFor="services-title">Nagłówek</Label>
                <Input
                  id="services-title"
                  value={draft.services.title}
                  onChange={(event) =>
                    setDraft((prev) => ({ ...prev, services: { ...prev.services, title: event.target.value } }))
                  }
                />
              </div>
              <div>
                <Label htmlFor="services-subtitle">Opis</Label>
                <Textarea
                  id="services-subtitle"
                  rows={2}
                  value={draft.services.subtitle}
                  onChange={(event) =>
                    setDraft((prev) => ({ ...prev, services: { ...prev.services, subtitle: event.target.value } }))
                  }
                />
              </div>
              <div className="space-y-4">
                {draft.services.items.map((item, index) => (
                  <Card key={`${item.title}-${index}`} className="p-4 border border-border">
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label>Tytuł</Label>
                        <Input
                          value={item.title}
                          onChange={(event) => updateServiceItem(index, { ...item, title: event.target.value })}
                        />
                      </div>
                      <div>
                        <Label>Opis</Label>
                        <Input
                          value={item.description}
                          onChange={(event) => updateServiceItem(index, { ...item, description: event.target.value })}
                        />
                      </div>
                    </div>
                    <div className="mt-3">
                      <Button
                        variant="ghost"
                        className="text-destructive"
                        onClick={() =>
                          setDraft((prev) => ({
                            ...prev,
                            services: {
                              ...prev.services,
                              items: prev.services.items.filter((_, itemIndex) => itemIndex !== index),
                            },
                          }))
                        }
                      >
                        Usuń usługę
                      </Button>
                    </div>
                  </Card>
                ))}
                <Button
                  variant="outline"
                  onClick={() =>
                    setDraft((prev) => ({
                      ...prev,
                      services: {
                        ...prev.services,
                        items: [...prev.services.items, { title: "Nowa usługa", description: "Opis usługi" }],
                      },
                    }))
                  }
                >
                  Dodaj usługę
                </Button>
              </div>
            </div>
          </Card>

          <Card className="p-8 space-y-6">
            <h2 className="text-2xl font-semibold">Portfolio</h2>
            <div className="space-y-4">
              <div>
                <Label htmlFor="portfolio-title">Nagłówek</Label>
                <Input
                  id="portfolio-title"
                  value={draft.portfolio.title}
                  onChange={(event) =>
                    setDraft((prev) => ({ ...prev, portfolio: { ...prev.portfolio, title: event.target.value } }))
                  }
                />
              </div>
              <div>
                <Label htmlFor="portfolio-subtitle">Opis</Label>
                <Textarea
                  id="portfolio-subtitle"
                  rows={2}
                  value={draft.portfolio.subtitle}
                  onChange={(event) =>
                    setDraft((prev) => ({ ...prev, portfolio: { ...prev.portfolio, subtitle: event.target.value } }))
                  }
                />
              </div>
              {draft.portfolio.projects.map((project, index) => (
                <Card key={`${project.title}-${index}`} className="p-4 border border-border">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label>Tytuł</Label>
                      <Input
                        value={project.title}
                        onChange={(event) => updateProjectItem(index, { ...project, title: event.target.value })}
                      />
                    </div>
                    <div>
                      <Label>Opis</Label>
                      <Input
                        value={project.description}
                        onChange={(event) =>
                          updateProjectItem(index, { ...project, description: event.target.value })
                        }
                      />
                    </div>
                  </div>
                  <div className="mt-3">
                    <Label>Link</Label>
                    <Input
                      value={project.link}
                      onChange={(event) => updateProjectItem(index, { ...project, link: event.target.value })}
                    />
                  </div>
                  <div className="mt-3">
                    <Button
                      variant="ghost"
                      className="text-destructive"
                      onClick={() =>
                        setDraft((prev) => ({
                          ...prev,
                          portfolio: {
                            ...prev.portfolio,
                            projects: prev.portfolio.projects.filter((_, itemIndex) => itemIndex !== index),
                          },
                        }))
                      }
                    >
                      Usuń projekt
                    </Button>
                  </div>
                </Card>
              ))}
              <Button
                variant="outline"
                onClick={() =>
                  setDraft((prev) => ({
                    ...prev,
                    portfolio: {
                      ...prev.portfolio,
                      projects: [
                        ...prev.portfolio.projects,
                        { title: "Nowy projekt", description: "Opis projektu", link: "https://" },
                      ],
                    },
                  }))
                }
              >
                Dodaj projekt
              </Button>
            </div>
          </Card>

          <Card className="p-8 space-y-6">
            <h2 className="text-2xl font-semibold">Cennik</h2>
            {draft.pricing.items.map((item, index) => (
              <Card key={`${item.title}-${index}`} className="p-4 border border-border">
                <div className="grid md:grid-cols-3 gap-4">
                  <div>
                    <Label>Pakiet</Label>
                    <Input
                      value={item.title}
                      onChange={(event) => updatePricingItem(index, { ...item, title: event.target.value })}
                    />
                  </div>
                  <div>
                    <Label>Opis</Label>
                    <Input
                      value={item.description}
                      onChange={(event) => updatePricingItem(index, { ...item, description: event.target.value })}
                    />
                  </div>
                  <div>
                    <Label>Cena</Label>
                    <Input
                      value={item.price}
                      onChange={(event) => updatePricingItem(index, { ...item, price: event.target.value })}
                    />
                  </div>
                </div>
                <div className="mt-3">
                  <Button
                    variant="ghost"
                    className="text-destructive"
                    onClick={() =>
                      setDraft((prev) => ({
                        ...prev,
                        pricing: {
                          ...prev.pricing,
                          items: prev.pricing.items.filter((_, itemIndex) => itemIndex !== index),
                        },
                      }))
                    }
                  >
                    Usuń pakiet
                  </Button>
                </div>
              </Card>
            ))}
            <Button
              variant="outline"
              onClick={() =>
                setDraft((prev) => ({
                  ...prev,
                  pricing: {
                    ...prev.pricing,
                    items: [
                      ...prev.pricing.items,
                      { title: "Nowa pozycja", description: "Opis pakietu", price: "od 0 zł" },
                    ],
                  },
                }))
              }
            >
              Dodaj pozycję
            </Button>
          </Card>

          <Card className="p-8 space-y-6">
            <h2 className="text-2xl font-semibold">Kontakt</h2>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="contact-email">Email</Label>
                <Input
                  id="contact-email"
                  value={draft.contact.email}
                  onChange={(event) =>
                    setDraft((prev) => ({ ...prev, contact: { ...prev.contact, email: event.target.value } }))
                  }
                />
              </div>
              <div>
                <Label htmlFor="contact-phone">Telefon</Label>
                <Input
                  id="contact-phone"
                  value={draft.contact.phone}
                  onChange={(event) =>
                    setDraft((prev) => ({ ...prev, contact: { ...prev.contact, phone: event.target.value } }))
                  }
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="contact-location">Lokalizacja</Label>
                <Input
                  id="contact-location"
                  value={draft.contact.location}
                  onChange={(event) =>
                    setDraft((prev) => ({ ...prev, contact: { ...prev.contact, location: event.target.value } }))
                  }
                />
              </div>
              <div className="md:col-span-2">
                <Label htmlFor="contact-subtitle">Opis kontaktu</Label>
                <Textarea
                  id="contact-subtitle"
                  rows={2}
                  value={draft.contact.subtitle}
                  onChange={(event) =>
                    setDraft((prev) => ({ ...prev, contact: { ...prev.contact, subtitle: event.target.value } }))
                  }
                />
              </div>
            </div>
          </Card>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" onClick={() => updateContent(draft)}>
              Zapisz zmiany
            </Button>
            <Button variant="outline" size="lg" onClick={resetContent}>
              Przywróć domyślne
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Admin;
