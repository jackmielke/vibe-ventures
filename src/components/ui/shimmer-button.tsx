import React from "react";
import { cn } from "@/lib/utils";

export interface ShimmerButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  className?: string;
  children?: React.ReactNode;
}

const ShimmerButton = React.forwardRef<HTMLButtonElement, ShimmerButtonProps>(
  ({ className, children, ...props }, ref) => {
    return (
      <button
        className={cn(
          "relative inline-flex items-center justify-center px-6 py-3 overflow-hidden font-medium text-black bg-white rounded-lg group",
          "transform transition-all duration-200 ease-in-out hover:scale-105 active:scale-95",
          "border border-gray-200 shadow-sm",
          className,
        )}
        ref={ref}
        {...props}
      >
        <span className="absolute top-0 left-0 w-40 h-40 -mt-10 -ml-3 transition-all duration-700 bg-gradient-to-r from-transparent via-white to-transparent rotate-45 group-hover:ml-80 ease"></span>
        <span className="relative z-10">{children}</span>
      </button>
    );
  },
);

ShimmerButton.displayName = "ShimmerButton";

export { ShimmerButton };