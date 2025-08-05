import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowRight, DollarSign, Target, Users, TrendingUp } from "lucide-react";

interface Story {
  title: string;
  challenge: string;
  solution: string;
  result: string;
  metrics: {
    icon: any;
    label: string;
    value: string;
  }[];
  tags: string[];
}

const stories: Story[] = [
  {
    title: "The Million Dollar Enterprise Deal",
    challenge: "A Fortune 500 company was hesitant to switch from their legacy system due to integration concerns and past vendor disappointments.",
    solution: "Conducted a comprehensive discovery process, arranged technical workshops with our engineering team, and created a detailed migration roadmap with risk mitigation strategies.",
    result: "Closed the largest deal in company history with a 3-year contract worth $1.2M, establishing a new enterprise segment for our product.",
    metrics: [
      { icon: DollarSign, label: "Deal Value", value: "$1.2M" },
      { icon: Target, label: "Sales Cycle", value: "8 months" },
      { icon: Users, label: "Stakeholders", value: "12" },
      { icon: TrendingUp, label: "Expansion", value: "45%" }
    ],
    tags: ["Enterprise", "Long Sales Cycle", "Technical Sale"]
  },
  {
    title: "Turning Around a Lost Customer",
    challenge: "Key client was planning to churn due to poor onboarding experience and lack of perceived value from our platform.",
    solution: "Initiated immediate damage control, conducted stakeholder interviews, redesigned their implementation plan, and personally managed their success for 90 days.",
    result: "Not only retained the client but expanded their contract by 200%, turning them into a case study and reference customer.",
    metrics: [
      { icon: DollarSign, label: "Saved Revenue", value: "$350K" },
      { icon: Target, label: "Expansion", value: "200%" },
      { icon: Users, label: "Satisfaction", value: "9.5/10" },
      { icon: TrendingUp, label: "Referrals", value: "3" }
    ],
    tags: ["Customer Success", "Retention", "Upsell"]
  },
  {
    title: "Breaking Into New Vertical",
    challenge: "Company wanted to expand into healthcare vertical but had no existing customers or case studies in the space.",
    solution: "Researched healthcare compliance requirements, partnered with solutions engineering to develop healthcare-specific features, and identified early adopters willing to pilot.",
    result: "Successfully penetrated healthcare market, closing 5 deals worth $650K total and establishing our healthcare go-to-market playbook.",
    metrics: [
      { icon: DollarSign, label: "Pipeline Value", value: "$650K" },
      { icon: Target, label: "Deals Closed", value: "5" },
      { icon: Users, label: "Market Entry", value: "Healthcare" },
      { icon: TrendingUp, label: "Follow-up Leads", value: "25+" }
    ],
    tags: ["Market Expansion", "Vertical Strategy", "First Deals"]
  }
];

const StoryCard = ({ story, index }: { story: Story; index: number }) => {
  return (
    <Card className={`gradient-card border-0 shadow-card hover:shadow-elegant transition-all duration-500 hover:-translate-y-2 animate-fade-in`} style={{ animationDelay: `${index * 200}ms` }}>
      <CardHeader className="pb-4">
        <CardTitle className="text-2xl font-bold text-foreground mb-4">
          {story.title}
        </CardTitle>
        <div className="flex flex-wrap gap-2 mb-4">
          {story.tags.map((tag, i) => (
            <span 
              key={i} 
              className="px-3 py-1 bg-neon-pink/10 text-neon-pink text-sm rounded-full border border-neon-pink/20"
            >
              {tag}
            </span>
          ))}
        </div>
      </CardHeader>
      
      <CardContent className="space-y-6">
        {/* Story sections */}
        <div className="space-y-4">
          <div>
            <h4 className="font-semibold text-foreground mb-2 text-sm uppercase tracking-wide">Challenge</h4>
            <p className="text-muted-foreground leading-relaxed">{story.challenge}</p>
          </div>
          
          <div>
            <h4 className="font-semibold text-foreground mb-2 text-sm uppercase tracking-wide">Solution</h4>
            <p className="text-muted-foreground leading-relaxed">{story.solution}</p>
          </div>
          
          <div>
            <h4 className="font-semibold text-foreground mb-2 text-sm uppercase tracking-wide">Result</h4>
            <p className="text-muted-foreground leading-relaxed">{story.result}</p>
          </div>
        </div>
        
        {/* Metrics */}
        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
          {story.metrics.map((metric, i) => (
            <div key={i} className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-lg bg-neon-pink/10 flex items-center justify-center">
                <metric.icon className="w-4 h-4 text-neon-pink" />
              </div>
              <div>
                <div className="font-bold text-foreground">{metric.value}</div>
                <div className="text-xs text-muted-foreground">{metric.label}</div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

const SalesStoriesSection = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Sales <span className="text-neon-pink">Success Stories</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Real deals, real challenges, real results. Here are some of the most impactful 
            sales stories that showcase strategic thinking and execution excellence.
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8 mb-12">
          {stories.map((story, index) => (
            <StoryCard key={index} story={story} index={index} />
          ))}
        </div>
        
        <div className="text-center animate-fade-in" style={{ animationDelay: '800ms' }}>
          <Button variant="neon-outline" size="lg" className="group">
            View More Case Studies
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default SalesStoriesSection;