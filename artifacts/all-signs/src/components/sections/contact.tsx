import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 bg-background relative border-t border-border/50">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl md:text-5xl font-display font-bold mb-6">Light Up Your Business.</h2>
            <p className="text-lg text-muted-foreground mb-12 max-w-md">
              Ready to stand out? Contact us today for a consultation and quote on your next signage project.
            </p>

            <div className="space-y-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center shrink-0">
                  <Phone className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">Call Us Directly</h4>
                  <a href="tel:6098390122" className="text-muted-foreground hover:text-primary transition-colors text-xl font-medium tracking-wide">
                    (609) 839-0122
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center shrink-0">
                  <MapPin className="w-5 h-5 text-foreground" />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">Fabrication Shop</h4>
                  <p className="text-muted-foreground">
                    28 Cambria Ave<br />
                    Pleasantville, NJ 08232
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-foreground" />
                </div>
                <div>
                  <h4 className="text-lg font-bold mb-1">Hours</h4>
                  <p className="text-muted-foreground">
                    Mon-Fri: 8:00 AM - 5:00 PM<br />
                    Sat-Sun: Closed
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-card p-8 rounded-3xl border border-border">
            <h3 className="text-2xl font-bold mb-6">Request a Quote</h3>
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">First Name</label>
                  <Input placeholder="John" className="bg-background" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Last Name</label>
                  <Input placeholder="Doe" className="bg-background" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Email</label>
                <Input type="email" placeholder="john@example.com" className="bg-background" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Phone</label>
                <Input type="tel" placeholder="(555) 123-4567" className="bg-background" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Project Details</label>
                <Textarea placeholder="Tell us what you're looking for..." className="min-h-[120px] bg-background" />
              </div>
              <Button type="submit" className="w-full h-12 text-base bg-primary hover:bg-primary/90">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
