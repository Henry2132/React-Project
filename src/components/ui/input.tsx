import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import cn from "../../utils/cn";

const inputVariants = cva(
  "flex w-full rounded-md border-input bg-[#F5FBFB] font-normal px-3 py-2 text-base placeholder:text-muted-foreground border border-transparent hover:border-[#009E99] focus:border-[#009E99] outline-none focus:ring-0 focus:border-transparent disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "",
        error: "border-red-500 focus-visible:ring-red-500",
        success: "border-green-500 focus-visible:ring-green-500",
      },
      inputSize: {
        default: "h-10",
      },
    },
    defaultVariants: {
      variant: "default",
      inputSize: "default",
    },
  }
);

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement>,
    VariantProps<typeof inputVariants> {}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, variant, inputSize, ...props }, ref) => {
    return (
      <input
        className={cn(inputVariants({ variant, inputSize }), className)}
        ref={ref}
        {...props}
      />
    );
  }
);

Input.displayName = "Input";

export { Input, inputVariants };
