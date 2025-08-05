import { Button } from "@/components/ui/button";
import { ArrowDown, Mail } from "lucide-react";
import adumHeadshot from "@/assets/Adum.JPG";

interface HeroSectionProps {
  onViewWork: () => void;
}

const HeroSection = ({ onViewWork }: HeroSectionProps) => {
  return (
    <section className="min-h-screen flex items-end justify-center gradient-hero relative overflow-hidden pt-16 pb-20">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-pattern opacity-5"></div>
      
      <div className="container px-4 mx-auto text-center relative z-10">
        <div className="max-w-4xl mx-auto">
          {/* Profile Image */}
          <div className="mb-12 animate-fade-in-up">
            <div className="w-48 h-48 mx-auto rounded-full overflow-hidden shadow-glow hover-lift">
              <img 
                src={adumHeadshot} 
                alt="Adum Abraham Manyok" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Main Content */}
          <div className="space-y-8 animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
              Adum Abraham
              <span className="block text-yellow-600">Manyok</span>
            </h1>
            
            <h2 className="text-2xl md:text-3xl font-light text-white/90 mb-8">
              Full-Stack Software Engineer
            </h2>
            
            <p className="text-xl md:text-2xl text-white/80 max-w-2xl mx-auto leading-relaxed mb-8">
              Transforming ideas into scalable digital solutions
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-16 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <Button 
              size="lg" 
              onClick={onViewWork}
              className="bg-white text-primary hover:bg-white/90 transition-smooth text-lg px-8 py-6 hover-lift"
            >
              View My Work
              <ArrowDown className="ml-2 h-5 w-5" />
            </Button>
            
            <Button 
              size="lg"
              className="bg-white text-primary hover:bg-white/90 transition-smooth text-lg px-8 py-6 hover-lift"
            >
              Contact Me
              <Mail className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ArrowDown className="h-6 w-6 text-white/60" />
      </div>
    </section>
  );
};

export default HeroSection;