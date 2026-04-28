import { useState } from "react";
import { motion } from "framer-motion";
import { X } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

interface GalleryImage {
  src: string;
  caption: string;
  category: string;
}

// Curated gallery using thematic Unsplash imagery (replace with actual photos when available)
const images: GalleryImage[] = [
  { src: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=1200&q=80", caption: "Earth observation & satellite imagery — the foundation of GEOINT", category: "GEOINT" },
  { src: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?w=1200&q=80", caption: "Mapping Nigeria from space", category: "Remote Sensing" },
  { src: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80", caption: "GEOINT infrastructure & ground systems", category: "Infrastructure" },
  { src: "https://images.unsplash.com/photo-1573164713714-d95e436ab8d6?w=1200&q=80", caption: "Training the next generation of geospatial analysts", category: "Training" },
  { src: "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=1200&q=80", caption: "GIS analysis at RESLARC laboratories", category: "RESLARC" },
  { src: "https://images.unsplash.com/photo-1551836022-deb4988cc6c0?w=1200&q=80", caption: "Aerial mapping operations", category: "Aerial Mapping" },
  { src: "https://images.unsplash.com/photo-1497436072909-60f360e1d4b1?w=1200&q=80", caption: "Environmental impact assessment fieldwork", category: "Environmental" },
  { src: "https://images.unsplash.com/photo-1560732488-7b5e485f6504?w=1200&q=80", caption: "Oil & gas concession mapping in the Niger Delta", category: "Oil & Gas" },
  { src: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=1200&q=80", caption: "International conferences & UN-GGIM engagements", category: "Conferences" },
  { src: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?w=1200&q=80", caption: "GIFON stakeholder engagement sessions", category: "GIFON" },
  { src: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=1200&q=80", caption: "Cartographic production at RESLARC Press", category: "Cartography" },
  { src: "https://images.unsplash.com/photo-1614728263952-84ea256f9679?w=1200&q=80", caption: "Drone & UAV survey operations", category: "Aerial Mapping" },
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
                  <span className="inline-block text-xs font-body tracking-wider uppercase text-primary mb-1">
                    {img.category}
                  </span>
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
              <span className="inline-block text-xs font-body tracking-wider uppercase text-primary mb-2">
                {active.category}
              </span>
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
