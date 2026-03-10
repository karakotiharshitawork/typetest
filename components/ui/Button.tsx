import React from "react";
import { cn } from "@/lib/utils/helpers";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "secondary" | "destructive" | "outline" | "ghost" | "gradient";
  size?: "sm" | "md" | "lg" | "xl";
  isLoading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "default", size = "md", isLoading = false, ...props }, ref) => {
    const baseStyles =
      "inline-flex items-center justify-center rounded-xl font-semibold transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transform hover:scale-105 active:scale-95";

    const variants = {
      default:
        "bg-gradient-to-r from-pastel-purple-dark to-pastel-blue-dark text-white hover:shadow-glow-purple focus:ring-purple-400",
      secondary:
        "bg-pastel-blue-light/50 dark:bg-slate-800 text-slate-900 dark:text-white hover:bg-pastel-blue-light dark:hover:bg-slate-700 focus:ring-blue-400 backdrop-blur-sm border border-white/30",
      destructive:
        "bg-red-400 text-white hover:bg-red-500 hover:shadow-lg focus:ring-red-400",
      outline:
        "border-2 border-pastel-purple-dark bg-transparent text-slate-900 dark:text-white hover:bg-pastel-purple-light/20 focus:ring-purple-400",
      ghost:
        "bg-transparent text-slate-700 dark:text-slate-300 hover:bg-white/20 dark:hover:bg-white/10 focus:ring-purple-400",
      gradient:
        "bg-gradient-pastel text-slate-900 dark:text-white hover:shadow-lg hover:shadow-purple-400/50 focus:ring-purple-400",
    };

    const sizes = {
      sm: "h-8 px-3 text-xs",
      md: "h-10 px-5 text-sm",
      lg: "h-12 px-6 text-base",
      xl: "h-14 px-8 text-lg",
    };

    return (
      <button
        className={cn(
          baseStyles,
          variants[variant],
          sizes[size],
          className
        )}
        ref={ref}
        disabled={isLoading || props.disabled}
        {...props}
      >
        {isLoading ? (
          <>
            <span className="animate-spin mr-2">⚙️</span>
            Loading...
          </>
        ) : (
          props.children
        )}
      </button>
    );
  }
);

Button.displayName = "Button";

export default Button;
