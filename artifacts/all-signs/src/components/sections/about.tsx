import { Button } from "@/components/ui/button";
import { CheckCircle2 } from "lucide-react";
import weldingImg from "@/assets/welding.png";

export function About() {
  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      {/* Decorative glow */}
      <div className="absolute top-1/2 -right-1/4 w-1/2 h-1/2 bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <div className="absolute -inset-4 border border-primary/20 rounded-3xl transform -rotate-3" />
            <img 
              src={weldingImg} 
              alt="Sign Fabrication" 
              className="relative rounded-2xl w-full object-cover aspect-square shadow-2xl grayscale-[20%] hover:grayscale-0 transition-all duration-700"
            />
            
            <div className="absolute -bottom-6 -right-6 bg-card p-6 rounded-xl border border-border shadow-xl">
              <div className="text-4xl font-display font-bold text-primary mb-1">100%</div>
              <div className="text-sm font-medium text-muted-foreground uppercase tracking-wider">In-House Fabrication</div>
            </div>
          </div>

          <div className="space-y-8">
            <div>
              <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Built Tough. Built Bright. Built Here.</h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We don't just broker signs; we build them. Based in Pleasantville, NJ, All Signs LLC operates a full-service fabrication facility. From raw steel and aluminum to precision LEDs and acrylics, we control the entire process to guarantee quality.
              </p>
            </div>

            <div className="space-y-4">
              {[
                "Heavy-duty industrial materials for lasting durability",
                "Premium LED modules for maximum brightness and efficiency",
                "Expert installation and permitting handling",
                "Custom designs tailored to your architecture and brand"
              ].map((point, i) => (
                <div key={i} className="flex items-start gap-3">
                  <CheckCircle2 className="w-6 h-6 text-primary shrink-0" />
                  <span className="text-foreground">{point}</span>
                </div>
              ))}
            </div>

            <Button size="lg" className="mt-4 bg-white text-black hover:bg-gray-200">
              <a href="#contact">Discuss Your Project</a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
