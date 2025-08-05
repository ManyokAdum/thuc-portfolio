import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Languages } from "lucide-react";

const LanguagesSection = () => {
  const languages = [
    {
      name: "English",
      level: "Fluent",
      proficiency: 95,
      flag: "🇺🇸"
    },
    {
      name: "Dinka",
      level: "Fluent",
      proficiency: 100,
      flag: "🇸🇸"
    },
    {
      name: "Arabic (Juba)",
      level: "Good",
      proficiency: 75,
      flag: "🇸🇸"
    }
  ];

  const getProficiencyColor = (level: string) => {
    switch (level) {
      case "Fluent":
        return "text-green-600";
      case "Good":
        return "text-primary";
      case "Basic":
        return "text-yellow-600";
      default:
        return "text-gray-600";
    }
  };

  return (
    <section id="languages" className="py-16 bg-secondary">
      <div className="container px-4 mx-auto">
        <div className="max-w-4xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12 animate-fade-in-up">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
              Languages
            </h2>
            <div className="w-16 h-1 bg-gradient-primary mx-auto mb-6"></div>
            <p className="text-lg text-muted-foreground">
              Multilingual communication capabilities
            </p>
          </div>

          {/* Languages Grid */}
          <div className="grid md:grid-cols-3 gap-6">
            {languages.map((language, index) => (
              <Card 
                key={index} 
                className="gradient-card shadow-card hover-lift animate-scale-in"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardContent className="p-6 text-center">
                  <div className="mb-4">
                    <div className="text-4xl mb-3">{language.flag}</div>
                    <h3 className="text-xl font-semibold text-primary mb-2">
                      {language.name}
                    </h3>
                    <span className={`text-sm font-medium ${getProficiencyColor(language.level)}`}>
                      {language.level}
                    </span>
                  </div>
                  
                  <div className="mb-3">
                    <Progress 
                      value={language.proficiency} 
                      className="h-2 bg-muted"
                    />
                  </div>
                  
                  <div className="text-sm text-muted-foreground">
                    {language.proficiency}% Proficiency
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Additional Info */}
          <div className="text-center mt-8 animate-fade-in-up">
            <Card className="gradient-card shadow-card max-w-2xl mx-auto">
              <CardContent className="p-6">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <div className="bg-gradient-primary text-white p-2 rounded-lg">
                    <Languages className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-primary">
                    Global Communication
                  </h3>
                </div>
                <p className="text-muted-foreground">
                  Effective communication across multiple languages enables me to work 
                  with diverse teams and serve clients from different cultural backgrounds.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LanguagesSection;