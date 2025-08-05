import { useEffect, useRef, useState } from "react";

interface Experience {
  company: string;
  role: string;
  period: string;
  achievements: string[];
  metrics: {
    label: string;
    value: string;
  }[];
}

const experiences: Experience[] = [
  {
    company: "TechFlow Solutions",
    role: "Senior Sales Executive",
    period: "2022 - Present",
    achievements: [
      "Exceeded annual quota by 180% for two consecutive years",
      "Built and managed enterprise pipeline worth $5M+",
      "Led implementation of new CRM system increasing team efficiency by 40%"
    ],
    metrics: [
      { label: "Revenue Generated", value: "$1.2M" },
      { label: "Deal Size Average", value: "$85K" },
      { label: "Close Rate", value: "32%" }
    ]
  },
  {
    company: "CloudScale Inc",
    role: "Sales Development Representative",
    period: "2020 - 2022",
    achievements: [
      "Promoted to SDR Team Lead within 8 months",
      "Generated 250+ qualified leads monthly",
      "Achieved 95% meeting show rate through strategic outreach"
    ],
    metrics: [
      { label: "Leads Generated", value: "3000+" },
      { label: "Meetings Booked", value: "450+" },
      { label: "Conversion Rate", value: "15%" }
    ]
  },
  {
    company: "StartupBoost",
    role: "Junior Sales Associate",
    period: "2019 - 2020",
    achievements: [
      "Fastest ramp to full productivity in company history",
      "Consistently ranked top 3 performer in team of 12",
      "Developed prospecting methodology adopted company-wide"
    ],
    metrics: [
      { label: "Deals Closed", value: "85" },
      { label: "Quota Attainment", value: "145%" },
      { label: "Customer Satisfaction", value: "4.9/5" }
    ]
  }
];

const ExperienceCard = ({ experience, index, isVisible }: { experience: Experience; index: number; isVisible: boolean }) => {
  return (
    <div 
      className={`relative transition-all duration-700 delay-${index * 200} ${
        isVisible 
          ? 'opacity-100 translate-x-0' 
          : index % 2 === 0 
            ? 'opacity-0 -translate-x-20' 
            : 'opacity-0 translate-x-20'
      }`}
    >
      {/* Timeline connector */}
      <div className="absolute left-8 top-0 w-0.5 h-full bg-border"></div>
      <div className={`absolute left-6 top-8 w-4 h-4 rounded-full transition-all duration-500 ${
        isVisible ? 'bg-neon-pink shadow-glow scale-100' : 'bg-muted scale-75'
      }`}></div>
      
      <div className="ml-16 mb-12">
        <div className="gradient-card rounded-3xl p-8 shadow-card hover:shadow-elegant transition-all duration-300 hover:-translate-y-2">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <div>
              <h3 className="text-2xl font-bold text-foreground mb-2">{experience.role}</h3>
              <p className="text-xl text-neon-pink font-semibold">{experience.company}</p>
            </div>
            <span className="text-muted-foreground font-medium mt-2 md:mt-0">{experience.period}</span>
          </div>
          
          {/* Achievements */}
          <div className="mb-6">
            <h4 className="text-lg font-semibold text-foreground mb-3">Key Achievements</h4>
            <ul className="space-y-2">
              {experience.achievements.map((achievement, i) => (
                <li key={i} className="flex items-start gap-3 text-muted-foreground">
                  <div className="w-2 h-2 rounded-full bg-neon-pink mt-2 flex-shrink-0"></div>
                  <span>{achievement}</span>
                </li>
              ))}
            </ul>
          </div>
          
          {/* Metrics */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {experience.metrics.map((metric, i) => (
              <div key={i} className="text-center md:text-left">
                <div className="text-2xl font-bold text-neon-pink">{metric.value}</div>
                <div className="text-sm text-muted-foreground">{metric.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const ExperienceSection = () => {
  const [visibleCards, setVisibleCards] = useState<Set<number>>(new Set());
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const cardIndex = parseInt(entry.target.getAttribute('data-index') || '0');
            setVisibleCards(prev => new Set([...prev, cardIndex]));
          }
        });
      },
      { threshold: 0.3 }
    );

    const cards = sectionRef.current?.querySelectorAll('[data-index]');
    cards?.forEach(card => observer.observe(card));

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 bg-gradient-subtle">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Sales <span className="text-neon-pink">Journey</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            From junior associate to senior executive, here's how I've consistently delivered 
            exceptional results and driven revenue growth across different organizations.
          </p>
        </div>
        
        <div className="max-w-4xl mx-auto relative">
          {experiences.map((experience, index) => (
            <div key={index} data-index={index}>
              <ExperienceCard 
                experience={experience} 
                index={index}
                isVisible={visibleCards.has(index)}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;