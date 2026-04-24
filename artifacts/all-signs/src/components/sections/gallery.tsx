import g1 from "@assets/IMG_8993_1777001349378.jpeg";
import g2 from "@assets/IMG_9001_1777001330394.jpeg";
import g3 from "@assets/IMG_8996_1777001330394.png";
import g4 from "@assets/IMG_9004_1777001330394.jpeg";
import g5 from "@assets/IMG_9002_1777001330394.jpeg";
import g6 from "@assets/IMG_8991_1777001349378.jpeg";
import g7 from "@assets/IMG_8994_1777001349378.jpeg";
import g8 from "@assets/IMG_8983_1777001383005.jpeg";
import g9 from "@assets/IMG_8978_1777001383006.jpeg";
import g10 from "@assets/IMG_8989_1777001349378.jpeg";
import g11 from "@assets/IMG_8981_1777001383005.jpeg";
import g12 from "@assets/IMG_8987_1777001349378.jpeg";

const galleryImages = [
  { img: g1, alt: "Custom mermaid blade sign for Sandi Pointe Coastal Bistro" },
  { img: g2, alt: "Red illuminated channel letters for Atilis Gym storefront" },
  { img: g3, alt: "Custom hand-painted blade sign for Atlantic City Bar & Grill" },
  { img: g4, alt: "Large illuminated sign installed for Surfside Casual Furniture" },
  { img: g5, alt: "Green channel letter sign for The Healing Side dispensary" },
  { img: g6, alt: "Red neon channel letters for Angelo's Italian Cuisine" },
  { img: g7, alt: "Massive channel letters and custom shield for Circle Liquor Store" },
  { img: g8, alt: "Channel letters and striped fabric awnings for Sakura Japanese Steakhouse" },
  { img: g9, alt: "Modern dimensional letters for Icona Golden Inn" },
  { img: g10, alt: "All Signs crew installing a digital LED message board for Surroundings" },
  { img: g11, alt: "Full vehicle wrap for Lanz Pet Care mobile grooming" },
  { img: g12, alt: "Custom striped awnings fabricated for Rita's Italian Ice locations" },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-secondary font-bold tracking-wider uppercase mb-2">Our Work</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-primary">Real Signs. Real South Jersey Businesses.</h3>
            <p className="text-muted-foreground text-lg mt-4">
              A look at signs we've designed, built, and installed for our neighbors across the shore.
            </p>
          </div>
          <div>
            <a href="#contact" className="inline-flex items-center justify-center bg-primary/5 text-primary px-6 py-3 rounded-md font-bold hover:bg-primary/10 transition-colors whitespace-nowrap">
              Start Your Project
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {galleryImages.map((item, idx) => (
            <div key={idx} className="group relative aspect-square overflow-hidden rounded-xl bg-muted cursor-pointer shadow-sm hover:shadow-md transition-shadow">
              <img 
                src={item.img} 
                alt={item.alt} 
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-5">
                <p className="text-white font-medium text-sm leading-snug">{item.alt}</p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
