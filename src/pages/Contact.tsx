import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, Phone, MapPin } from "lucide-react";
import { useState } from "react";
import { toast } from "@/hooks/use-toast";
import { SuccessToast } from "@/components/ui/success-toast";
import { playSuccessSound } from "@/utils/successSound";
import { useSiteContent } from "@/context/SiteContentContext";

const Contact = () => {
  const { content } = useSiteContent();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
    honeypot: "", // Pole antyspamowe
  });
  

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: "Błąd",
        description: "Proszę wypełnić wszystkie wymagane pola",
        variant: "destructive",
      });
      return;
    }

    playSuccessSound();
    toast({
      description: (
        <SuccessToast 
          title="Wiadomość wysłana!" 
          description="Dziękuję za kontakt. Odezwiem się najszybciej jak to możliwe." 
        />
      ),
    });

    setFormData({
      name: "",
      email: "",
      phone: "",
      message: "",
      honeypot: "",
    });
  };
  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <h1 className="text-5xl font-bold mb-6 text-center">{content.contact.title}</h1>
          <p className="text-xl text-muted-foreground text-center mb-12">
            {content.contact.subtitle}
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {/* Contact Info */}
            <div className="space-y-6">
              <Card className="p-6 border-border">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary-light rounded-lg">
                    <Mail className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Email</h3>
                    <a
                      href={`mailto:${content.contact.email}`}
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      {content.contact.email}
                    </a>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-border">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary-light rounded-lg">
                    <Phone className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Telefon</h3>
                    <a
                      href={`tel:${content.contact.phone}`}
                      className="text-muted-foreground hover:text-primary transition-colors"
                    >
                      {content.contact.phone}
                    </a>
                  </div>
                </div>
              </Card>

              <Card className="p-6 border-border">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-primary-light rounded-lg">
                    <MapPin className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Lokalizacja</h3>
                    <p className="text-muted-foreground">{content.contact.location}</p>
                  </div>
                </div>
              </Card>
            </div>

            {/* Contact Form */}
            <Card className="p-6 border-border shadow-medium">
              <h2 className="text-2xl font-semibold mb-6">Formularz kontaktowy</h2>
              <p className="text-sm text-muted-foreground mb-4">{content.contact.formIntro}</p>
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Honeypot - ukryte pole antyspamowe */}
                <div className="absolute -left-[9999px]" aria-hidden="true">
                  <Input
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.honeypot}
                    onChange={(e) => setFormData({ ...formData, honeypot: e.target.value })}
                  />
                </div>
                
                <div>
                  <Label htmlFor="name">Imię i nazwisko *</Label>
                  <Input
                    id="name"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Jan Kowalski"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="email">Email *</Label>
                  <Input
                    id="email"
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="jan@example.com"
                    required
                  />
                </div>

                <div>
                  <Label htmlFor="phone">Telefon</Label>
                  <Input
                    id="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    placeholder="+48 123 456 789"
                  />
                </div>

                <div>
                  <Label htmlFor="message">Wiadomość *</Label>
                  <Textarea
                    id="message"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Opisz, czym możemy Ci pomóc..."
                    rows={5}
                    required
                  />
                </div>

                <div className="flex items-start gap-2 text-xs text-muted-foreground bg-muted p-3 rounded-md">
                  <input type="checkbox" required className="mt-0.5" />
                  <label>
                    Wyrażam zgodę na przetwarzanie moich danych osobowych zgodnie z{" "}
                    polityką prywatności. Administrator danych: {content.profile.name},{" "}
                    {content.contact.email}
                  </label>
                </div>

                <Button 
                  type="submit" 
                  className="w-full bg-primary hover:bg-primary-dark"
                >
                  Wyślij wiadomość
                </Button>
              </form>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
