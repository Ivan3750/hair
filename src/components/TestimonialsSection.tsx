import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Mette L.",
    text: "Fantastisk oplevelse! Min nye frisure er præcis, hvad jeg ønskede. Professionel service fra start til slut.",
    rating: 5,
  },
  {
    name: "Jonas K.",
    text: "Den bedste klipning jeg nogensinde har fået. Opmærksomheden på detaljer er utrolig. Min faste salon fremover.",
    rating: 5,
  },
  {
    name: "Sofie M.",
    text: "Dejlig atmosfære og dygtige frisører. Altid en god oplevelse at komme her. Kan varmt anbefales!",
    rating: 5,
  },
];

const TestimonialsSection = () => {
  return (
    <section className="py-24 md:py-32 bg-secondary">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-body text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4">
            Anmeldelser
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-light text-foreground">
            Hvad Vores Kunder Siger
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="bg-background p-8 rounded-2xl border border-border"
            >
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} size={16} className="fill-gold text-gold" />
                ))}
              </div>
              <p className="font-body text-sm text-muted-foreground leading-relaxed mb-6 italic">
                "{t.text}"
              </p>
              <p className="font-body text-sm font-semibold text-foreground">
                {t.name}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
