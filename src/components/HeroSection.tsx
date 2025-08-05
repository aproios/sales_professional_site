import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-image.jpg";

const HeroSection = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-secondary to-background"></div>
      
      {/* Animated background elements */}
      <div className="absolute top-20 left-10 w-32 h-32 bg-neon-pink/10 rounded-full blur-xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-48 h-48 bg-neon-pink/5 rounded-full blur-2xl animate-pulse delay-1000"></div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="text-center lg:text-left space-y-8 animate-fade-in">
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold">
                <span className="block text-foreground">Closing Deals</span>
                <span className="block text-neon-pink bg-gradient-to-r from-neon-pink to-[hsl(var(--neon-pink-dark))] bg-clip-text text-transparent">
                  Building Revenue
                </span>
              </h1>
              <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl">
                SaaS Sales Professional with a proven track record of exceeding targets and driving exponential growth.
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <Button 
                variant="neon" 
                size="lg" 
                className="text-lg px-8 py-4 animate-glow-pulse"
              >
                View My Results
              </Button>
              <Button 
                variant="neon-outline" 
                size="lg" 
                className="text-lg px-8 py-4"
              >
                Get In Touch
              </Button>
            </div>
            
            {/* Stats */}
            <div className="grid grid-cols-3 gap-6 pt-8">
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-neon-pink">250%</div>
                <div className="text-sm text-muted-foreground">Quota Attainment</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-neon-pink">$2.5M+</div>
                <div className="text-sm text-muted-foreground">Revenue Generated</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="text-3xl font-bold text-neon-pink">95%</div>
                <div className="text-sm text-muted-foreground">Client Retention</div>
              </div>
            </div>
          </div>
          
          {/* Hero Image */}
          <div className="relative animate-scale-in delay-300">
            <div className="relative">
              <img 
                src={heroImage} 
                alt="SaaS Sales Professional" 
                className="w-full h-auto rounded-3xl shadow-elegant object-cover"
              />
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-t from-neon-pink/20 to-transparent"></div>
            </div>
            
            {/* Floating achievement cards */}
            <div className="absolute -top-6 -right-6 bg-card/90 backdrop-blur-sm rounded-2xl p-4 shadow-card animate-fade-in delay-700">
              <div className="text-2xl font-bold text-neon-pink">Top 1%</div>
              <div className="text-sm text-muted-foreground">Sales Rep</div>
            </div>
            
            <div className="absolute -bottom-6 -left-6 bg-card/90 backdrop-blur-sm rounded-2xl p-4 shadow-card animate-fade-in delay-1000">
              <div className="text-2xl font-bold text-neon-pink">150+</div>
              <div className="text-sm text-muted-foreground">Deals Closed</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;