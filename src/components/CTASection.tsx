import { motion } from "framer-motion";

const CTASection = () => {
  return (
    <section id="cta" className="py-24 md:py-32 bg-primary">
      <div className="container mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="font-display text-4xl md:text-6xl font-light text-primary-foreground mb-6">
            Klar til en Ny Stil?
          </h2>
          <p className="font-body text-lg text-primary-foreground/70 mb-10 max-w-md mx-auto">
            Book din tid i dag og lad vores professionelle stylister forvandle dit look.
          </p>
          <a
            href="https://salonbook.one/?hairstyle.horsens"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block px-10 py-4 bg-primary-foreground text-foreground font-body text-sm tracking-widest uppercase rounded-full hover:scale-105 transition-transform duration-300"
          >
            Book Din Tid
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default CTASection;
