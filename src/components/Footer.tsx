import { Link } from "react-router-dom";
import { Twitter } from "lucide-react";

const TELEGRAM_LINK = "https://t.me/+1nl8VxnwNONkOGIx";

export function Footer() {
  return (
    <footer className="py-12 px-6 border-t border-white/10 bg-black">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-8">
          {/* Logo/Brand */}
          <div>
            <h3 className="text-xl font-black uppercase tracking-tight text-white">
              Vibe Ventures
            </h3>
            <p className="text-zinc-400 text-sm mt-1">
              Building the future, together.
            </p>
          </div>

          {/* Navigation Links */}
          <nav className="flex flex-wrap gap-6 text-sm">
            <Link to="/gallery" className="text-zinc-400 hover:text-white transition-colors">
              Gallery
            </Link>
            <Link to="/portfolio" className="text-zinc-400 hover:text-white transition-colors">
              Portfolio
            </Link>
            <Link to="/blog" className="text-zinc-400 hover:text-white transition-colors">
              Blog
            </Link>
            <Link to="/events" className="text-zinc-400 hover:text-white transition-colors">
              Events
            </Link>
            <a 
              href={TELEGRAM_LINK} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-zinc-400 hover:text-white transition-colors"
            >
              Join
            </a>
          </nav>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a 
              href="https://x.com/VibeResidency" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-zinc-400 hover:text-white transition-colors"
            >
              <Twitter size={20} />
            </a>
            <a 
              href={TELEGRAM_LINK} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-zinc-400 hover:text-white transition-colors"
            >
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-white/10 text-center">
          <p className="text-zinc-500 text-sm">
            © 2025 Vibe Ventures. Part of the Edge City community.
          </p>
        </div>
      </div>
    </footer>
  );
}