import * as React from "react";
import { cn } from "@/lib/utils";
import { cva, type VariantProps } from "class-variance-authority";

const buttonVariants = cva(
  "inline-flex items-center justify-center whitespace-nowrap text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#CCFF00] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 border-2 uppercase tracking-wider",
  {
    variants: {
      variant: {
        default: "bg-[#CCFF00] text-black border-[#CCFF00] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none shadow-[4px_4px_0px_0px_rgba(255,255,255,0.2)]",
        destructive:
          "bg-red-600 text-white border-red-600 hover:bg-red-700",
        outline:
          "bg-transparent border-zinc-700 text-white hover:border-[#CCFF00] hover:text-[#CCFF00] hover:shadow-[4px_4px_0px_0px_#CCFF00] hover:-translate-y-1 hover:-translate-x-1",
        secondary:
          "bg-zinc-800 text-white border-zinc-800 hover:bg-zinc-700",
        ghost: "hover:bg-zinc-800 hover:text-white border-transparent",
        link: "text-[#CCFF00] underline-offset-4 hover:underline",
        neon: "bg-[#CCFF00] text-black border-[#CCFF00] hover:bg-[#B3E600] shadow-[4px_4px_0px_0px_rgba(255,255,255,0.5)] hover:translate-x-[2px] hover:translate-y-[2px] hover:shadow-none",
        retro: "border-2 border-foreground bg-background px-4 py-2 font-bold uppercase shadow-[4px_4px_0px_0px_var(--color-foreground)] active:translate-x-[2px] active:translate-y-[2px] active:shadow-none transition-all hover:bg-[#CCFF00] hover:text-black",
      },
      size: {
        default: "h-12 px-6 py-3",
        sm: "h-9 px-4 text-xs",
        lg: "h-14 px-8 text-base",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    return (
      <button
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
