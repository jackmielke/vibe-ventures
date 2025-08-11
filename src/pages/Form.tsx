import ApplicationForm from "@/components/ApplicationForm";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";

const Form = () => {
  return (
    <div className="min-h-screen bg-gradient-hero">
      <div className="fixed top-4 left-4 z-50">
        <Button
          variant="outline"
          size="sm"
          onClick={() => window.location.href = '/'}
          className="bg-card/80 backdrop-blur-sm border-primary/20 hover:bg-card/90"
        >
          <ArrowLeft size={16} className="mr-2" />
          Back to Site
        </Button>
      </div>
      <ApplicationForm />
    </div>
  );
};

export default Form;