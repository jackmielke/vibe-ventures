import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";

interface PublicNavProps {
  title: string;
  showBackButton?: boolean;
  backTo?: string;
}

const PublicNav = ({ title, showBackButton = true, backTo = "/" }: PublicNavProps) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-black/95 backdrop-blur-sm border-b-4 border-white">
      <div className="container mx-auto px-4 md:px-6 h-16 flex items-center justify-between">
        {showBackButton ? (
          <Link 
            to={backTo} 
            className="flex items-center gap-2 text-white hover:text-accent transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
            <span className="font-bold uppercase tracking-wide hidden sm:inline">Back</span>
          </Link>
        ) : (
          <div className="w-20" />
        )}
        <Link to="/" className="text-xl md:text-2xl font-black uppercase tracking-tight hover:text-accent transition-colors">
          {title}
        </Link>
        <div className="w-20" />
      </div>
    </header>
  );
};

export default PublicNav;
