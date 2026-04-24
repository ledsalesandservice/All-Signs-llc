import { Link } from "wouter";
import { Phone, Menu, X, ArrowUpRight } from "lucide-react";
import { useState } from "react";
import logoImg from '@assets/image_1776994760448.png';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/90 backdrop-blur-md border-b border-border font-mono">
      <div className="container mx-auto flex items-stretch h-20">
        
        {/* Logo Section */}
        <Link href="/" className="flex items-center px-6 border-r border-border hover:bg-white/5 transition-colors group">
          <img src={logoImg} alt="All Signs LLC" className="h-10 w-auto group-hover:opacity-80 transition-opacity invert" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex flex-1">
          <a href="#specs" className="flex items-center justify-center px-8 border-r border-border text-xs uppercase tracking-widest text-muted-foreground hover:text-primary hover:bg-primary/5 transition-all">
            [01] Specs
          </a>
          <a href="#fabrication" className="flex items-center justify-center px-8 border-r border-border text-xs uppercase tracking-widest text-muted-foreground hover:text-primary hover:bg-primary/5 transition-all">
            [02] Fabrication
          </a>
          <a href="#gallery" className="flex items-center justify-center px-8 border-r border-border text-xs uppercase tracking-widest text-muted-foreground hover:text-primary hover:bg-primary/5 transition-all">
            [03] Schematics
          </a>
          
          <div className="flex-1" /> {/* Spacer */}

          <div className="flex items-center px-8 border-l border-border text-xs text-muted-foreground gap-2 bg-blueprint-grid-small">
            <Phone className="w-3 h-3 text-primary" />
            <a href="tel:6098390122" className="hover:text-primary transition-colors">SYS.COMM: 609.839.0122</a>
          </div>
          
          <a href="#contact" className="flex items-center justify-center px-8 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all gap-2 tech-corner">
            Init Sequence <ArrowUpRight className="w-4 h-4" />
          </a>
        </nav>

        {/* Mobile Toggle */}
        <div className="flex-1 flex justify-end md:hidden">
          <button className="px-6 border-l border-border flex items-center text-primary" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <div className="fixed top-20 left-0 right-0 bg-background border-b border-border z-40 flex flex-col font-mono text-sm uppercase tracking-widest">
            <a href="#specs" onClick={() => setIsOpen(false)} className="px-6 py-4 border-b border-border flex justify-between items-center text-foreground hover:text-primary">
              <span className="text-muted-foreground">[01]</span> Specs
            </a>
            <a href="#fabrication" onClick={() => setIsOpen(false)} className="px-6 py-4 border-b border-border flex justify-between items-center text-foreground hover:text-primary">
              <span className="text-muted-foreground">[02]</span> Fabrication
            </a>
            <a href="#gallery" onClick={() => setIsOpen(false)} className="px-6 py-4 border-b border-border flex justify-between items-center text-foreground hover:text-primary">
              <span className="text-muted-foreground">[03]</span> Schematics
            </a>
            <a href="#contact" onClick={() => setIsOpen(false)} className="px-6 py-4 border-b border-border flex justify-between items-center bg-primary text-primary-foreground font-bold">
              Init Sequence <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        )}
      </div>
    </header>
  );
}
