import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { 
  Github, 
  Linkedin, 
  Mail, 
  ArrowUp,
  Heart,
  Code2,
  Facebook,
  Twitter,
  Instagram
} from "lucide-react";

interface FooterProps {
  onScrollToTop: () => void;
}

const Footer = ({ onScrollToTop }: FooterProps) => {
  const currentYear = new Date().getFullYear();

  const footerSections = [
    {
      title: "Quick Links",
      links: [
        { name: "Home", href: "#home" },
        { name: "About", href: "#about" },
        { name: "Education", href: "#education" },
        { name: "Projects", href: "#projects" },
        { name: "Contact", href: "#contact" }
      ]
    }
  ];

  const socialLinks = [
    {
      icon: Github,
      href: "https://github.com/ManyokAdum",
      label: "GitHub"
    },
    {
      icon: Linkedin,
      href: "https://www.linkedin.com/in/adum-thuc-b194b0217/",
      label: "LinkedIn"
    },
    {
      icon: Facebook,
      href: "https://www.facebook.com/ayameraau",
      label: "Facebook"
    },
    {
      icon: Twitter,
      href: "https://x.com/Ayameraau",
      label: "X (Twitter)"
    },
    {
      icon: Instagram,
      href: "https://www.instagram.com/ayameraau/",
      label: "Instagram"
    },
    {
      icon: Mail,
      href: "mailto:adummanyok96@gmail.com",
      label: "Email"
    }
  ];

  const scrollToSection = (sectionId: string) => {
    const element = document.querySelector(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-primary text-white relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary to-primary-light opacity-50"></div>
      
      <div className="container px-4 mx-auto relative z-10">

        {/* Main footer content */}
        <div className="py-12">
          <div className="grid md:grid-cols-3 gap-8">
            {/* Brand section */}
            <div className="md:col-span-2">
              <h3 className="text-2xl font-bold mb-4 flex items-center gap-2">
                <Code2 className="h-6 w-6" />
                Adum Abraham Manyok
              </h3>
              <p className="text-white/80 mb-6 leading-relaxed">
                Full-Stack Software Engineer passionate about creating innovative digital solutions. 
                Transforming ideas into scalable applications with modern technologies.
              </p>
              
              {/* Social links */}
              <div className="flex gap-4">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.href}
                      aria-label={social.label}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-white/10 rounded-lg flex items-center justify-center hover:bg-white/20 transition-smooth hover-lift"
                    >
                      <Icon className="h-5 w-5" />
                    </a>
                  );
                })}
              </div>
            </div>

            {/* Quick Links section - positioned on the right */}
            {footerSections.map((section, sectionIndex) => (
              <div key={sectionIndex} className="md:justify-self-end">
                <h4 className="text-lg font-semibold mb-4 text-center">
                  {section.title}
                </h4>
                <ul className="space-y-2">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <button
                        onClick={() => scrollToSection(link.href)}
                        className="text-white/70 hover:text-white transition-smooth text-left ml-4"
                      >
                        {link.name}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <Separator className="bg-white/20" />

        {/* Copyright section */}
        <div className="py-6">
          <div className="flex justify-center items-center">
            <div className="flex items-center gap-2 text-white/70">
              <span>© {currentYear} Adum Thuc. All rights reserved.</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;