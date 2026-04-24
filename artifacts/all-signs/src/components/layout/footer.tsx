import logoImg from '@assets/image_1776994760448.png';

export function Footer() {
  return (
    <footer className="bg-background border-t border-border font-mono relative overflow-hidden bg-blueprint-grid">
      <div className="absolute top-0 left-0 w-full h-px bg-primary/20" />
      
      <div className="container mx-auto p-8 lg:p-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 border border-border bg-background/80 backdrop-blur p-8">
          
          <div className="md:col-span-2 flex flex-col gap-6 border-b md:border-b-0 md:border-r border-border pb-8 md:pb-0 md:pr-8">
            <img src={logoImg} alt="All Signs LLC" className="h-8 w-auto invert opacity-50" />
            <div className="space-y-1 text-xs text-muted-foreground uppercase">
              <p>ID: ALL_SIGNS_LLC_NJ</p>
              <p>COORD: 28 CAMBRIA AVE, PLEASANTVILLE, NJ 08232</p>
              <p>TYPE: INDUSTRIAL FABRICATION FACILITY</p>
              <p>STATUS: ONLINE</p>
            </div>
          </div>

          <div className="flex flex-col gap-4 border-b md:border-b-0 md:border-r border-border pb-8 md:pb-0 md:pr-8">
            <div className="text-xs font-bold text-primary tracking-widest uppercase mb-2">SYSTEM_LINKS</div>
            <a href="#specs" className="text-xs text-muted-foreground hover:text-foreground uppercase">[01] Specifications</a>
            <a href="#fabrication" className="text-xs text-muted-foreground hover:text-foreground uppercase">[02] Fabrication</a>
            <a href="#gallery" className="text-xs text-muted-foreground hover:text-foreground uppercase">[03] Schematics</a>
            <a href="#contact" className="text-xs text-muted-foreground hover:text-foreground uppercase">[04] Comms</a>
          </div>

          <div className="flex flex-col gap-4 text-xs text-muted-foreground uppercase">
            <div className="text-xs font-bold text-primary tracking-widest mb-2">DIAGNOSTICS</div>
            <p>V_1.0.0</p>
            <p>&copy; {new Date().getFullYear()} ALL SIGNS LLC</p>
            <p>ALL RIGHTS RESERVED</p>
            <div className="mt-auto pt-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              SYSTEM NOMINAL
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}
