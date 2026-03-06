import { motion } from "framer-motion";
import { Clock, MapPin, Phone } from "lucide-react";

const hours = [
  { day: "Mandag", time: "8:00 – 17:00" },
  { day: "Tirsdag", time: "8:00 – 16:00" },
  { day: "Onsdag", time: "9:00 – 19:00" },
  { day: "Torsdag", time: "9:00 – 17:00" },
  { day: "Fredag", time: "8:00 – 18:00" },
  { day: "Lørdag", time: "8:00 – 12:00" },
  { day: "Søndag", time: "Lukket" },
];

const AboutSection = () => {
  return (
    <section className="py-24 md:py-32 bg-secondary">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 max-w-5xl mx-auto items-start">
          {/* Om Os */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <p className="font-body text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4">
              Velkommen
            </p>
            <h2 className="font-display text-4xl md:text-5xl font-light text-foreground mb-6">
              Om Hair Style
            </h2>
            <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">
              Salon Hair Style blev åbnet i 1989, og vi driver en eksklusiv, moderne og moderigtig salon, der hele tiden er på forkant med tidens mode og nyeste trends.
            </p>
            <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">
              Alle medarbejdere er veluddannede og videreuddanner sig løbende på specialkurser i både ind- og udland. For Hair Style er det et meget vigtigt parameter hele tiden at udvikle personalet.
            </p>
            <p className="font-body text-sm text-muted-foreground leading-relaxed mb-6">
              Vi sætter alle en ære i at yde individuel og personlig rådgivning, og give os tid til at drøfte og studere nye frisurer med vores kunder. Vi er til for alle — damer, herrer, teenagere og børn.
            </p>
            <div className="flex flex-col gap-2 font-body text-sm text-muted-foreground">
              <div className="flex items-center gap-2">
                <MapPin size={16} className="text-foreground" />
                <span>Svanes Have 1 G, 8700 Horsens</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={16} className="text-foreground" />
                <span>75 60 13 00</span>
              </div>
            </div>
          </motion.div>

          {/* Åbningstider */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="bg-background p-8 md:p-10 rounded-2xl border border-border">
              <div className="flex items-center gap-3 mb-6">
                <Clock size={22} className="text-foreground" />
                <h3 className="font-display text-2xl font-medium text-foreground">
                  Åbningstider
                </h3>
              </div>
              <div className="space-y-3">
                {hours.map((h) => (
                  <div
                    key={h.day}
                    className="flex justify-between font-body text-sm border-b border-border pb-3 last:border-0 last:pb-0"
                  >
                    <span className="text-foreground font-medium">{h.day}</span>
                    <span className={h.time === "Lukket" ? "text-destructive" : "text-muted-foreground"}>
                      {h.time}
                    </span>
                  </div>
                ))}
              </div>
              <p className="font-body text-xs text-muted-foreground mt-4 italic">
                * Onsdagens åbningstider kan variere mellem 9:00 – 10:00. Fredagens åbningstider kan variere mellem 8:00 – 9:00.
              </p>
              <p className="font-body text-xs text-muted-foreground mt-2">
                Ved udeblivelse af aftale opkræves 50% af behandlingens pris.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
