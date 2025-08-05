import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Mail, Linkedin, Youtube, Music } from "lucide-react";

const socialLinks = [
  {
    name: "Email",
    icon: Mail,
    href: "mailto:contact@example.com",
    description: "Get in touch directly",
    gradient: "from-blue-500 to-blue-600"
  },
  {
    name: "LinkedIn",
    icon: Linkedin,
    href: "https://linkedin.com/in/your-profile",
    description: "Professional network",
    gradient: "from-blue-600 to-blue-700"
  },
  {
    name: "YouTube",
    icon: Youtube,
    href: "https://youtube.com/@your-channel",
    description: "Sales insights & tips",
    gradient: "from-red-500 to-red-600"
  },
  {
    name: "TikTok",
    icon: Music,
    href: "https://tiktok.com/@your-profile",
    description: "Quick sales tips",
    gradient: "from-pink-500 to-pink-600"
  }
];

const ContactSection = () => {
  return (
    <section className="py-20 bg-gradient-subtle relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-96 h-96 bg-neon-pink/5 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-neon-pink/5 rounded-full blur-3xl"></div>
      </div>
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Header */}
          <div className="mb-16 animate-fade-in">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
              Let's <span className="text-neon-pink">Connect</span>
            </h2>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto mb-8">
              Ready to discuss opportunities, share sales insights, or explore how we can 
              drive revenue growth together? I'd love to hear from you.
            </p>
            
            {/* Primary CTA */}
            <Button 
              variant="neon" 
              size="lg" 
              className="text-lg px-12 py-4 animate-glow-pulse mb-12"
            >
              Start a Conversation
            </Button>
          </div>
          
          {/* Social Links */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {socialLinks.map((link, index) => (
              <Card 
                key={link.name}
                className={`gradient-card border-0 shadow-card hover:shadow-elegant transition-all duration-500 hover:-translate-y-2 group cursor-pointer animate-scale-in`}
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-6 text-center">
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br ${link.gradient} flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <link.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-lg font-semibold text-foreground mb-2">
                    {link.name}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4">
                    {link.description}
                  </p>
                  
                  <Button 
                    variant="ghost" 
                    size="sm"
                    className="w-full group-hover:bg-neon-pink/10 group-hover:text-neon-pink transition-colors"
                    asChild
                  >
                    <a href={link.href} target="_blank" rel="noopener noreferrer">
                      Connect
                    </a>
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          
          {/* Footer message */}
          <div className="mt-16 animate-fade-in" style={{ animationDelay: '600ms' }}>
            <p className="text-muted-foreground">
              Available for new opportunities • Open to consulting projects • 
              <span className="text-neon-pink font-medium"> Always ready to talk sales</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;