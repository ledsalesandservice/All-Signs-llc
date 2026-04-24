import { ArrowUpRight } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-20 bg-background font-mono border-b border-border bg-blueprint-grid">
      <div className="container mx-auto px-4 lg:px-8">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 border border-border bg-card shadow-2xl">
          
          {/* Info Side */}
          <div className="border-b lg:border-b-0 lg:border-r border-border p-8 lg:p-12 flex flex-col">
            <h2 className="text-sm text-primary uppercase tracking-widest mb-8 flex items-center gap-2">
              <span className="w-2 h-2 bg-primary animate-pulse" /> [04] Comms Link
            </h2>
            
            <h3 className="text-4xl md:text-5xl uppercase font-bold tracking-tight mb-12">
              Initiate<br />Sequence.
            </h3>

            <div className="space-y-8 mt-auto">
              <div className="border-l-2 border-primary pl-4">
                <div className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1">Direct Voice Line</div>
                <a href="tel:6098390122" className="text-2xl text-foreground hover:text-primary transition-colors font-bold">(609) 839-0122</a>
              </div>
              
              <div className="border-l-2 border-border pl-4">
                <div className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1">Physical Coordinates</div>
                <div className="text-lg text-foreground">
                  28 Cambria Ave<br />
                  Pleasantville, NJ 08232
                </div>
              </div>
              
              <div className="border-l-2 border-border pl-4">
                <div className="text-[10px] text-muted-foreground uppercase tracking-widest mb-1">Operational Hours</div>
                <div className="text-lg text-foreground">
                  MON-FRI // 0800 - 1700<br />
                  SAT-SUN // OFFLINE
                </div>
              </div>
            </div>
          </div>

          {/* Form Side */}
          <div className="p-8 lg:p-12 bg-background relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10">
              <div className="w-32 h-32 border border-foreground rounded-full" />
            </div>

            <div className="relative z-10">
              <div className="text-xs uppercase text-muted-foreground mb-8 pb-4 border-b border-border">
                Please input project parameters below. System will route request to engineering team.
              </div>

              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase text-primary tracking-widest">Param: First Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-card border border-border p-3 text-sm text-foreground focus:border-primary focus:outline-none transition-colors"
                      placeholder="ENTER NAME..."
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] uppercase text-primary tracking-widest">Param: Last Name</label>
                    <input 
                      type="text" 
                      className="w-full bg-card border border-border p-3 text-sm text-foreground focus:border-primary focus:outline-none transition-colors"
                      placeholder="ENTER LAST NAME..."
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase text-primary tracking-widest">Param: Email Auth</label>
                  <input 
                    type="email" 
                    className="w-full bg-card border border-border p-3 text-sm text-foreground focus:border-primary focus:outline-none transition-colors"
                    placeholder="ENTER EMAIL ADDRESS..."
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase text-primary tracking-widest">Param: Phone Number</label>
                  <input 
                    type="tel" 
                    className="w-full bg-card border border-border p-3 text-sm text-foreground focus:border-primary focus:outline-none transition-colors"
                    placeholder="ENTER CONTACT NUMBER..."
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] uppercase text-primary tracking-widest">Param: Project Specs</label>
                  <textarea 
                    className="w-full bg-card border border-border p-3 text-sm text-foreground focus:border-primary focus:outline-none transition-colors min-h-[150px] resize-y"
                    placeholder="DESCRIBE REQUIRED SIGNAGE, DIMENSIONS, OR LED WALL REQUEST..."
                  />
                </div>

                <button 
                  type="submit" 
                  className="group relative w-full flex items-center justify-between p-4 bg-primary text-primary-foreground text-sm font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all tech-corner"
                >
                  <span>Transmit Data</span>
                  <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </button>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
