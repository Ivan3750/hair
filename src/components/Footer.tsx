import { Instagram, Facebook, Mail, Phone, MapPin, Clock } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-foreground text-primary-foreground py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="font-display text-3xl font-light mb-4">Hair Style</h3>
            <p className="font-body text-sm text-primary-foreground/60 leading-relaxed">
              Salon Hair Style blev åbnet i 1989. Vi driver en eksklusiv, moderne og moderigtig salon i hjertet af Horsens.
            </p>
          </div>

          {/* Åbningstider */}
          <div>
            <h4 className="font-body text-sm tracking-[0.2em] uppercase mb-4 text-primary-foreground/80">
              Åbningstider
            </h4>
            <div className="font-body text-sm text-primary-foreground/60 space-y-2">
              <div className="flex items-center gap-2">
                <Clock size={14} />
                <span>Man: 8:00 – 17:00</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={14} />
                <span>Tir: 8:00 – 16:00</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={14} />
                <span>Ons: 9:00 – 19:00</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={14} />
                <span>Tor: 9:00 – 17:00</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={14} />
                <span>Fre: 8:00 – 18:00</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={14} />
                <span>Lør: 8:00 – 12:00</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={14} />
                <span>Søn: Lukket</span>
              </div>
            </div>
          </div>

          {/* Kontakt */}
          <div>
            <h4 className="font-body text-sm tracking-[0.2em] uppercase mb-4 text-primary-foreground/80">
              Kontakt
            </h4>
            <div className="font-body text-sm text-primary-foreground/60 space-y-2">
              <div className="flex items-center gap-2">
                <MapPin size={14} />
                <span>Svanes Have 1 G, 8700 Horsens</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} />
                <span>75 60 13 00</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail size={14} />
                <span>info@hairstyle-horsens.dk</span>
              </div>
              <div className="flex gap-4 mt-4">
                <a href="https://www.facebook.com/135773359966238" target="_blank" rel="noopener noreferrer" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors" aria-label="Facebook">
                  <Facebook size={20} />
                </a>
                <a href="#" className="text-primary-foreground/60 hover:text-primary-foreground transition-colors" aria-label="Instagram">
                  <Instagram size={20} />
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-primary-foreground/10 pt-8 text-center">
          <p className="font-body text-xs text-primary-foreground/40">
            © {new Date().getFullYear()} Hair Style Horsens. Alle rettigheder forbeholdes.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
