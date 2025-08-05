import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  GraduationCap, 
  Award, 
  Briefcase, 
  Code2,
  Building2,
  Calendar,
  MapPin,
  HardDrive,
  Network,
  Users,
  Settings,
  Wifi,
  Globe,
  BarChart3,
  Shield,
  Database,
  Smartphone,
  Server,
  Palette
} from "lucide-react";

const AboutSection = () => {
  const milestones = [
    {
      year: "2021-2024",
      title: "Bachelor's Degree",
      description: "Computer Information Systems at Kenya Methodist University",
      icon: GraduationCap,
      type: "education"
    },
    {
      year: "2023",
      title: "Software Engineering Internship",
      description: "Zain Telecommunications - Data Center Operations & Network Support",
      icon: Briefcase,
      type: "experience"
    },
    {
      year: "2024",
      title: "Google Certifications",
      description: "Data Analytics & Cybersecurity Professional Certificates",
      icon: Award,
      type: "certification"
    },
    {
      year: "Present",
      title: "Full-Stack Development",
      description: "Building innovative solutions with modern technologies",
      icon: Code2,
      type: "current"
    }
  ];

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
    <section id="about" className="py-20 bg-background">
      <div className="container px-4 mx-auto">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              About Me
            </h2>
            <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>
          </div>

          {/* Bio Section */}
          <div className="grid lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="animate-slide-in-left">
              <h3 className="text-2xl md:text-3xl font-semibold text-primary mb-6">
                Passionate About Innovation
              </h3>
              <div className="space-y-4 text-lg text-muted-foreground leading-relaxed">
                <p>
                  With over <strong className="text-primary">5 years of experience</strong> in software development, 
                  data analysis, and cybersecurity, I specialize in building full-stack solutions that solve 
                  real-world problems through innovative technology.
                </p>
                <p>
                  My expertise spans across <strong className="text-primary">Django</strong>, <strong className="text-primary">Flutter</strong>, 
                  <strong className="text-primary"> SQL</strong>, <strong className="text-primary">Python</strong>, 
                  <strong className="text-primary"> Java</strong>, <strong className="text-primary">PHP</strong>, and 
                  <strong className="text-primary"> JavaScript</strong>, enabling me to deliver comprehensive 
                  digital solutions from concept to deployment.
                </p>
                <p>
                  I'm passionate about leveraging cutting-edge technologies to create scalable, 
                  user-centric applications that make a meaningful impact in people's lives.
                </p>
              </div>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-2 gap-6 animate-slide-in-right">
              <Card className="gradient-card shadow-card hover-lift">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-primary mb-2">5+</div>
                  <div className="text-sm text-muted-foreground">Years Experience</div>
                </CardContent>
              </Card>
              <Card className="gradient-card shadow-card hover-lift">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-primary mb-2">50+</div>
                  <div className="text-sm text-muted-foreground">Projects Completed</div>
                </CardContent>
              </Card>
              <Card className="gradient-card shadow-card hover-lift">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-primary mb-2">10+</div>
                  <div className="text-sm text-muted-foreground">Technologies</div>
                </CardContent>
              </Card>
              <Card className="gradient-card shadow-card hover-lift">
                <CardContent className="p-6 text-center">
                  <div className="text-3xl font-bold text-primary mb-2">3</div>
                  <div className="text-sm text-muted-foreground">Certifications</div>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Timeline */}
          <div className="animate-fade-in-up">
            <h3 className="text-2xl md:text-3xl font-semibold text-primary text-center mb-12">
              Professional Journey
            </h3>
            
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-primary hidden md:block"></div>
              
              <div className="space-y-6 md:space-y-12">
                {milestones.map((milestone, index) => {
                  const Icon = milestone.icon;
                  return (
                    <div 
                      key={index} 
                      className={`flex flex-col md:flex-row items-center ${
                        index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                      } animate-fade-in-up`}
                      style={{ animationDelay: `${index * 0.2}s` }}
                    >
                      <div className={`flex-1 w-full ${index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'}`}>
                        <Card className="gradient-card shadow-card hover-lift">
                          <CardContent className="p-4 md:p-6">
                            <div className="flex items-start gap-3 md:gap-4">
                              <div className="bg-gradient-primary text-white p-2 md:p-3 rounded-lg flex-shrink-0">
                                <Icon className="h-5 w-5 md:h-6 md:w-6" />
                              </div>
                              <div className="flex-1 min-w-0">
                                <div className="text-xs md:text-sm font-medium text-accent mb-1">
                                  {milestone.year}
                                </div>
                                <h4 className="text-lg md:text-xl font-semibold text-primary mb-2">
                                  {milestone.title}
                                </h4>
                                <p className="text-sm md:text-base text-muted-foreground leading-relaxed">
                                  {milestone.description}
                                </p>
                              </div>
                            </div>
                          </CardContent>
                        </Card>
                      </div>
                      
                      {/* Timeline dot */}
                      <div className="hidden md:flex w-4 h-4 bg-primary rounded-full border-4 border-background shadow-lg z-10"></div>
                      
                      <div className="hidden md:flex flex-1"></div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Skills Section */}
          <div className="mt-20 animate-fade-in-up">
            <h3 className="text-2xl md:text-3xl font-semibold text-primary text-center mb-12">
              Technical Skills
            </h3>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-center mb-12">
              Expertise across the full technology stack, from frontend design to backend infrastructure
            </p>

            {/* Skills Grid */}
            <div className="grid md:grid-cols-2 gap-8 mb-16">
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
            <div className="animate-fade-in-up">
              <h4 className="text-2xl font-semibold text-center text-primary mb-8">
                Technologies I Work With
              </h4>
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

          {/* Experience Section */}
          <div className="mt-20 animate-fade-in-up">
            <h3 className="text-2xl md:text-3xl font-semibold text-primary text-center mb-12">
              Professional Experience
            </h3>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-center mb-12">
              Hands-on experience in telecommunications, infrastructure management, and customer support
            </p>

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
      </div>
    </section>
  );
};

export default AboutSection;