import { AnimatePresence, motion } from "framer-motion"
import { useState } from "react"
import { ArrowRight, ArrowUpRight, X } from "lucide-react"
import { Link } from "react-router-dom"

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
]

const TimelineSection = () => {
  // Inside your component:
  const [isModalOpen, setIsModalOpen] = useState(false)

  // For a general click event
  const toggleModal = (
    e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>,
  ) => {
    e.preventDefault()
    setIsModalOpen(!isModalOpen)
  }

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
          <p className="text-primary tracking-[0.2em] uppercase text-sm font-body mb-3">
            The Quest
          </p>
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
                <span className="text-primary font-display text-lg font-semibold">
                  {m.year}
                </span>
                <h3 className="font-display text-xl font-bold text-foreground mt-1 mb-2">
                  {m.title}
                </h3>
                <p className="text-muted-foreground font-body leading-relaxed text-sm">
                  {m.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="relative max-w-4xl mx-auto flex justify-center">
          <button
            onClick={toggleModal}
            className="px-8 py-3 group inline-flex items-center bg-primary text-primary-foreground font-body font-semibold tracking-wide rounded transition-all hover:shadow-[var(--shadow-gold)] hover:scale-105"
          >
            Read The Origin of the Quest
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        </div>
        <div className="relative max-w-4xl mx-auto flex pt-6 justify-center">
          <Link
            to="/thequest"
            className="px-8 py-3 group inline-flex items-center bg-primary text-primary-foreground font-body font-semibold tracking-wide rounded transition-all hover:shadow-[var(--shadow-gold)] hover:scale-105"
          >
            Read The Quest
            <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
      {/* modal */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsModalOpen(false)}
              className="absolute inset-0 bg-black/80 backdrop-blur-sm"
            />

            {/* Modal Content */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-primary/40 border border-primary w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-2xl custom-scrollbar"
            >
              {/* Close Button */}
              <button
                onClick={() => setIsModalOpen(false)}
                className="absolute top-4 right-4 text-gray-400 hover:text-white p-2 transition-colors"
              >
                <X className="w-6 h-6" />
              </button>

              <div className="p-8 md:p-12">
                <div className="font-bold text-3xl font-serif text-gray-100 mb-6 pb-4 border-b border-primary">
                  The Quest :{" "}
                  <span className="text-2xl font-light italic">
                    One Man’s Journey. A Nation’s Awakening.
                  </span>
                </div>

                <blockquote className="text-base max-w-2xl mx-auto text-center text-gray-200 font-serif leading-relaxed mb-8 italic">
                  “There comes a defining moment in the life of a nation, when
                  silence carries a cost, when delay becomes a risk, and when
                  vision must rise beyond mere thought into decisive force.
                  Through geospatial intelligence, we do not simply observe our
                  nation, we understand it, secure it, and shape its future with
                  precision. We strengthen national security, accelerate
                  sustainable development, and build a legacy of insight,
                  resilience, and transformation that will empower generations
                  to come. <br /> This is that moment. This is that force.”
                </blockquote>

                <div className="prose prose-invert max-w-none text-justify text-gray-300 text-lg leading-relaxed">
                  <h2 className="font-bold text-3xl font-serif text-center text-gray-100">
                    The Origin of the Quest
                  </h2>
                  <h3 className="font-light text-xl font-serif text-gray-100 text-center mt-3 mb-6 border-b border-primary pb-4">
                    The Man Behind the Movement
                  </h3>
                  <p>
                    {/* Add the full biography text here */}
                    Dr. AA Usman is the Founder and Executive Chairman of the
                    Geospatial Intelligence Foundation of Nigeria (GIFON), and
                    the Founder and Chief Executive of RESLARC Group, an
                    indigenous Nigerian conglomerate established to deliver
                    advanced environmental intelligence, geoscience services,
                    aerial mapping, and intelligence grade geospatial analytics.
                    A leading voice in the strategic application of geospatial
                    intelligence (GEOINT), I have been instrumental in advancing
                    its role beyond technical practice into a core driver of
                    national capability. My work spans national security,
                    infrastructure development, climate resilience, and evidence
                    based governance, where I continue to champion the
                    integration of spatial intelligence into decision making at
                    the highest levels. Through sustained institutional
                    leadership, policy advocacy, capacity development, and
                    ecosystem building, I have played a defining role in
                    repositioning geospatial intelligence in Nigeria, from a
                    fragmented, technical function into a coordinated, strategic
                    framework aligned with the country’s critical infrastructure
                    and development priorities.
                  </p>
                  <br />
                  <p>
                    My journey into Geospatial Intelligence was never
                    accidental, it was not a career path, it was deliberate. In
                    2009, when I stepped onto the global stage representing
                    Nigeria within the geospatial intelligence community, I
                    encountered a reality that would forever redefine my
                    purpose, I saw nations that had mastered the power of
                    location, nations that could anticipate threats, optimize
                    resources, and engineer development with precision. They
                    were not guessing, they were not reacting, they were seeing.
                    And in that moment, a question took hold of me, one that
                    would not let go, why not Nigeria? That question became my
                    burden, that burden became my discipline, and that
                    discipline has now become a national platform. These efforts
                    emphasize professional standards, ethical application, and
                    the development of strong indigenous capacity. My work
                    bridges enterprise and national interest, building
                    operational capability through RESLARC Group while shaping
                    policy direction, institutional coordination, and global
                    engagement through GIFON. This dual platform reflects a
                    deliberate approach to not only participate in the
                    geospatial ecosystem, but to structure and lead it. At the
                    core of my vision is a transformed Nigeria, one where
                    decisions across all levels of governance are driven by
                    integrated, predictive, and intelligence led spatial
                    understanding; where planning is precise, response is
                    proactive, and development is both informed and sustainable.
                  </p>
                  <br />
                  <p>
                    GIFON is not just a foundation limited by guarantee, it is
                    an awakening. An awakening to the reality that Nigeria’s
                    future cannot be built on fragmented knowledge. An awakening
                    to the urgency of integrating intelligence across the 13
                    critical sectors of our national life, security,
                    agriculture, energy, infrastructure, health, environment,
                    and beyond. For decades, we have operated in disconnection,
                    for decades, we have responded instead of anticipated. That
                    cycle ends now. We are building a unified geospatial
                    ecosystem, where government, private sector, academia, and
                    global partners converge into one coordinated intelligence
                    architecture, not to admire the future, but to engineer it.
                    For too long, geospatial intelligence in Nigeria was
                    misunderstood, confined to technical execution, isolated
                    within silos, and underutilized in national decision making.
                    That era is over. GEOINT is not a support function, it is
                    not a background tool, it is a strategic national
                    capability. It is the difference between reacting and
                    anticipating, spending and optimizing, planning and
                    precision. Through sustained leadership, policy engagement,
                    institutional development, and ecosystem building, we have
                    worked to reposition GEOINT in Nigeria, not as an optional
                    layer, but as a central nervous system of governance and
                    development. Because without spatial intelligence, decisions
                    are blind, and with it, nations become deliberate,
                    predictive, and powerful.
                  </p>
                  <br />
                  <p>
                    This journey is not about visibility; it is about legacy. It
                    is about building systems that will stand when we are gone.
                    Institutions that will guide when we are absent.
                    Capabilities that will define Nigeria long after this
                    moment. We are laying the foundation for a nation that
                    secures itself with intelligence, develops with precision,
                    governs with evidence and competes with confidence on the
                    global stage. This is not incremental progress; this is
                    structural transformation. Nigeria must not and will not
                    remain on the margins of global geospatial intelligence
                    evolution. We are positioning ourselves as a continental
                    leader in GEOINT capability, a strategic partner in global
                    intelligence collaboration and a model nation for
                    integrating geospatial intelligence into development
                    architecture. Through GIFON, we are aligning Nigeria with
                    global standards, engaging international institutions, and
                    ensuring that our voice is not only present, but respected.
                    This is how nations rise. Not by chance, but by design.
                  </p>
                  <br />
                  <p>
                    My vision is clear, unwavering, and non negotiable. A
                    Nigeria where every decision, from the highest level of
                    government to the most local intervention, is informed by
                    integrated, predictive, intelligence driven spatial
                    understanding. A Nigeria that does not guess, a Nigeria that
                    does not lag, a Nigeria that sees clearly and acts
                    decisively. To policymakers, our global partners, investors,
                    innovators, to the next generation of leaders, this is your
                    invitation and your responsibility. GIFON is not something
                    you observe from a distance, it is a platform you engage, a
                    movement you contribute to, a legacy you help build, because
                    the future belongs to nations that understand one simple
                    truth, you cannot manage what you cannot see.
                  </p>
                  <br />
                  <p>
                    This is not a foreword; this is a declaration, that Nigeria
                    will rise with clarity, that Nigeria will build with
                    intelligence, and that Nigeria will lead with precision.
                    This is The Quest, one man’s journey, now becoming a
                    nation’s awakening. This is GIFON, and this is only the
                    beginning.
                  </p>
                  <br />
                  <p>
                    Dr. AA Usman <br />
                    Founder & Executive Chairman
                    <br />
                    Geospatial Intelligence Foundation of Nigeria
                    <span className="font-[cooper] text-green-700">
                      {" "}
                      (GIFON)
                    </span>
                    <br />
                    Founder/Chief Executive,{" "}
                    <span className="font-[cooper] text-[#d4af37]">
                      RESLARC
                    </span>{" "}
                    Group
                    {/* <br />
                    Read more:{" "}
                    <a
                      href="https://www.dr-aausman.net"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary font-bold hover:text-green-500 transition-all border-b-2 border-primary hover:border-green-600"
                    >
                      www.dr-aausman.net
                    </a> */}
                  </p>
                  {/* Add more paragraphs as needed */}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default TimelineSection
