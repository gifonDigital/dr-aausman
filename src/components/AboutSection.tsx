import { motion } from "framer-motion"
import portrait from "@/assets/portrait.jpg"

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* Portrait */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative rounded-lg overflow-hidden glow-gold">
              <img
                src={portrait}
                alt="Dr. AA Usman"
                className="w-full max-w-md mx-auto object-cover"
                loading="lazy"
                width={800}
                height={1024}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/60 to-transparent" />
            </div>
            {/* Decorative corner */}
            {/* <div className="absolute -top-4 -left-4 w-16 h-16 border-t-2 border-l-2 border-primary rounded-tl-lg" /> */}
            {/* <div className="absolute -bottom-4 -right-4 w-16 h-16 border-b-2 border-r-2 border-primary rounded-br-lg" /> */}
          </motion.div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-primary tracking-[0.2em] uppercase text-sm font-body mb-3">
              About
            </p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              A Visionary for{" "}
              <span className="text-gradient-gold">Nigeria's Future</span>
            </h2>
            <div className="space-y-4 text-muted-foreground text-justify font-body leading-relaxed">
              <p>
                Dr. AA Usman stands as one of Nigeria’s foremost pioneers in
                Geospatial Intelligence (GEOINT) and a respected voice across
                Africa’s spatial innovation landscape. For over four decades, he
                has led relentless advocacy, groundbreaking research, and
                institution building efforts dedicated to transforming how
                Nigeria harnesses the power of spatial data for national
                security, sustainable development, economic growth, and
                strategic diplomacy.
                <br />
                <br />
                His academic foundation in geography, mapping, and spatial
                sciences evolved into a lifelong professional mission, anchored
                in the conviction that Nigeria, Africa’s most populous nation,
                cannot effectively confront 21st century challenges without the
                integration of modern geospatial technologies and intelligence
                systems. As Founder & CEO of {" "}
                <strong className="text-foreground font-[cooper]">
                  RESLARC Group Nigeria
                </strong>{" "} and
                Founder/Chairman of the Board of Trustees of the Geospatial
                Intelligence Foundation of Nigeria (
                <strong className="text-foreground font-[cooper]">GIFON</strong>), Dr. Usman has
                successfully bridged academia, industry, innovation, and public
                policy, laying the institutional foundation for Nigeria’s
                geospatial capacity from the ground up.
                <br />
                <br />
                Through his visionary leadership, he continues to champion a
                future where geospatial intelligence becomes central to critical
                infrastructure protection, decision support, national
                resilience, youth innovation, and Africa’s strategic
                competitiveness in the global knowledge economy.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-3 gap-6">
              <div className="border-l-2 border-primary pl-4">
                <p className="font-display text-2xl font-bold text-primary">
                  48+
                </p>
                <p className="text-sm text-muted-foreground">
                  Years of Advocacy
                </p>
              </div>
              <div className="border-l-2 border-primary pl-4">
                <p className="font-display text-2xl font-bold text-primary">
                  1995
                </p>
                <p className="text-sm text-muted-foreground"><span className="font-[cooper]">RESLARC</span> Founded</p>
              </div>
              <div className="border-l-2 border-primary pl-4">
                <p className="font-display text-2xl font-bold text-primary">
                  2023
                </p>
                <p className="text-sm text-muted-foreground"><span className="font-[cooper]">GIFON</span> Founded</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default AboutSection
