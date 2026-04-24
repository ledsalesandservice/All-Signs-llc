import logoImg from '@assets/image_1776994760448.png';

export function Footer() {
  return (
    <footer className="bg-black py-12 border-t border-border text-center md:text-left">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col items-center md:items-start gap-4">
            <img src={logoImg} alt="All Signs LLC" className="h-12 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all" />
            <p className="text-muted-foreground text-sm">
              Professional Sign Fabrication.<br />Serving Pleasantville, NJ and surrounding areas.
            </p>
          </div>
          
          <div className="text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} All Signs LLC. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
