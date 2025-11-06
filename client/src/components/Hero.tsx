import { Button } from "@/components/ui/button";
import { GraduationCap, MapPin } from "lucide-react";
import heroImage from "@assets/generated_images/Classroom_teaching_scene_Asia_96e2aaf0.png";

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="relative text-primary-foreground overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${heroImage})` }}
      ></div>
      <div className="absolute inset-0 bg-gradient-to-br from-black/80 via-black/70 to-black/75"></div>
      
      <div className="relative max-w-7xl mx-auto px-6 py-24 sm:py-32 lg:py-40">
        <div className="text-center">
          <div className="flex items-center justify-center gap-2 mb-6">
            <GraduationCap className="w-12 h-12" />
          </div>
          
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight mb-6">
            Teach English in Korea & Japan
          </h1>
          
          <p className="text-xl sm:text-2xl mb-4 text-primary-foreground/90 max-w-3xl mx-auto">
            Complete Guide for South African Teachers
          </p>
          
          <p className="text-lg mb-12 text-primary-foreground/80 max-w-2xl mx-auto">
            Everything you need to know about applying to the EPIK Program (South Korea) 
            and JET Programme (Japan). Requirements, timelines, documents, and step-by-step guidance.
          </p>
          
          <div className="flex flex-wrap gap-4 justify-center">
            <Button 
              size="lg"
              onClick={() => scrollToSection('epik')}
              className="min-h-12 px-8 text-base bg-accent text-accent-foreground border border-accent-border"
              data-testid="button-epik-program"
            >
              <MapPin className="w-5 h-5 mr-2" />
              EPIK Program (Korea)
            </Button>
            <Button 
              size="lg"
              variant="outline"
              onClick={() => scrollToSection('jet')}
              className="min-h-12 px-8 text-base backdrop-blur-sm bg-background/10"
              data-testid="button-jet-program"
            >
              <MapPin className="w-5 h-5 mr-2" />
              JET Programme (Japan)
            </Button>
          </div>
          
          <div className="mt-12 flex items-center justify-center gap-2 text-sm text-primary-foreground/70">
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <span>Updated for 2025/2026 Application Cycles</span>
          </div>
        </div>
      </div>
    </section>
  );
}
