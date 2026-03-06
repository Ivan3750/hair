import { motion } from "framer-motion";
import { Scissors, Sparkles, Wind, CircleDot } from "lucide-react";

const services = [
  {
    icon: Scissors,
    title: "Herreklip",
    description: "Klassiske og moderne klipninger tilpasset din stil. Præcise fades, teksturer og rene linjer.",
    price: "Fra 250 kr",
  },
  {
    icon: Sparkles,
    title: "Dameklip",
    description: "Fra elegante bobs til flotte lag. Ekspert styling, der fremhæver din naturlige skønhed.",
    price: "Fra 350 kr",
  },
  {
    icon: Wind,
    title: "Styling",
    description: "Føntørring, opsætninger og styling til særlige lejligheder. Se dit bedste ud til enhver anledning.",
    price: "Fra 200 kr",
  },
  {
    icon: CircleDot,
    title: "Skægtrimning",
    description: "Skarpe linjer og skulpturerede former. Professionel pleje til den moderne gentleman.",
    price: "Fra 150 kr",
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-24 md:py-32 bg-background">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="font-body text-sm tracking-[0.3em] uppercase text-muted-foreground mb-4">
            Hvad Vi Tilbyder
          </p>
          <h2 className="font-display text-4xl md:text-5xl font-light text-foreground">
            Vores Ydelser
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group p-8 bg-card rounded-2xl border border-border hover:shadow-lg transition-all duration-500"
            >
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                <service.icon size={22} />
              </div>
              <h3 className="font-display text-2xl font-medium text-foreground mb-3">
                {service.title}
              </h3>
              <p className="font-body text-sm text-muted-foreground leading-relaxed mb-4">
                {service.description}
              </p>
              <p className="font-body text-sm font-semibold text-foreground">
                {service.price}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
