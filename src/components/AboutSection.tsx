import { motion } from "framer-motion";
import portrait from "@/assets/portrait.jpg";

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
            <div className="absolute -top-4 -left-4 w-16 h-16 border-t-2 border-l-2 border-primary rounded-tl-lg" />
            <div className="absolute -bottom-4 -right-4 w-16 h-16 border-b-2 border-r-2 border-primary rounded-br-lg" />
          </motion.div>

          {/* Bio */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <p className="text-primary tracking-[0.2em] uppercase text-sm font-body mb-3">About</p>
            <h2 className="font-display text-3xl md:text-4xl font-bold text-foreground mb-6">
              A Visionary for{" "}
              <span className="text-gradient-gold">Nigeria's Future</span>
            </h2>
            <div className="space-y-4 text-muted-foreground font-body leading-relaxed">
              <p>
                Dr. AA Usman is a pioneer in Geospatial Intelligence (GEOINT) in Nigeria and Africa. With over three decades of relentless advocacy, research, and institution-building, he has dedicated his career to transforming how Nigeria leverages spatial data for national security, development, and diplomacy.
              </p>
              <p>
                His academic journey in geography, mapping, and spatial sciences evolved into a professional calling — driven by the conviction that Nigeria, Africa's most populous nation, cannot navigate 21st-century challenges without the power of modern geospatial tools.
              </p>
              <p>
                As Founder & CEO of <strong className="text-foreground">RESLARC Group Nigeria</strong> and Founder & Chair of the Board of Trustees of <strong className="text-foreground">GIFON</strong>, Dr. Usman has bridged academia, industry, and policy to build Nigeria's geospatial capacity from the ground up.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-6">
              <div className="border-l-2 border-primary pl-4">
                <p className="font-display text-2xl font-bold text-primary">30+</p>
                <p className="text-sm text-muted-foreground">Years of Advocacy</p>
              </div>
              <div className="border-l-2 border-primary pl-4">
                <p className="font-display text-2xl font-bold text-primary">1995</p>
                <p className="text-sm text-muted-foreground">RESLARC Founded</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
