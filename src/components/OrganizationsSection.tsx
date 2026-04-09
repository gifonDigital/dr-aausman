import { motion } from "framer-motion"
import { Globe, GraduationCap, Shield } from "lucide-react"

const orgs = [
  {
    icon: "/submark.svg",
    name: "RESLARC Group",
    role: "Founder/CEO",
    description:
      "Remote Sensing and Land Resources Consultants: a pioneer geospatial company founded in 1995. RESLARC introduced geospatial applications in defense, agriculture, environmental monitoring, and beyond. Home to RESLARC Academy, training the next generation of analysts.",
    link: "https://www.reslarc.ng",
  },
  {
    icon: "/gifon.png",
    name: "GIFON",
    role: "Founder & Chair, Board of Trustees",
    description:
      'Geospatial Intelligence Foundation of Nigeria: Nigeria\'s first dedicated platform to institutionalize GEOINT. Bringing together government, military, academia, industry, and international partners under the mission: "Mapping the Future. Empowering the Nation."',
    link: "https://www.gifon.org.ng",
  },
]

const pillars = [
  {
    icon: Shield,
    title: "National Security",
    items: [
      "Counter-terrorism & insurgency",
      "Border management",
      "Maritime domain awareness",
      "Critical infrastructure protection",
    ],
  },
  {
    icon: Globe,
    title: "Development",
    items: [
      "Precision agriculture",
      "Urban planning & smart cities",
      "Disaster preparedness",
      "Public health mapping",
    ],
  },
  {
    icon: GraduationCap,
    title: "Capacity Building",
    items: [
      "GEOINT curricula in universities",
      "Mentoring next-generation analysts",
      "Research partnerships",
      "Communities of practice",
    ],
  },
]

const OrganizationsSection = () => {
  return (
    <section id="organizations" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        {/* Organizations */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          {/* <p className="text-primary tracking-[0.2em] uppercase text-sm font-body mb-3">Organizations</p> */}
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            Building <span className="text-gradient-gold">Institutions</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-24">
          {orgs.map((org, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              className="bg-card border border-border rounded-lg p-8 hover:border-primary/40 transition-colors"
            >
              {org.icon && (
                <img
                  src={org.icon}
                  alt=""
                  className="w-10 h-10 text-primary mb-4"
                />
              )}
              <h3 className="font-[cooper] text-2xl font-bold text-foreground mb-1">
                {org.name}
              </h3>
              <p className="text-primary text-sm font-body mb-4">{org.role}</p>
              <p className="text-muted-foreground font-body leading-relaxed text-sm">
                {org.description}
              </p>
              {org.link && (
                <a
                  href={org.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 mt-4 text-primary text-sm font-body hover:underline"
                >
                  Visit Website →
                </a>
              )}
            </motion.div>
          ))}
        </div>

        {/* Vision Pillars */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <p className="text-primary tracking-[0.2em] uppercase text-sm font-body mb-3">
            The Vision
          </p>
          <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground">
            GEOINT for{" "}
            <span className="text-gradient-gold">Transformation</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {pillars.map((p, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="bg-card border border-border rounded-lg p-6 hover:border-primary/40 transition-colors"
            >
              <p.icon className="w-8 h-8 text-primary mb-4" />
              <h3 className="font-display text-lg font-bold text-foreground mb-4">
                {p.title}
              </h3>
              <ul className="space-y-2">
                {p.items.map((item, j) => (
                  <li
                    key={j}
                    className="text-muted-foreground font-body text-sm flex items-start gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default OrganizationsSection
