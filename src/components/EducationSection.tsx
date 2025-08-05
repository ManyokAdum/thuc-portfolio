import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  GraduationCap, 
  Award, 
  School, 
  Calendar, 
  MapPin,
  BookOpen,
  Trophy
} from "lucide-react";

const EducationSection = () => {
  const education = [
    {
      institution: "Kenya Methodist University",
      degree: "Bachelor of Science in Computer Information Systems",
      location: "Nairobi, Kenya",
      duration: "2021 - 2024",
      type: "Bachelor's Degree",
      status: "Completed",
      icon: GraduationCap,
      highlights: [
        "Specialized in Computer Information Systems",
        "Focus on Software Development & Data Management",
        "Strong foundation in Programming & System Analysis",
        "Project Management & Business Systems Integration"
      ],
      skills: [
        "Software Engineering",
        "Database Design",
        "System Analysis",
        "Project Management",
        "Business Intelligence",
        "IT Infrastructure"
      ]
    }
  ];

  const certifications = [
    {
      title: "Google Data Analytics Certificate",
      issuer: "Google",
      type: "Professional Certificate",
      year: "2024",
      icon: Award,
      skills: ["Data Analysis", "SQL", "Tableau", "R Programming", "Data Visualization", "Statistical Analysis"],
      description: "Comprehensive program covering data analysis fundamentals, statistical concepts, and industry-standard tools."
    },
    {
      title: "Google Cybersecurity Certificate", 
      issuer: "Google",
      type: "Professional Certificate",
      year: "2024",
      icon: Award,
      skills: ["Network Security", "Risk Assessment", "Incident Response", "Security Frameworks", "Python Security", "Linux"],
      description: "Professional training in cybersecurity fundamentals, threat detection, and security implementation."
    }
  ];

  const secondaryEducation = {
    school: "Baptist High School",
    qualification: "Uganda Certificate of Education",
    location: "Uganda",
    type: "Secondary Education",
    icon: School
  };

  return (
    <section id="education" className="py-20 bg-secondary">
      <div className="container px-4 mx-auto">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Education & Certifications
            </h2>
            <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Continuous learning and professional development in technology and innovation
            </p>
          </div>

          {/* University Education */}
          <div className="mb-12">
            {education.map((edu, index) => {
              const Icon = edu.icon;
              return (
                <Card 
                  key={index} 
                  className="gradient-card shadow-elegant hover-lift animate-fade-in-up"
                >
                  <CardHeader className="pb-6">
                    <div className="flex items-start gap-4">
                      <div className="bg-gradient-primary text-white p-3 rounded-lg">
                        <Icon className="h-8 w-8" />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-2xl text-primary mb-2">
                          {edu.degree}
                        </CardTitle>
                        <h3 className="text-xl font-semibold text-foreground mb-3">
                          {edu.institution}
                        </h3>
                        <div className="flex flex-wrap gap-4 text-muted-foreground mb-4">
                          <div className="flex items-center gap-1">
                            <Calendar className="h-4 w-4" />
                            <span className="text-sm">{edu.duration}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <MapPin className="h-4 w-4" />
                            <span className="text-sm">{edu.location}</span>
                          </div>
                          <Badge variant="default" className="bg-green-100 text-green-800">
                            {edu.status}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </CardHeader>

                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-8">
                      {/* Highlights */}
                      <div>
                        <h4 className="text-lg font-semibold text-primary mb-4 flex items-center gap-2">
                          <BookOpen className="h-5 w-5" />
                          Academic Focus
                        </h4>
                        <ul className="space-y-2">
                          {edu.highlights.map((highlight, hIndex) => (
                            <li key={hIndex} className="flex items-start gap-2 text-muted-foreground">
                              <div className="w-2 h-2 bg-primary rounded-full mt-2 flex-shrink-0"></div>
                              <span>{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      {/* Skills Acquired */}
                      <div>
                        <h4 className="text-lg font-semibold text-primary mb-4">
                          Key Skills Acquired
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {edu.skills.map((skill, sIndex) => (
                            <Badge 
                              key={sIndex} 
                              variant="outline" 
                              className="border-primary text-primary hover:bg-primary hover:text-white transition-smooth"
                            >
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Professional Certifications */}
          <div className="mb-12">
            <h3 className="text-2xl font-semibold text-primary mb-8 flex items-center gap-2">
              <Trophy className="h-6 w-6" />
              Professional Certifications
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              {certifications.map((cert, index) => {
                const Icon = cert.icon;
                return (
                  <Card 
                    key={index} 
                    className="gradient-card shadow-card hover-lift animate-scale-in"
                    style={{ animationDelay: `${index * 0.2}s` }}
                  >
                    <CardHeader className="pb-4">
                      <div className="flex items-start gap-3">
                        <div className="bg-gradient-primary text-white p-2 rounded-lg">
                          <Icon className="h-6 w-6" />
                        </div>
                        <div className="flex-1">
                          <CardTitle className="text-lg text-primary mb-1">
                            {cert.title}
                          </CardTitle>
                          <p className="text-muted-foreground text-sm mb-2">
                            {cert.issuer} • {cert.year}
                          </p>
                          <Badge variant="secondary" className="text-xs">
                            {cert.type}
                          </Badge>
                        </div>
                      </div>
                    </CardHeader>

                    <CardContent>
                      <p className="text-muted-foreground mb-4 text-sm">
                        {cert.description}
                      </p>
                      <div>
                        <h5 className="text-sm font-semibold text-primary mb-2">
                          Skills Covered:
                        </h5>
                        <div className="flex flex-wrap gap-1">
                          {cert.skills.map((skill, skillIndex) => (
                            <Badge 
                              key={skillIndex} 
                              variant="outline" 
                              className="text-xs border-primary/30 text-primary"
                            >
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          </div>

          {/* Secondary Education */}
          <div className="animate-fade-in-up">
            <Card className="gradient-card shadow-card">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className="bg-muted text-muted-foreground p-3 rounded-lg">
                    <School className="h-6 w-6" />
                  </div>
                  <div>
                    <h4 className="text-lg font-semibold text-primary">
                      {secondaryEducation.school}
                    </h4>
                    <p className="text-muted-foreground">
                      {secondaryEducation.qualification} • {secondaryEducation.location}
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

export default EducationSection;