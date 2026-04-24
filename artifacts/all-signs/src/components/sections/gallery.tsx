import channelLettersImg from "@/assets/channel-letters.png";
import ledWallImg from "@/assets/led-wall.png";
import heroBg from "@/assets/hero-bg.png";

const projects = [
  { img: channelLettersImg, id: "PRJ-01", type: "Illuminated Lettering" },
  { img: ledWallImg, id: "PRJ-02", type: "Digital Display" },
  { img: heroBg, id: "PRJ-03", type: "Architectural Build" },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-20 bg-background font-mono border-b border-border">
      <div className="container mx-auto px-4 lg:px-8">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
          <div>
            <h2 className="text-sm text-primary uppercase tracking-widest mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-primary" /> [03] Schematics
            </h2>
            <p className="text-3xl md:text-5xl uppercase font-bold tracking-tight">Visual Records</p>
          </div>
          <div className="text-[10px] text-muted-foreground text-right uppercase mt-4 md:mt-0">
            CAPTURED DATA <br />
            {projects.length} RECORDS FOUND
          </div>
        </div>

        {/* Asymmetric Grid */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-4 lg:gap-8">
          
          {/* Main Large Item */}
          <div className="md:col-span-8 border border-border bg-card p-4 relative group">
            <div className="absolute top-6 left-6 text-[10px] text-primary bg-background/90 px-2 py-1 z-10 border border-primary/20 uppercase font-bold backdrop-blur">
              {projects[0].id} // {projects[0].type}
            </div>
            
            <div className="relative aspect-[16/9] md:aspect-[4/3] overflow-hidden bg-background">
              <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 mix-blend-overlay z-10 transition-opacity" />
              <img 
                src={projects[0].img} 
                alt={projects[0].type} 
                className="w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
              />
            </div>
            
            <div className="mt-4 flex justify-between items-center text-xs uppercase text-muted-foreground border-t border-border pt-4">
              <span>STATUS: COMPLETE</span>
              <span>COORD: VERIFIED</span>
            </div>
          </div>

          {/* Stacked Small Items */}
          <div className="md:col-span-4 flex flex-col gap-4 lg:gap-8">
            {projects.slice(1).map((proj, idx) => (
              <div key={proj.id} className="flex-1 border border-border bg-card p-4 relative group flex flex-col">
                <div className="absolute top-6 left-6 text-[10px] text-primary bg-background/90 px-2 py-1 z-10 border border-primary/20 uppercase font-bold backdrop-blur">
                  {proj.id} // {proj.type}
                </div>
                
                <div className="relative flex-1 min-h-[200px] overflow-hidden bg-background">
                  <div className="absolute inset-0 bg-primary/10 opacity-0 group-hover:opacity-100 mix-blend-overlay z-10 transition-opacity" />
                  <img 
                    src={proj.img} 
                    alt={proj.type} 
                    className="absolute inset-0 w-full h-full object-cover grayscale opacity-70 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
                  />
                </div>
                
                <div className="mt-4 flex justify-between items-center text-[10px] uppercase text-muted-foreground border-t border-border pt-4">
                  <span>STATUS: COMPLETE</span>
                </div>
              </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
