import techFabrication from "@/assets/fabrication-tech.png";

export function About() {
  return (
    <section id="fabrication" className="py-20 bg-background font-mono border-b border-border bg-blueprint-grid">
      <div className="container mx-auto px-4 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border border-border bg-card shadow-2xl">
          
          {/* Left Column: Log */}
          <div className="lg:col-span-4 border-b lg:border-b-0 lg:border-r border-border p-8 flex flex-col">
            <h2 className="text-sm text-primary uppercase tracking-widest mb-8 flex items-center gap-2">
              <span className="w-2 h-2 bg-primary" /> [02] Fabrication
            </h2>
            
            <h3 className="text-4xl uppercase font-bold tracking-tight mb-8">
              Built<br />Tough.
            </h3>

            <div className="space-y-6 text-sm text-muted-foreground mb-12">
              <p>
                &gt; We operate a full-service fabrication facility in Pleasantville, NJ.
              </p>
              <p>
                &gt; Control over the process equals control over the product. From raw steel and aluminum extrusions to precision CNC routing and electrical assembly, we construct everything in-house.
              </p>
              <p>
                &gt; No outsourcing. No generic brokering. Pure industrial craftsmanship.
              </p>
            </div>

            <div className="mt-auto space-y-3 pt-8 border-t border-border/50">
              <div className="flex justify-between text-xs uppercase border-b border-border/50 pb-2">
                <span className="text-primary">Facility</span>
                <span>Pleasantville, NJ</span>
              </div>
              <div className="flex justify-between text-xs uppercase border-b border-border/50 pb-2">
                <span className="text-primary">Materials</span>
                <span>Steel, Alum, Acrylic</span>
              </div>
              <div className="flex justify-between text-xs uppercase border-b border-border/50 pb-2">
                <span className="text-primary">Process</span>
                <span>100% In-House</span>
              </div>
            </div>
          </div>

          {/* Right Column: Image */}
          <div className="lg:col-span-8 p-4 lg:p-8 bg-blueprint-grid-small relative">
            <div className="absolute top-12 right-12 bg-background border border-border p-4 z-20 shadow-xl hidden md:block">
              <div className="text-[10px] text-primary uppercase mb-2">Sensor Data</div>
              <div className="flex items-center gap-4">
                <div>
                  <div className="text-xl font-bold">100%</div>
                  <div className="text-[8px] text-muted-foreground uppercase">In-House</div>
                </div>
                <div className="w-px h-8 bg-border" />
                <div>
                  <div className="text-xl font-bold">A+</div>
                  <div className="text-[8px] text-muted-foreground uppercase">Grade Materials</div>
                </div>
              </div>
            </div>

            <div className="relative w-full h-full min-h-[400px] border border-border bg-background p-2">
              <div className="absolute top-4 left-4 text-[10px] text-primary bg-background/80 px-2 py-1 z-10 border border-primary/20 uppercase">
                REC_LOG: WELDING_01
              </div>
              <img 
                src={techFabrication} 
                alt="Technical Fabrication" 
                className="w-full h-full object-cover filter contrast-125 sepia-[.2] hue-rotate-[180deg] opacity-80 mix-blend-screen"
              />
              
              {/* Target reticle overlay */}
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center opacity-20">
                <div className="w-64 h-64 border border-primary rounded-full relative">
                  <div className="absolute top-0 bottom-0 left-1/2 w-px bg-primary -translate-x-1/2" />
                  <div className="absolute left-0 right-0 top-1/2 h-px bg-primary -translate-y-1/2" />
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
