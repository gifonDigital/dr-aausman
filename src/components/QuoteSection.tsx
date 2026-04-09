import { motion } from "framer-motion"

const QuoteSection = () => {
  return (
    <section className="py-20 relative overflow-hidden bg-gold">
      <div className="absolute inset-0 geo-grid opacity-30" />
      <div className="container mx-auto px-6 relative z-10">
        <motion.blockquote
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center"
        >
          <div className="text-secondary text-6xl font-display leading-none mb-4">
            "
          </div>
          <p className="font-display text-xl md:text-2xl text-secondary italic leading-relaxed">
            Without GEOINT, Nigeria is blind in an era where other nations are
            seeing the world in sharper detail than ever before. The world is
            moving faster than ever, driven by data, technology, and foresight. <br />
            We cannot afford to lag. GEOINT is not the future; it is the
            present.
          </p>
          <footer className="mt-6">
            <div className="section-divider max-w-24 mx-auto mb-4" />
            <p className="text-secondary font-body text-sm tracking-wider">
              Dr. AA Usman
            </p>
          </footer>
        </motion.blockquote>
      </div>
    </section>
  )
}

export default QuoteSection
