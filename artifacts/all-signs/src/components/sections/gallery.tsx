import gallery1 from "@/assets/gallery-1.png";
import gallery2 from "@/assets/gallery-2.png";
import serviceChannel from "@/assets/service-channel.png";
import servicePush from "@/assets/service-push.png";
import serviceLed from "@/assets/service-led.png";
import serviceAwning from "@/assets/service-awning.png";

const galleryImages = [
  { img: gallery1, alt: "Illuminated storefront sign" },
  { img: gallery2, alt: "Vintage neon and metal sign" },
  { img: serviceChannel, alt: "Channel letters installed" },
  { img: servicePush, alt: "Push-through acrylic sign" },
  { img: serviceLed, alt: "LED video wall display" },
  { img: serviceAwning, alt: "Custom fabric awning" },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="container mx-auto px-4 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <h2 className="text-secondary font-bold tracking-wider uppercase mb-2">Our Work</h2>
            <h3 className="text-4xl md:text-5xl font-display font-bold text-primary">Recent Installations.</h3>
          </div>
          <div>
            <a href="#contact" className="inline-flex items-center justify-center bg-primary/5 text-primary px-6 py-3 rounded-md font-bold hover:bg-primary/10 transition-colors">
              See More Work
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
              {/* Subtle gradient overlay on hover */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary/80 via-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
