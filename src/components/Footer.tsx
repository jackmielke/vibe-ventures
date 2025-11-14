import { useNavigate } from "react-router-dom";
import { Twitter } from "lucide-react";

export function Footer() {
  const navigate = useNavigate();
  return <footer className="py-16 px-4 border-t border-border bg-card/50">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-xl font-bold mb-4">
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
                Vibe Code Residency
              </span>
            </h3>
            <p className="text-muted-foreground mb-4">
              A month-long coliving experience for builders, engineers, founders, and the magically weird.
            </p>
            <div className="text-sm text-muted-foreground">
              October 18 - November 15, 2025<br />
              San Martín de los Andes, Argentina
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-foreground">Connect</h4>
            <div className="space-y-2">
              <a href="https://x.com/VibeResidency" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors">
                <Twitter size={16} />
                Follow us on X →
              </a>
              <a href="https://www.edgecity.live/patagonia" target="_blank" rel="noopener noreferrer" className="block text-muted-foreground hover:text-primary transition-colors">
                Edge City Patagonia →
              </a>
              <a href="/form" className="block text-muted-foreground hover:text-primary transition-colors">
                Apply Now →
              </a>
              
              <a href="/auth" className="block text-muted-foreground hover:text-primary transition-colors">
                Admin Login →
              </a>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4 text-foreground">Focus Areas</h4>
            <div className="flex flex-wrap gap-2">
              {["AI Agents", "Community Building", "VR/3D", "Collective Intelligence", "Social Tech"].map((tag, index) => <span key={index} className="px-3 py-1 bg-muted/50 text-muted-foreground text-xs rounded-full border border-border">
                  {tag}
                </span>)}
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-border text-center">
          <p className="text-muted-foreground text-sm">
            © 2025 Vibe Code Residency. Part of the Edge City community. 
            <span className="ml-2">Made with </span>
            <button 
              onClick={() => navigate('/photos')}
              className="hover:animate-bounce transition-all duration-300 hover:scale-110 cursor-pointer"
              title="✨ Something magical this way comes..."
            >
              🪄
            </button>
            <span> for builders everywhere.</span>
          </p>
        </div>
      </div>
    </footer>;
}