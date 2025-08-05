import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { ChevronUp } from "lucide-react";

interface ScrollToTopProps {
  onScrollToTop: () => void;
}

const ScrollToTop = ({ onScrollToTop }: ScrollToTopProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const [isOverFooter, setIsOverFooter] = useState(false);

  useEffect(() => {
    const toggleVisibility = () => {
      if (window.pageYOffset > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    const checkFooterPosition = () => {
      const footer = document.querySelector('footer');
      if (footer) {
        const footerRect = footer.getBoundingClientRect();
        const buttonBottom = window.innerHeight - 8; // Button is 8 units from bottom
        const isOver = buttonBottom >= footerRect.top;
        setIsOverFooter(isOver);
      }
    };

    window.addEventListener("scroll", () => {
      toggleVisibility();
      checkFooterPosition();
    });
    
    return () => window.removeEventListener("scroll", () => {
      toggleVisibility();
      checkFooterPosition();
    });
  }, []);

  if (!isVisible) {
    return null;
  }

  return (
    <Button
      onClick={onScrollToTop}
      size="sm"
      className={`fixed bottom-8 right-8 z-50 rounded-full w-12 h-12 p-0 shadow-lg hover-lift transition-all duration-300 ${
        isOverFooter 
          ? 'bg-white text-blue-600 hover:bg-white/90' 
          : 'bg-primary text-white hover:bg-primary-light'
      }`}
      aria-label="Scroll to top"
    >
      <ChevronUp className="h-5 w-5" />
    </Button>
  );
};

export default ScrollToTop; 