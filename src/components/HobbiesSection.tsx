import { Card, CardContent } from "@/components/ui/card";
import { 
  Code2, 
  BarChart3, 
  PenTool, 
  BookOpen, 
  Play, 
  Trophy,
  Heart,
  Lightbulb
} from "lucide-react";

const HobbiesSection = () => {
  const hobbies = [
    {
      name: "Coding",
      description: "Exploring new technologies and building innovative solutions",
      icon: Code2,
      color: "from-primary to-primary-light"
    },
    {
      name: "Data Analysis",
      description: "Discovering insights and patterns in complex datasets",
      icon: BarChart3,
      color: "from-green-500 to-teal-600"
    },
    {
      name: "Writing",
      description: "Crafting essays and poetry to express creativity",
      icon: PenTool,
      color: "from-orange-500 to-red-600"
    },
    {
      name: "Reading",
      description: "Continuous learning through books and technical articles",
      icon: BookOpen,
      color: "from-primary-light to-primary"
    },
    {
      name: "Volleyball",
      description: "Staying active and building teamwork skills",
      icon: Play,
      color: "from-yellow-500 to-orange-600"
    },
    {
      name: "Chess",
      description: "Strategic thinking and mental challenge",
      icon: Trophy,
      color: "from-gray-600 to-gray-800"
    }
  ];

  return (
    <section id="hobbies" className="py-16 bg-background">
      <div className="container px-4 mx-auto">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Hobbies & Interests
            </h2>
            <div className="w-16 h-1 bg-gradient-primary mx-auto mb-6"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Beyond coding, I pursue diverse interests that fuel creativity and maintain work-life balance
            </p>
          </div>

          {/* Hobbies Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
            {hobbies.map((hobby, index) => {
              const Icon = hobby.icon;
              return (
                <Card 
                  key={index} 
                  className="gradient-card shadow-card hover-lift group animate-scale-in"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardContent className="p-6 text-center">
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-lg bg-gradient-to-br ${hobby.color} flex items-center justify-center shadow-lg group-hover:shadow-glow transition-smooth`}>
                      <Icon className="h-8 w-8 text-white" />
                    </div>
                    <h3 className="text-lg font-semibold text-primary mb-2">
                      {hobby.name}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {hobby.description}
                    </p>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Personal Philosophy */}
          <div className="animate-fade-in-up">
            <Card className="gradient-card shadow-card max-w-4xl mx-auto">
              <CardContent className="p-8">
                <div className="text-center mb-6">
                  <div className="flex items-center justify-center gap-3 mb-4">
                    <div className="bg-gradient-primary text-white p-3 rounded-lg">
                      <Heart className="h-6 w-6" />
                    </div>
                    <h3 className="text-2xl font-semibold text-primary">
                      Personal Philosophy
                    </h3>
                  </div>
                </div>
                
                <div className="grid md:grid-cols-2 gap-8">
                  <div className="text-center">
                    <div className="bg-gradient-to-br from-primary to-primary-light text-white p-3 rounded-lg w-12 h-12 flex items-center justify-center mx-auto mb-4">
                      <Lightbulb className="h-6 w-6" />
                    </div>
                    <h4 className="text-lg font-semibold text-primary mb-2">
                      Continuous Learning
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      I believe in lifelong learning and staying curious about new technologies, 
                      methodologies, and ways to improve both personally and professionally.
                    </p>
                  </div>
                  
                  <div className="text-center">
                    <div className="bg-gradient-to-br from-green-500 to-teal-600 text-white p-3 rounded-lg w-12 h-12 flex items-center justify-center mx-auto mb-4">
                      <Trophy className="h-6 w-6" />
                    </div>
                    <h4 className="text-lg font-semibold text-primary mb-2">
                      Excellence Through Balance
                    </h4>
                    <p className="text-muted-foreground text-sm">
                      Pursuing diverse interests helps maintain creativity and perspective, 
                      which ultimately contributes to better problem-solving in technical work.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HobbiesSection;