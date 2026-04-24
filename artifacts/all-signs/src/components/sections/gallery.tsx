import channelLettersImg from "@/assets/channel-letters.png";
import ledWallImg from "@/assets/led-wall.png";
import heroBg from "@/assets/hero-bg.png";

export function Gallery() {
  return (
    <section id="gallery" className="py-24 bg-card">
      <div className="container mx-auto px-4 mb-12 text-center">
        <h2 className="text-3xl md:text-5xl font-display font-bold mb-4">The Work</h2>
        <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
          Proof is in the illumination. See how we transform storefronts across New Jersey.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1 px-1">
        <div className="relative group overflow-hidden aspect-[4/3] bg-background">
          <img src={channelLettersImg} alt="Channel Letters" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-8">
            <div>
              <div className="text-primary text-sm font-bold uppercase tracking-widest mb-2">Retail</div>
              <h3 className="text-2xl font-bold text-white">Illuminated Channel Letters</h3>
            </div>
          </div>
        </div>
        
        <div className="relative group overflow-hidden aspect-[4/3] bg-background">
          <img src={ledWallImg} alt="LED Video Wall" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-8">
            <div>
              <div className="text-primary text-sm font-bold uppercase tracking-widest mb-2">Commercial</div>
              <h3 className="text-2xl font-bold text-white">Outdoor LED Display</h3>
            </div>
          </div>
        </div>

        <div className="relative group overflow-hidden aspect-[4/3] bg-background">
          <img src={heroBg} alt="Fabrication Shop" className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-8">
            <div>
              <div className="text-primary text-sm font-bold uppercase tracking-widest mb-2">Custom Build</div>
              <h3 className="text-2xl font-bold text-white">Architectural Signage</h3>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
