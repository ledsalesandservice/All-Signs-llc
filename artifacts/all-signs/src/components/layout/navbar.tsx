import { Link } from "wouter";
import { Phone, MapPin, Menu, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import logoImg from '@assets/image_1776994760448.png';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border/50">
      <div className="container mx-auto px-4 h-20 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 relative z-10">
          <img src={logoImg} alt="All Signs LLC" className="h-12 w-auto" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          <a href="#services" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Services</a>
          <a href="#about" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Our Craft</a>
          <a href="#gallery" className="text-sm font-medium text-muted-foreground hover:text-primary transition-colors">Work</a>
          <div className="flex items-center gap-2 text-sm font-medium text-primary">
            <Phone className="w-4 h-4" />
            (609) 839-0122
          </div>
          <Button asChild className="bg-primary text-primary-foreground hover:bg-primary/90 shadow-[0_0_15px_rgba(255,100,0,0.5)]">
            <a href="#contact">Get a Quote</a>
          </Button>
        </nav>

        {/* Mobile Toggle */}
        <button className="md:hidden relative z-10 text-foreground" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="fixed inset-0 bg-background/95 backdrop-blur-xl z-0 flex flex-col items-center justify-center gap-8 animate-in fade-in duration-200">
            <a href="#services" onClick={() => setIsOpen(false)} className="text-2xl font-display font-bold text-foreground">Services</a>
            <a href="#about" onClick={() => setIsOpen(false)} className="text-2xl font-display font-bold text-foreground">Our Craft</a>
            <a href="#gallery" onClick={() => setIsOpen(false)} className="text-2xl font-display font-bold text-foreground">Work</a>
            <a href="#contact" onClick={() => setIsOpen(false)} className="text-2xl font-display font-bold text-primary">Get a Quote</a>
            <div className="flex flex-col items-center gap-4 mt-8 text-muted-foreground">
              <div className="flex items-center gap-2">
                <Phone className="w-5 h-5" />
                (609) 839-0122
              </div>
              <div className="flex items-center gap-2 text-center max-w-[200px]">
                <MapPin className="w-5 h-5 shrink-0" />
                28 Cambria Ave, Pleasantville, NJ 08232
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
