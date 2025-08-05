import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { 
  Code2, 
  Globe, 
  BarChart3, 
  Shield, 
  Database,
  Smartphone,
  Server,
  Palette
} from "lucide-react";

const SkillsSection = () => {
  const skillCategories = [
    {
      title: "Programming & Development",
      icon: Code2,
      skills: [
        "Python",
        "Java", 
        "JavaScript",
        "PHP",
        "Django",
        "Flutter"
      ]
    },
    {
      title: "Web Technologies",
      icon: Globe,
      skills: [
        "HTML/CSS",
        "JavaScript",
        "React",
        "PHP",
        "RESTful APIs",
        "Firebase"
      ]
    },
    {
      title: "Data Analysis",
      icon: BarChart3,
      skills: [
        "SQL",
        "R Programming",
        "Tableau",
        "Data Cleaning",
        "Spreadsheets",
        "Data Visualization"
      ]
    },
    {
      title: "Cybersecurity & Networking",
      icon: Shield,
      skills: [
        "Active Directory",
        "Network Security",
        "Infrastructure Support",
        "System Administration",
        "Risk Assessment",
        "Security Protocols"
      ]
    }
  ];

  return (
    <section id="skills" className="py-20 bg-secondary">
      <div className="container px-4 mx-auto">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Technical Skills
            </h2>
            <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Expertise across the full technology stack, from frontend design to backend infrastructure
            </p>
          </div>

          {/* Skills Grid */}
          <div className="grid md:grid-cols-2 gap-8">
            {skillCategories.map((category, categoryIndex) => {
              const Icon = category.icon;
              return (
                <Card 
                  key={categoryIndex} 
                  className="gradient-card shadow-card hover-lift animate-scale-in"
                  style={{ animationDelay: `${categoryIndex * 0.2}s` }}
                >
                  <CardHeader className="pb-4">
                    <CardTitle className="flex items-center gap-3 text-primary text-xl">
                      <div className="bg-gradient-primary text-white p-2 rounded-lg">
                        <Icon className="h-6 w-6" />
                      </div>
                      {category.title}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-3">
                      {category.skills.map((skill, skillIndex) => (
                        <div 
                          key={skillIndex} 
                          className="animate-fade-in-up bg-card/50 rounded-lg p-3 border border-border/50 hover:border-primary/30 transition-colors"
                          style={{ animationDelay: `${(categoryIndex * 0.2) + (skillIndex * 0.1)}s` }}
                        >
                          <span className="font-medium text-foreground text-sm">{skill}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Additional Skills Icons */}
          <div className="mt-16 animate-fade-in-up">
            <h3 className="text-2xl font-semibold text-center text-primary mb-8">
              Technologies I Work With
            </h3>
            <div className="flex flex-wrap justify-center gap-6">
              {[
                { icon: Database, label: "Database Management", color: "bg-gradient-to-br from-orange-500 to-red-600 text-white" },
                { icon: Smartphone, label: "Mobile Development", color: "bg-gradient-to-br from-green-500 to-teal-600 text-white" },
                { icon: Server, label: "Backend Systems", color: "bg-gradient-to-br from-purple-500 to-indigo-600 text-white" },
                { icon: Palette, label: "UI/UX Design", color: "bg-gradient-to-br from-pink-500 to-rose-600 text-white" },
                { icon: Globe, label: "Web Development", color: "bg-gradient-to-br from-blue-500 to-cyan-600 text-white" },
                { icon: Shield, label: "Security", color: "bg-gradient-to-br from-red-500 to-orange-600 text-white" }
              ].map((tech, index) => {
                const Icon = tech.icon;
                return (
                  <div 
                    key={index}
                    className="flex flex-col items-center p-4 rounded-lg bg-card shadow-card hover-lift transition-smooth group"
                  >
                    <div className={`${tech.color} p-3 rounded-lg mb-2 group-hover:shadow-glow transition-smooth`}>
                      <Icon className="h-8 w-8" />
                    </div>
                    <span className="text-sm text-muted-foreground text-center">{tech.label}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;