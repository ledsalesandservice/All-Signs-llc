import { ArrowUpRight } from "lucide-react";
import storefrontSmall from "@/assets/storefront-led-small.png";
import storefrontMedium from "@/assets/storefront-led-medium.png";
import storefrontLarge from "@/assets/storefront-led-large.png";

const specs = [
  { id: "S-01", title: "Channel Letters", desc: "Illuminated 3D typography. Aluminum returns, acrylic faces, internal LED modules." },
  { id: "S-02", title: "Push-Through", desc: "Architectural metal panels with precision-routed acrylic elements pushing through for multi-dimensional glow." },
  { id: "S-03", title: "Vinyl Graphics", desc: "High-performance polymeric films for storefront windows, architectural walls, and fleet vehicles." },
  { id: "S-04", title: "Awnings", desc: "Structural aluminum frames covered in weather-resistant technical fabrics with integrated branding." },
  { id: "S-05", title: "Monuments", desc: "Freestanding ground structures integrating masonry, metalwork, and illumination systems." },
];

export function Services() {
  return (
    <section id="specs" className="py-20 bg-background font-mono border-b border-border relative">
      <div className="container mx-auto px-4 lg:px-8">
        
        <div className="border border-border bg-card">
          
          {/* Header Row */}
          <div className="grid grid-cols-1 md:grid-cols-4 border-b border-border">
            <div className="p-6 md:p-8 col-span-1 md:col-span-3 border-b md:border-b-0 md:border-r border-border">
              <h2 className="text-sm text-primary uppercase tracking-widest mb-4 flex items-center gap-2">
                <span className="w-2 h-2 bg-primary" /> [01] Specifications
              </h2>
              <p className="text-3xl md:text-5xl uppercase font-bold tracking-tight">Technical Capabilities</p>
            </div>
            <div className="p-6 md:p-8 flex items-end justify-end">
              <div className="text-[10px] text-muted-foreground text-right uppercase">
                ALL SYSTEMS<br />OPERATIONAL
              </div>
            </div>
          </div>

          {/* Special Section: LED Walls */}
          <div className="grid grid-cols-1 lg:grid-cols-2 border-b border-border relative overflow-hidden group">
            <div className="absolute inset-0 bg-primary/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            
            <div className="p-8 lg:p-12 border-b lg:border-b-0 lg:border-r border-border flex flex-col justify-center relative z-10">
              <div className="inline-block bg-primary text-primary-foreground text-[10px] font-bold px-2 py-1 uppercase tracking-widest w-max mb-6">
                FOCUS_AREA
              </div>
              <h3 className="text-3xl font-bold uppercase mb-4 text-foreground">Digital Displays // LED Walls</h3>
              
              <div className="space-y-4 text-sm text-muted-foreground leading-relaxed mb-8">
                <p>
                  We engineer and install programmable LED video walls for commercial applications of <strong>every size</strong>.
                </p>
                <p className="border-l border-primary pl-4 text-foreground">
                  Our specialty is the <strong>4'x8' storefront display</strong>. This is the sweet spot for mom-and-pop shops, local retail, and neighborhood businesses looking for high-impact digital messaging without stadium-scale budgets.
                </p>
                <p>
                  From single-panel window units to massive exterior facades, we handle the mounting hardware, power supply routing, and digital controller setup.
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 mt-auto">
                <div className="border border-border p-4 bg-background">
                  <div className="text-[10px] text-primary mb-1 uppercase">Standard</div>
                  <div className="font-bold text-lg">4' x 8'</div>
                </div>
                <div className="border border-border p-4 bg-background">
                  <div className="text-[10px] text-primary mb-1 uppercase">Mid-Scale</div>
                  <div className="font-bold text-lg">10' x 20'</div>
                </div>
                <div className="border border-border p-4 bg-background">
                  <div className="text-[10px] text-primary mb-1 uppercase">Custom</div>
                  <div className="font-bold text-lg">Any Size</div>
                </div>
              </div>
            </div>

            <div className="p-8 grid grid-rows-3 gap-4 bg-blueprint-grid-small relative z-10">
              <div className="row-span-1 border border-border bg-background p-2 flex items-center gap-4 relative group/img overflow-hidden">
                <img src={storefrontSmall} alt="4x8 LED Sign" className="h-full w-32 object-cover grayscale group-hover/img:grayscale-0 transition-all" />
                <div>
                  <div className="text-xs text-primary uppercase font-bold">TYPE_A</div>
                  <div className="text-xs text-muted-foreground">Local Retail / 4'x8' / Window Mount</div>
                </div>
                <ArrowUpRight className="absolute right-4 top-1/2 -translate-y-1/2 text-border group-hover/img:text-primary transition-colors" />
              </div>
              <div className="row-span-1 border border-border bg-background p-2 flex items-center gap-4 relative group/img overflow-hidden">
                <img src={storefrontMedium} alt="Medium LED Sign" className="h-full w-32 object-cover grayscale group-hover/img:grayscale-0 transition-all" />
                <div>
                  <div className="text-xs text-primary uppercase font-bold">TYPE_B</div>
                  <div className="text-xs text-muted-foreground">Commercial / Mid-Scale / Exterior Wall</div>
                </div>
                <ArrowUpRight className="absolute right-4 top-1/2 -translate-y-1/2 text-border group-hover/img:text-primary transition-colors" />
              </div>
              <div className="row-span-1 border border-border bg-background p-2 flex items-center gap-4 relative group/img overflow-hidden">
                <img src={storefrontLarge} alt="Large LED Sign" className="h-full w-32 object-cover grayscale group-hover/img:grayscale-0 transition-all" />
                <div>
                  <div className="text-xs text-primary uppercase font-bold">TYPE_C</div>
                  <div className="text-xs text-muted-foreground">Architectural / Large / Facade Integration</div>
                </div>
                <ArrowUpRight className="absolute right-4 top-1/2 -translate-y-1/2 text-border group-hover/img:text-primary transition-colors" />
              </div>
            </div>
          </div>

          {/* Other Specs Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {specs.map((spec, i) => (
              <div key={spec.id} className={`p-8 border-border relative hover:bg-white/[0.02] transition-colors ${i % 3 !== 2 ? 'lg:border-r' : ''} ${i < 3 ? 'border-b' : ''} ${i === 3 && 'md:border-b-0'} ${i === 4 && 'border-b md:border-b-0'}`}>
                <div className="text-[10px] text-muted-foreground mb-4 uppercase flex justify-between">
                  <span>{spec.id}</span>
                  <span>STATUS: ACTIVE</span>
                </div>
                <h4 className="text-xl font-bold uppercase mb-4 text-foreground">{spec.title}</h4>
                <p className="text-xs text-muted-foreground leading-relaxed">{spec.desc}</p>
              </div>
            ))}
            
            <div className="p-8 border-t lg:border-t-0 border-border bg-primary/5 flex flex-col justify-center items-center text-center group cursor-pointer">
              <a href="#contact" className="absolute inset-0 z-10" aria-label="Request custom build" />
              <div className="w-12 h-12 border border-primary rounded-full flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-background transition-colors">
                <ArrowUpRight className="w-6 h-6" />
              </div>
              <h4 className="text-xl font-bold uppercase text-primary">Custom Build</h4>
              <p className="text-xs text-muted-foreground mt-2 uppercase">INITIATE REQUEST</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
