import { motion } from "framer-motion";

const milestones = [
  {
    year: "1995",
    title: "RESLARC Founded",
    description:
      "Founded RESLARC (Remote Sensing and Land Resources Consultants) at a time when geospatial sciences were virtually unknown in mainstream Nigerian discourse.",
  },
  {
    year: "Late 1990s–2000s",
    title: "The Building Years",
    description:
      "Trained a cadre of analysts in mapping, GIS, and remote sensing. Built partnerships with universities and government agencies. Established RESLARC Academy to nurture young talents.",
  },
  {
    year: "2010s",
    title: "Continental Vision Emerges",
    description:
      "Expanded advocacy from national to continental scope — speaking about Africa's place in the global geointelligence landscape. Papers and lectures carried the refrain: 'Geography is destiny.'",
  },
  {
    year: "2020s",
    title: "GIFON Established",
    description:
      "Championed the creation of the Geospatial Intelligence Foundation of Nigeria (GIFON) — Nigeria's first dedicated platform to institutionalize GEOINT, uniting government, military, academia, and industry.",
  },
  {
    year: "Present",
    title: "Global Stage",
    description:
      "Nigeria participates meaningfully in UN-GGIM discussions and DGI conferences. African partners look to Nigeria as a leader in the emerging GEOINT sector.",
  },
];

const TimelineSection = () => {
  return (
    <section id="journey" className="py-24 relative">
      <div className="absolute inset-0 geo-grid opacity-10" />
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-primary tracking-[0.2em] uppercase text-sm font-body mb-3">The Quest</p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            A <span className="text-gradient-gold">Three-Decade</span> Journey
          </h2>
        </motion.div>

        <div className="relative max-w-4xl mx-auto">
          {/* Vertical line */}
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/0 via-primary/50 to-primary/0" />

          {milestones.map((m, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className={`relative flex flex-col md:flex-row items-start mb-12 ${
                i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
              }`}
            >
              {/* Dot */}
              <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-primary glow-gold z-10 mt-2" />

              {/* Content */}
              <div
                className={`ml-12 md:ml-0 md:w-[calc(50%-2rem)] ${
                  i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"
                }`}
              >
                <span className="text-primary font-display text-lg font-semibold">{m.year}</span>
                <h3 className="font-display text-xl font-bold text-foreground mt-1 mb-2">{m.title}</h3>
                <p className="text-muted-foreground font-body leading-relaxed text-sm">{m.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TimelineSection;
