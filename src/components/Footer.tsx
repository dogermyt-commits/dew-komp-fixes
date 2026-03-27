import { Mail, Phone, MapPin } from "lucide-react";
import logo from "@/assets/logo.png";
import { useSiteContent } from "@/context/SiteContentContext";
const Footer = () => {
  const { content } = useSiteContent();
  return <footer className="bg-muted border-t border-border mt-20">
      <div className="container mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <img src={logo} alt={`${content.profile.name} logo`} className="w-10 h-10" />
              <span className="text-xl font-bold">{content.profile.name}</span>
            </div>
            <p className="text-muted-foreground text-sm">{content.profile.tagline}</p>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Kontakt</h3>
            <div className="space-y-2 text-sm">
              <a href={`mailto:${content.contact.email}`} className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <Mail className="w-4 h-4" />
                {content.contact.email}
              </a>
              <a href={`tel:${content.contact.phone}`} className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <Phone className="w-4 h-4" />
                {content.contact.phone}
              </a>
              <div className="flex items-center gap-2 text-muted-foreground">
                <MapPin className="w-4 h-4" />
                {content.contact.location}
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-semibold mb-4">Oferta</h3>
            <p className="text-sm text-muted-foreground">
              Portfolio, strony typu forum i opieka po wdrożeniu — wszystko w jednej, przejrzystej współpracy.
            </p>
          </div>
        </div>

        <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} {content.profile.name}. Wszelkie prawa zastrzeżone.</p>
        </div>
      </div>
    </footer>;
};
export default Footer;
