import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

export function Navigation() {
  const [isOpen, setIsOpen] = useState(false);

  const navigationItems = [
    { name: "Vision", id: "vision" },
    { name: "Experience", id: "experience" },
    { name: "What's Included", id: "included" },
    { name: "Who This Is For", id: "who-is-this-for" },
    { name: "Location", id: "location" },
  ];

  const scrollToSection = (id: string) => {
    const element = document.querySelector(`[data-section="${id}"]`);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setIsOpen(false);
    }
  };

  return (
    <>
      {/* Navigation Button */}
      <div className="fixed top-4 right-4 z-50 flex gap-2">
        <ThemeToggle />
        <Button
          variant="outline"
          size="sm"
          onClick={() => setIsOpen(!isOpen)}
          className="bg-card/80 backdrop-blur-sm border-primary/20 hover:bg-card/90"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </Button>
      </div>

      {/* Navigation Menu */}
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-background/80 backdrop-blur-sm">
          <div className="fixed top-16 right-4 bg-card border border-primary/20 rounded-lg shadow-lg p-4 min-w-48">
            <nav className="space-y-2">
              {navigationItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="block w-full text-left px-3 py-2 text-sm hover:bg-muted rounded-md transition-colors"
                >
                  {item.name}
                </button>
              ))}
            </nav>
            
            <div className="border-t border-border mt-4 pt-4 space-y-2">
              <button
                onClick={() => window.location.href = '/events'}
                className="block w-full text-left px-3 py-2 text-sm text-primary hover:bg-muted rounded-md transition-colors font-medium"
              >
                🎉 Upcoming Events
              </button>
              <button
                onClick={() => window.location.href = '/house'}
                className="block w-full text-left px-3 py-2 text-sm text-accent hover:bg-muted rounded-md transition-colors font-medium"
              >
                The House
              </button>
              <button
                onClick={() => window.location.href = '/form'}
                className="block w-full text-left px-3 py-2 text-sm text-primary hover:bg-muted rounded-md transition-colors font-medium"
              >
                Apply to Join
              </button>
              <button
                onClick={() => window.location.href = '/checkout'}
                className="block w-full text-left px-3 py-2 text-sm text-primary hover:bg-muted rounded-md transition-colors font-medium"
              >
                Support the Residency
              </button>
              <button
                onClick={() => window.location.href = '/sponsorship'}
                className="block w-full text-left px-3 py-2 text-sm text-accent hover:bg-muted rounded-md transition-colors font-medium"
              >
                Partner With Us
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}