import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  ExternalLink, 
  Github, 
  Globe, 
  Smartphone, 
  BarChart3,
  Code2,
  Database,
  Palette
} from "lucide-react";
import websiteImg from "@/assets/website.jpg";
import mobileImg from "@/assets/best mobile.jpg";
import tableauImg from "@/assets/tableau.png";

const ProjectsSection = () => {
  const projects = [
    {
      title: "Professional Portfolio Website",
      description: "A responsive, modern portfolio website built with Django framework featuring dynamic content management, contact forms, and project showcase functionality.",
      image: websiteImg,
      category: "Web Development",
      technologies: ["Django", "Python", "HTML/CSS", "JavaScript", "PostgreSQL", "Bootstrap"],
      features: [
        "Responsive Design",
        "Content Management System",
        "Contact Form Integration",
        "SEO Optimized",
        "Admin Dashboard"
      ],
      demoUrl: "#",
      githubUrl: "#",
      status: "Completed",
      icon: Globe
    },
    {
      title: "Cross-Platform Mobile App",
      description: "A Flutter-based mobile application with Firebase backend integration, featuring real-time data synchronization, user authentication, and push notifications.",
      image: mobileImg,
      category: "Mobile Development",
      technologies: ["Flutter", "Dart", "Firebase", "Cloud Firestore", "FCM", "Provider"],
      features: [
        "Cross-Platform Compatibility",
        "Real-time Data Sync",
        "User Authentication",
        "Push Notifications",
        "Offline Capability"
      ],
      demoUrl: "#",
      githubUrl: "#",
      status: "In Development",
      icon: Smartphone
    },
    {
      title: "Interactive Data Analytics Dashboard",
      description: "A comprehensive Tableau dashboard showcasing advanced data visualization techniques, interactive filtering, and business intelligence insights from complex datasets.",
      image: tableauImg,
      category: "Data Analytics",
      technologies: ["Tableau", "SQL", "Python", "Pandas", "Excel", "R"],
      features: [
        "Interactive Visualizations",
        "Real-time Data Updates",
        "Custom KPI Metrics",
        "Export Functionality",
        "Mobile Responsive"
      ],
      demoUrl: "#",
      githubUrl: "#",
      status: "Completed",
      icon: BarChart3
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Completed":
        return "bg-green-100 text-green-800";
      case "In Development":
        return "bg-primary/10 text-primary";
      case "Planning":
        return "bg-yellow-100 text-yellow-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case "Web Development":
        return Globe;
      case "Mobile Development":
        return Smartphone;
      case "Data Analytics":
        return BarChart3;
      default:
        return Code2;
    }
  };

  return (
    <section id="projects" className="py-20 bg-background">
      <div className="container px-4 mx-auto">
        <div className="max-w-6xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-16 animate-fade-in-up">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Featured Projects
            </h2>
            <div className="w-24 h-1 bg-gradient-primary mx-auto mb-8"></div>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Showcasing innovative solutions across web development, mobile applications, and data analytics
            </p>
          </div>

          {/* Projects Grid */}
          <div className="space-y-12">
            {projects.map((project, index) => {
              const CategoryIcon = getCategoryIcon(project.category);
              const ProjectIcon = project.icon;
              
              return (
                <Card 
                  key={index} 
                  className="gradient-card shadow-elegant hover-lift animate-fade-in-up overflow-hidden"
                  style={{ animationDelay: `${index * 0.2}s` }}
                >
                  <div className={`grid lg:grid-cols-2 gap-0 ${index % 2 === 1 ? 'lg:grid-flow-col-dense' : ''}`}>
                    {/* Project Image */}
                    <div className={`relative h-64 lg:h-auto overflow-hidden ${index % 2 === 1 ? 'lg:col-start-2' : ''}`}>
                      <img 
                        src={project.image} 
                        alt={project.title}
                        className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent"></div>
                      <div className="absolute top-4 right-4">
                        <Badge className={getStatusColor(project.status)}>
                          {project.status}
                        </Badge>
                      </div>
                    </div>

                    {/* Project Content */}
                    <div className={`p-8 ${index % 2 === 1 ? 'lg:col-start-1' : ''}`}>
                      <CardHeader className="p-0 mb-6">
                        <div className="flex items-start gap-3 mb-4">
                          <div className="bg-gradient-primary text-white p-2 rounded-lg">
                            <CategoryIcon className="h-5 w-5" />
                          </div>
                          <div className="flex-1">
                            <p className="text-sm text-accent font-medium mb-1">{project.category}</p>
                            <CardTitle className="text-2xl text-primary leading-tight">
                              {project.title}
                            </CardTitle>
                          </div>
                        </div>
                      </CardHeader>

                      <CardContent className="p-0">
                        <p className="text-muted-foreground mb-6 leading-relaxed">
                          {project.description}
                        </p>

                        {/* Key Features */}
                        <div className="mb-6">
                          <h4 className="text-sm font-semibold text-primary mb-3">Key Features:</h4>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {project.features.map((feature, featureIndex) => (
                              <div key={featureIndex} className="flex items-center gap-2 text-sm text-muted-foreground">
                                <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                                {feature}
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Technologies */}
                        <div className="mb-8">
                          <h4 className="text-sm font-semibold text-primary mb-3">Technologies Used:</h4>
                          <div className="flex flex-wrap gap-2">
                            {project.technologies.map((tech, techIndex) => (
                              <Badge 
                                key={techIndex} 
                                variant="outline" 
                                className="text-xs border-primary/30 text-primary hover:bg-primary hover:text-white transition-smooth"
                              >
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-col sm:flex-row gap-3">
                          <Button 
                            variant="outline" 
                            className="border-primary text-primary hover:bg-primary hover:text-white transition-smooth flex-1"
                            asChild
                          >
                            <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                              <ExternalLink className="h-4 w-4 mr-2" />
                              Live Demo
                            </a>
                          </Button>
                          <Button 
                            variant="outline" 
                            className="border-primary text-primary hover:bg-primary hover:text-white transition-smooth flex-1"
                            asChild
                          >
                            <a href={project.githubUrl} target="_blank" rel="noopener noreferrer">
                              <Github className="h-4 w-4 mr-2" />
                              View Code
                            </a>
                          </Button>
                        </div>
                      </CardContent>
                    </div>
                  </div>
                </Card>
              );
            })}
          </div>

          {/* Call to Action */}
          <div className="text-center mt-16 animate-fade-in-up">
            <Card className="gradient-card shadow-card max-w-2xl mx-auto">
              <CardContent className="p-8">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <div className="bg-gradient-primary text-white p-3 rounded-lg">
                    <Code2 className="h-6 w-6" />
                  </div>
                  <h3 className="text-2xl font-semibold text-primary">
                    More Projects Coming Soon
                  </h3>
                </div>
                <p className="text-muted-foreground mb-6">
                  I'm constantly working on new and exciting projects. Check out my GitHub 
                  for the latest updates and contributions to open-source projects.
                </p>
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button 
                    variant="outline" 
                    className="border-primary text-primary hover:bg-primary hover:text-white transition-smooth"
                    asChild
                  >
                    <a href="#" target="_blank" rel="noopener noreferrer">
                      <Github className="h-4 w-4 mr-2" />
                      View All Projects
                    </a>
                  </Button>
                  <Button 
                    variant="outline" 
                    className="border-primary text-primary hover:bg-primary hover:text-white transition-smooth"
                    asChild
                  >
                    <a href="mailto:adummanyok96@gmail.com">
                      Collaborate With Me
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;