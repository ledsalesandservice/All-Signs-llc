import { ArrowUpRight, Crosshair } from "lucide-react";
import heroBg from "@/assets/hero-bg.png";

export function Hero() {
  return (
    <section className="relative min-h-[100dvh] pt-20 flex flex-col bg-background overflow-hidden font-mono bg-blueprint-grid">
      
      {/* Decorative corners */}
      <div className="absolute top-24 left-4 w-4 h-4 border-t border-l border-primary" />
      <div className="absolute top-24 right-4 w-4 h-4 border-t border-r border-primary" />
      <div className="absolute bottom-4 left-4 w-4 h-4 border-b border-l border-primary" />
      <div className="absolute bottom-4 right-4 w-4 h-4 border-b border-r border-primary" />

      <div className="container mx-auto flex-1 flex flex-col lg:flex-row border-x border-border">
        
        {/* Left Content */}
        <div className="flex-1 flex flex-col justify-center p-8 lg:p-16 border-b lg:border-b-0 lg:border-r border-border relative">
          
          <div className="absolute top-8 left-8 text-[10px] text-muted-foreground uppercase tracking-widest">
            PROJECT_ID: AS-001 // <span className="text-primary">INITIATING</span>
          </div>

          <div className="mt-12 mb-8">
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold leading-none tracking-tighter text-foreground uppercase">
              Physical<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-b from-primary to-primary/50">Interface</span><br />
              <span className="text-muted-foreground">Builders.</span>
            </h1>
          </div>
          
          <div className="flex flex-col gap-6 max-w-lg mb-12 border-l border-primary pl-6">
            <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
              &gt; We do not design generic signboards. We engineer high-visibility, physical interfaces for your commercial architecture. Industrial-grade materials, precision LED mapping, raw metal fabrication. 
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 mt-auto">
            <a href="#contact" className="group relative inline-flex items-center justify-center px-8 py-4 bg-primary text-primary-foreground text-sm font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all tech-corner">
              <span>Execute Build</span>
              <ArrowUpRight className="ml-2 w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </a>
            <a href="#specs" className="inline-flex items-center justify-center px-8 py-4 border border-border text-foreground text-sm uppercase tracking-widest hover:bg-white/5 transition-all">
              View Schematics
            </a>
          </div>
        </div>

        {/* Right Visuals */}
        <div className="flex-1 relative flex flex-col bg-blueprint-grid-small p-8 lg:p-16">
          <div className="absolute top-4 right-4 flex gap-2">
            <span className="w-1 h-1 bg-primary rounded-full animate-pulse" />
            <span className="text-[10px] text-primary uppercase">Active Signal</span>
          </div>

          {/* Schematic Image Container */}
          <div className="flex-1 border border-border p-2 bg-background/50 backdrop-blur relative group">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 border border-primary/50 rounded-full flex items-center justify-center z-10">
              <Crosshair className="w-6 h-6 text-primary" />
            </div>
            
            <div className="absolute top-4 left-4 text-[10px] text-primary bg-background/80 px-2 py-1 z-10 border border-primary/20">
              FIG.1: STRUCTURE
            </div>

            <div className="absolute inset-0 bg-primary/5 mix-blend-overlay z-10 group-hover:bg-transparent transition-colors" />
            
            <img 
              src={heroBg} 
              alt="Fabrication Shop" 
              className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-700"
            />

            {/* Measurement lines */}
            <div className="absolute -left-6 top-0 bottom-0 w-4 border-y border-l border-primary/30 hidden lg:block">
              <div className="absolute top-1/2 -translate-y-1/2 -rotate-90 text-[10px] text-primary/70 whitespace-nowrap -ml-4">
                H: VARIABLE
              </div>
            </div>
            <div className="absolute left-0 right-0 -bottom-6 h-4 border-x border-b border-primary/30 hidden lg:block">
              <div className="absolute left-1/2 -translate-x-1/2 text-[10px] text-primary/70 mt-1">
                W: TO SPEC
              </div>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
