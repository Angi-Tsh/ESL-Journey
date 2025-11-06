import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { GraduationCap, Menu, X } from "lucide-react";

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMobileMenuOpen(false);
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav 
        className={`sticky top-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? 'bg-background/95 backdrop-blur-md shadow-md border-b' 
            : 'bg-background/80 backdrop-blur-sm'
        }`}
        data-testid="navigation"
      >
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            <button 
              onClick={scrollToTop}
              className="flex items-center gap-2 hover-elevate rounded-md px-3 py-2 -ml-3"
              data-testid="button-home"
            >
              <GraduationCap className="w-6 h-6 text-primary" />
              <span className="font-semibold text-lg hidden sm:inline">Teach in Korea & Japan</span>
              <span className="font-semibold text-lg sm:hidden">ESL Guide</span>
            </button>

            <div className="hidden md:flex items-center gap-2">
              <Button 
                variant="ghost" 
                onClick={() => scrollToSection('epik')}
                data-testid="nav-link-epik"
              >
                EPIK
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => scrollToSection('jet')}
                data-testid="nav-link-jet"
              >
                JET
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => scrollToSection('timeline')}
                data-testid="nav-link-timeline"
              >
                Timeline
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => scrollToSection('documents')}
                data-testid="nav-link-documents"
              >
                Documents
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => scrollToSection('comparison')}
                data-testid="nav-link-comparison"
              >
                Compare
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => scrollToSection('resources')}
                data-testid="nav-link-resources"
              >
                Resources
              </Button>
            </div>

            <Button
              variant="ghost"
              size="icon"
              className="md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              data-testid="button-mobile-menu"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden border-t bg-background/98 backdrop-blur-md">
            <div className="px-6 py-4 space-y-2">
              <Button 
                variant="ghost" 
                className="w-full justify-start"
                onClick={() => scrollToSection('epik')}
                data-testid="mobile-nav-link-epik"
              >
                EPIK Program
              </Button>
              <Button 
                variant="ghost" 
                className="w-full justify-start"
                onClick={() => scrollToSection('jet')}
                data-testid="mobile-nav-link-jet"
              >
                JET Programme
              </Button>
              <Button 
                variant="ghost" 
                className="w-full justify-start"
                onClick={() => scrollToSection('timeline')}
                data-testid="mobile-nav-link-timeline"
              >
                Timeline
              </Button>
              <Button 
                variant="ghost" 
                className="w-full justify-start"
                onClick={() => scrollToSection('documents')}
                data-testid="mobile-nav-link-documents"
              >
                Documents
              </Button>
              <Button 
                variant="ghost" 
                className="w-full justify-start"
                onClick={() => scrollToSection('comparison')}
                data-testid="mobile-nav-link-comparison"
              >
                Comparison
              </Button>
              <Button 
                variant="ghost" 
                className="w-full justify-start"
                onClick={() => scrollToSection('resources')}
                data-testid="mobile-nav-link-resources"
              >
                Resources
              </Button>
            </div>
          </div>
        )}
      </nav>
    </>
  );
}
