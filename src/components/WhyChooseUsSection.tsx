import { motion } from "framer-motion";
import { Award, Lightbulb, Gem } from "lucide-react";

const reasons = [
  {
    icon: Award,
    title: "Professionelle Stylister",
    description: "Alle medarbejdere er veluddannede og videreuddanner sig løbende på specialkurser i både ind- og udland.",
  },
  {
    icon: Lightbulb,
    title: "Moderne Teknikker",
    description: "Vi er altid på forkant med tidens mode og nyeste trends. Resultater der overgår forventningerne.",
  },
  {
    icon: Gem,
    title: "Premium Produkter",
    description: "Kun de fineste professionelle produkter rører dit hår. Kvalitet du kan mærke.",
  },
];

const WhyChooseUsSection = () => {
  return (
    <section className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-body text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4">
            Hvorfor Os
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-light text-foreground">
            Hvorfor Vælge Hair Style
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 max-w-4xl mx-auto">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.15 }}
              className="text-center"
            >
              <div className="w-16 h-16 rounded-full bg-accent flex items-center justify-center mx-auto mb-6">
                <reason.icon size={26} className="text-accent-foreground" />
              </div>
              <h3 className="font-display text-2xl font-medium text-foreground mb-3">
                {reason.title}
              </h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed">
                {reason.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUsSection;
