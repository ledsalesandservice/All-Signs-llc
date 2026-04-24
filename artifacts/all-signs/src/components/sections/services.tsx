import { 
  Type, 
  MonitorPlay, 
  Layers, 
  Sun, 
  Store, 
  Briefcase 
} from "lucide-react";

const services = [
  {
    icon: Type,
    title: "Channel Letters",
    description: "3D illuminated lettering that gives your storefront a premium, high-visibility presence day and night."
  },
  {
    icon: MonitorPlay,
    title: "LED Video Walls",
    description: "Indoor and outdoor programmable digital displays to showcase dynamic content and drive foot traffic."
  },
  {
    icon: Layers,
    title: "Push-Through Signs",
    description: "Elegant architectural signs with precision-cut acrylic pushing through metal for a sophisticated glow."
  },
  {
    icon: Store,
    title: "Custom Awnings",
    description: "Durable, weather-resistant commercial awnings customized with your brand graphics and colors."
  },
  {
    icon: Sun,
    title: "Vinyl Graphics",
    description: "High-impact window, wall, and vehicle wraps that transform blank spaces into marketing assets."
  },
  {
    icon: Briefcase,
    title: "Business Signage",
    description: "Comprehensive signage solutions including monument signs, pylon signs, and wayfinding systems."
  }
];

export function Services() {
  return (
    <section id="services" className="py-24 bg-card relative">
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/20 to-transparent" />
      
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Capabilities & Craft</h2>
          <p className="text-muted-foreground text-lg">
            We fabricate every type of commercial signage in-house, ensuring precision quality and industrial durability.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, i) => (
            <div 
              key={i} 
              className="group p-8 rounded-2xl bg-background border border-border hover:border-primary/50 transition-colors relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="w-14 h-14 rounded-xl bg-card border border-border flex items-center justify-center mb-6 text-primary group-hover:scale-110 transition-transform group-hover:shadow-[0_0_15px_rgba(255,100,0,0.3)]">
                <service.icon className="w-6 h-6" />
              </div>
              
              <h3 className="text-xl font-bold mb-3">{service.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {service.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
