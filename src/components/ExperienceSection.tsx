import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Building2, 
  Calendar, 
  MapPin, 
  HardDrive, 
  Network, 
  Users, 
  Settings,
  Wifi
} from "lucide-react";

const ExperienceSection = () => {
  const experiences = [
    {
      company: "Zain Telecommunications",
      position: "Software Engineering Intern",
      location: "Nairobi, Kenya",
      duration: "July 2023 - October 2023",
      type: "Internship",
      description: "Comprehensive internship focused on telecommunications infrastructure, data center operations, and customer support systems.",
      achievements: [
        {
          title: "Data Center Operations",
          description: "Managed disk swapping and equipment maintenance for critical infrastructure",
          icon: HardDrive
        },
        {
          title: "Telecommunication Infrastructure Support",
          description: "Supported DSL systems and airtime flow hierarchies optimization",
          icon: Network
        },
        {
          title: "Customer Service & Network Support",
          description: "Provided technical assistance using Ericsson CX platform",
          icon: Users
        },
        {
          title: "Active Directory Administration",
          description: "Managed user accounts and security protocols",
          icon: Settings
        },
        {
          title: "Software & System Maintenance",
          description: "Performed system updates and software installations",
          icon: Settings
        },
        {
          title: "Network Device Management",
          description: "Executed D-Link equipment upgrades and configuration",
          icon: Wifi
        }
      ],
      technologies: [
        "Active Directory",
        "Ericsson CX",
        "DSL Systems",
        "Network Management",
        "System Administration",
        "Hardware Maintenance"
      ]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-background">
      <div className="container px-4 mx-auto">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Professional Experience
            </h2>
            <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Hands-on experience in telecommunications, infrastructure management, and customer support
            </p>
          </div>

          {/* Experience Cards */}
          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <Card 
                key={index} 
                className="gradient-card shadow-elegant hover-lift animate-fade-in-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardHeader className="pb-6">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex items-start gap-4">
                      <div className="bg-gradient-primary text-white p-3 rounded-lg">
                        <Building2 className="h-8 w-8" />
                      </div>
                      <div>
                        <CardTitle className="text-2xl text-primary mb-2">
                          {exp.position}
                        </CardTitle>
                        <h3 className="text-xl font-semibold text-foreground mb-2">
                          {exp.company}
                        </h3>
                        <div className="flex flex-wrap gap-4 text-muted-foreground">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            <span className="text-sm">{exp.duration}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            <span className="text-sm">{exp.location}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <Badge variant="secondary" className="px-4 py-2 text-sm">
                      {exp.type}
                    </Badge>
                  </div>
                </CardHeader>

                <CardContent>
                  <p className="text-muted-foreground mb-8 text-lg leading-relaxed">
                    {exp.description}
                  </p>

                  {/* Key Achievements */}
                  <div className="mb-8">
                    <h4 className="text-lg font-semibold text-primary mb-6">
                      Key Responsibilities & Achievements
                    </h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      {exp.achievements.map((achievement, achIndex) => {
                        const Icon = achievement.icon;
                        return (
                          <div 
                            key={achIndex}
                            className="flex items-start gap-3 p-4 rounded-lg bg-secondary/50 hover:bg-secondary transition-smooth"
                          >
                            <div className="bg-primary text-white p-2 rounded-md">
                              <Icon className="h-4 w-4" />
                            </div>
                            <div className="flex-1">
                              <h5 className="font-medium text-foreground mb-1">
                                {achievement.title}
                              </h5>
                              <p className="text-sm text-muted-foreground">
                                {achievement.description}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Technologies Used */}
                  <div>
                    <h4 className="text-lg font-semibold text-primary mb-4">
                      Technologies & Tools
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <Badge 
                          key={techIndex} 
                          variant="outline" 
                          className="border-primary text-primary hover:bg-primary hover:text-white transition-smooth"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-12 animate-fade-in-up">
            <Card className="gradient-card shadow-card max-w-2xl mx-auto">
              <CardContent className="p-8">
                <h3 className="text-2xl font-semibold text-primary mb-4">
                  Ready for New Challenges
                </h3>
                <p className="text-muted-foreground mb-6">
                  I'm actively seeking opportunities to contribute my skills and experience 
                  to innovative projects and dynamic teams.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <a 
                    href="mailto:adummanyok96@gmail.com"
                    className="inline-flex items-center justify-center px-6 py-3 border border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition-smooth"
                  >
                    Let's Connect
                  </a>
                  <a 
                    href="#"
                    className="inline-flex items-center justify-center px-6 py-3 border border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition-smooth"
                  >
                    View Resume
                  </a>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExperienceSection;