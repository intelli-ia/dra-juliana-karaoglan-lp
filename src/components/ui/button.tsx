import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full text-sm font-semibold transition-all duration-300 outline-offset-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#DE8E78]/70 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        gold: "bg-[#DE8E78] text-[#2E1B10] shadow-sm shadow-black/10 hover:bg-[#c97a65] hover:-translate-y-0.5 hover:shadow-[0_0_24px_rgba(222,142,120,0.4)] active:translate-y-0.5",
        outline: "border-2 border-[#DE8E78] text-[#DE8E78] hover:bg-[#DE8E78] hover:text-[#2E1B10] hover:-translate-y-0.5 active:translate-y-0.5",
        ghost: "text-[#DE8E78] hover:bg-[#DE8E78]/10 active:translate-y-0.5",
      },
      size: {
        default: "px-5 py-2.5 text-sm md:px-7 md:py-3 md:text-sm",
        sm: "px-4 py-2 text-xs",
        lg: "px-4 py-2 text-sm md:px-9 md:py-4 md:text-base",
      },
    },
    defaultVariants: {
      variant: "gold",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        className={cn(buttonVariants({ variant, size, className }))}
        ref={ref}
        {...props}
      />
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
