import { Link } from "react-router-dom";
import { Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-white/10 bg-black">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          <div>
            <h3 className="text-xl font-black uppercase tracking-tight text-white">
              Vibe Ventures
            </h3>
            <p className="text-zinc-400 text-sm mt-1">
              Building the future, together.
            </p>
          </div>

          <nav className="flex flex-wrap gap-6 text-sm">
            <Link to="/gallery" className="text-zinc-400 hover:text-white transition-colors">
              Gallery
            </Link>
            <Link to="/portfolio" className="text-zinc-400 hover:text-white transition-colors">
              Portfolio
            </Link>
            <Link to="/events" className="text-zinc-400 hover:text-white transition-colors">
              Events
            </Link>
            <Link to="/form" className="text-zinc-400 hover:text-white transition-colors">
              Join Us
            </Link>
          </nav>

          <div className="flex items-center gap-4">
            <a 
              href="https://x.com/VibeResidency" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-zinc-400 hover:text-white transition-colors"
            >
              <Twitter size={20} />
            </a>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-white/10 text-center">
          <p className="text-zinc-500 text-sm">
            © 2025 Vibe Ventures. Part of the Edge City community.
          </p>
        </div>
      </div>
    </footer>
  );
}
