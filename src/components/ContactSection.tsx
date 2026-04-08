import { motion } from "framer-motion";
import { Mail, Globe, MapPin } from "lucide-react";

const ContactSection = () => {
  return (
    <section id="contact" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="max-w-2xl mx-auto text-center"
        >
          <p className="text-primary tracking-[0.2em] uppercase text-sm font-body mb-3">Connect</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
            Get in <span className="text-gradient-gold">Touch</span>
          </h2>
          <p className="text-muted-foreground font-body mb-10">
            For inquiries, collaborations, or speaking engagements, reach out directly.
          </p>

          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-6">
            <a
              href="mailto:draausman@gifon.org.ng"
              className="flex items-center gap-3 px-6 py-4 bg-card border border-border rounded-lg hover:border-primary/40 transition-colors"
            >
              <Mail className="w-5 h-5 text-primary" />
              <span className="text-foreground font-body text-sm">draausman@gifon.org.ng</span>
            </a>
            <a
              href="https://www.gifon.org.ng"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-6 py-4 bg-card border border-border rounded-lg hover:border-primary/40 transition-colors"
            >
              <Globe className="w-5 h-5 text-primary" />
              <span className="text-foreground font-body text-sm">www.gifon.org.ng</span>
            </a>
          </div>
          <div className="flex flex-col sm:flex-row gap-6 justify-center mb-12">
            <a
              href="mailto:contactme@draausman.net"
              className="flex items-center gap-3 px-6 py-4 bg-card border border-border rounded-lg hover:border-primary/40 transition-colors"
            >
              <Mail className="w-5 h-5 text-primary" />
              <span className="text-foreground font-body text-sm">contactme@draausman.net</span>
            </a>
            <a
              href="https://www.reslarc.ng"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 px-6 py-4 bg-card border border-border rounded-lg hover:border-primary/40 transition-colors"
            >
              <Globe className="w-5 h-5 text-primary" />
              <span className="text-foreground font-body text-sm">www.reslarc.ng</span>
            </a>
          </div>

          <div className="flex items-center justify-center gap-2 text-muted-foreground text-sm font-body">
            <MapPin className="w-4 h-4 text-primary" />
            Nigeria
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactSection;
