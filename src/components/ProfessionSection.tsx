import { motion } from "framer-motion";
import { Compass, Building2 } from "lucide-react";

const specializations = [
  "Design, Construction & Operations of GEOINT Data Interoperability Centres (GIDAC)",
  "GEOINT Interpretation, Analysis & Reporting",
  "Aerial Mapping and Map Production",
  "Geographic Information Systems (GIS)",
  "Human Capacity Building in GEOINT, IMINT, OSINT & HUMINT",
  "Environmental Project Design & Management",
  "Geophysical & Environmental Impact Assessment Advisory",
  "Land Information Systems Design & Implementation",
  "Land Resources Evaluation & Development",
  "Environmental Remote Sensing",
  "Land & Coastal Project Appraisal",
  "Contaminated Land Reclamation & Landfill Design",
  "Environmental Baseline Survey, Audits & Pollution Monitoring",
];

const reslarcCompanies = [
  {
    name: "RESLARC Group",
    tagline: "Geospatial Intelligence & Environmental Services",
  },
  {
    name: "RESLARC Tiger Centre",
    tagline: "The power of Visualization tools to GEOINT",
  },
  {
    name: "RESLARC Data Lab",
    tagline: "Data As A Service",
  },
  {
    name: "RESLARC SpeedTechnologies",
    tagline: "A driver of digital transformation and innovation",
  },
  {
    name: "RESLARC Cyber-INT",
    tagline: "A trusted cybersecurity and cyber intelligence partner",
  },
  {
    name: "RESLARC Academy",
    tagline: "To develop and sustain professionalism",
  },
  {
    name: "RESLARC Global Trade",
    tagline: "A gateway for intelligent global commerce",
  },
  {
    name: "RESLARC Energy",
    tagline: "A strategic partner in energy intelligence and sustainability",
  },
  {
    name: "RESLARC BIO-ECO",
    tagline: "A leader in environmental and climate intelligence in Africa",
  },
  {
    name: "RESLARC CAST-MP",
    tagline: "Centre for Advanced Spatial Technologies & Mapping. A technical powerhouse in advanced spatial technologies",
  },
];

const ProfessionSection = () => {
  return (
    <section className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        {/* Profession & Specialization */}
        <div className="grid lg:grid-cols-2 gap-16 max-w-6xl mx-auto mb-24">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="flex items-center gap-3 mb-2">
              <Compass className="w-6 h-6 text-primary" />
              <p className="text-primary tracking-[0.15em] uppercase text-sm font-body">Profession</p>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              Geospatial & Environmental <span className="text-gradient-gold">Consultant</span>
            </h2>
            <p className="text-muted-foreground font-body text-justify leading-relaxed text-sm mb-6">
              Over 48 years of cumulative experience (1978–present) in GEOINT, Remote Sensing, GIS, Aerial Mapping, Satellite Imagery Intelligence (IMINT), Environmental Management, and Land Resources Development.
            </p>

            <h3 className="font-display text-lg font-bold text-foreground mb-4">Areas of Specialization</h3>
            <ul className="space-y-2">
              {specializations.map((s, i) => (
                <li key={i} className="text-muted-foreground font-body text-sm flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                  {s}
                </li>
              ))}
            </ul>
          </motion.div>

          {/* RESLARC Group */}
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.15 }}>
            <div className="flex items-center gap-3 mb-2">
              <Building2 className="w-6 h-6 text-primary" />
              <p className="text-primary tracking-[0.15em] uppercase text-sm font-body">Business Achievements</p>
            </div>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-4">
              The <span className="text-gradient-gold">RESLARC Group</span>
            </h2>
            <p className="text-muted-foreground font-body leading-relaxed text-justify text-sm mb-6">
              As Founder & CEO, Dr. Usman has built the RESLARC Group into a continental conglomerate spanning geospatial intelligence, energy, environmental services, and capacity building.
            </p>

            <div className="space-y-3">
              {reslarcCompanies.map((c, i) => (
                <div key={i} className="bg-card border border-border rounded-lg px-4 py-3 hover:border-primary/40 transition-colors">
                  <p className="text-foreground font-[cooper] text-sm font-medium">{c.name}</p>
                  <p className="text-muted-foreground font-body text-xs">{c.tagline}</p>
                </div>
              ))}
              <div className="bg-card border border-primary/30 rounded-lg px-4 py-3">
                <p className="text-primary font-body text-sm font-medium">
                  + Founder: Geospatial Intelligence Foundation of Nigeria (GIFON)
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default ProfessionSection;
