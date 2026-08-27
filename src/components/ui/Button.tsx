import { forwardRef, type ButtonHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center font-body font-medium tracking-wide transition-all duration-300 ease-in-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold",
          {
            "bg-charcoal text-ivory hover:bg-charcoal-light": variant === "primary",
            "bg-sage text-charcoal hover:bg-sage-dark": variant === "secondary",
            "border border-charcoal text-charcoal hover:bg-charcoal hover:text-ivory":
              variant === "outline",
            "text-charcoal hover:bg-ivory-dark": variant === "ghost",
          },
          {
            "px-4 py-2 text-xs uppercase tracking-widest": size === "sm",
            "px-6 py-3 text-sm uppercase tracking-wider": size === "md",
            "px-8 py-4 text-sm uppercase tracking-wider": size === "lg",
          },
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;
