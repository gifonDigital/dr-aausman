import { useState } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import goldcoin from "@/assets/usgif/gifon-usgif1.jpg";
import goldcoin2 from "@/assets/usgif/gifon-usgif2.jpg";
import goldcoin3 from "@/assets/usgif/gifon-usgif3.jpg";

interface GalleryImage {
  src: string;
  caption: string;
}

// Curated gallery using thematic Unsplash imagery (replace with actual photos when available)
const images: GalleryImage[] = [
  { src: goldcoin, caption: "Dr AA. Usman recognized and honored with the USGIF GOLD COIN by the Chief Executive of the United States Geospatial Intelligence Foundation (USGIF) Ronda Schrenk" },
  { src: goldcoin2, caption: "The Founder, Dr AA. Usman recognized and honored with the USGIF GOLD COIN by the Chief Executive of the United States Geospatial Intelligence Foundation (USGIF) Ronda Schrenk" },
  { src: goldcoin3, caption: "The Founder, Dr AA. Usman recognized and honored with the USGIF GOLD COIN by the Chief Executive of the United States Geospatial Intelligence Foundation (USGIF) Ronda Schrenk" }
];

const Gallery = () => {
  const [active, setActive] = useState<GalleryImage | null>(null);

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <section className="pt-32 pb-16 geo-grid">
        <div className="container mx-auto px-6 text-center">
          <p className="text-primary font-body text-sm tracking-[0.3em] uppercase mb-4">Visual Archive</p>
          <h1 className="font-display text-4xl md:text-6xl font-bold text-foreground mb-6">
            <span className="text-gradient-gold">Gallery</span>
          </h1>
          <p className="text-muted-foreground font-body max-w-2xl mx-auto">
            A visual journey through three decades of geospatial intelligence work — projects, training,
            conferences, and the people behind the mission.
          </p>
        </div>
      </section>

      <section className="pb-24">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {images.map((img, i) => (
              <motion.button
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                onClick={() => setActive(img)}
                className="group relative overflow-hidden rounded-lg border border-border bg-card aspect-[4/3] text-left"
              >
                <img
                  src={img.src}
                  alt={img.caption}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/30 to-transparent opacity-80 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 left-0 right-0 p-4">
                  <p className="font-body text-sm text-foreground line-clamp-2">{img.caption}</p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {active && (
        <div
          className="fixed inset-0 z-[100] bg-background/95 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setActive(null)}
        >
          <button
            onClick={() => setActive(null)}
            className="absolute top-6 right-6 text-foreground hover:text-primary transition-colors"
            aria-label="Close"
          >
            <X className="w-8 h-8" />
          </button>
          <div className="max-w-5xl w-full" onClick={(e) => e.stopPropagation()}>
            <img src={active.src} alt={active.caption} className="w-full h-auto max-h-[80vh] object-contain rounded-lg" />
            <div className="text-center mt-4">
              <p className="font-body text-foreground">{active.caption}</p>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Gallery;
