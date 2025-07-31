import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function PatagoniaNavigation() {
  const [isOpen, setIsOpen] = useState(false);

  const navigationItems = [
    { name: "Home", href: "/" },
    { name: "Place", href: "/patagonia", isActive: true },
    { name: "Experience", href: "/#experience" },
    { name: "Apply", href: "/form" },
  ];

  return (
    <>
      {/* Fixed Navigation Bar */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/80 backdrop-blur-md border-b border-stone-grey/20">
        <div className="max-w-6xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo/Brand */}
            <div className="text-xl font-serif font-semibold text-twilight-navy">
              Vibe Code Residency
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center space-x-8">
              {navigationItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  className={`font-medium transition-colors ${
                    item.isActive
                      ? "text-lake-teal border-b-2 border-lake-teal pb-1"
                      : "text-stone-grey hover:text-twilight-navy"
                  }`}
                >
                  {item.name}
                </a>
              ))}
            </div>

            {/* Mobile Menu Button */}
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden bg-white/60 border-stone-grey/30 hover:bg-white/80"
            >
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </Button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Menu */}
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-white/90 backdrop-blur-sm md:hidden">
          <div className="fixed top-20 right-4 left-4 bg-white border border-stone-grey/20 rounded-lg shadow-lg p-6">
            <nav className="space-y-4">
              {navigationItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setIsOpen(false)}
                  className={`block px-4 py-3 text-lg font-medium rounded-md transition-colors ${
                    item.isActive
                      ? "text-lake-teal bg-lake-teal/10"
                      : "text-stone-grey hover:text-twilight-navy hover:bg-stone-grey/10"
                  }`}
                >
                  {item.name}
                </a>
              ))}
            </nav>
          </div>
        </div>
      )}
    </>
  );
}