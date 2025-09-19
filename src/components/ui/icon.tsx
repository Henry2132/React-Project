import { cva, VariantProps } from "class-variance-authority";
import React from "react";
import cn from "../../utils/cn";

const iconVariants = cva("cursor-pointer", {
  variants: {
    variant: {
      default: "text-[#787575]",
    },
    size: {
      sm: "text-sm",
      xl: "text-2xl",
      wh: "h-4 w-4",
    },
  },
  defaultVariants: {
    variant: "default",
    size: "sm",
  },
});

export interface IconProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof iconVariants> {
  icon: React.ReactNode;
}

const Icon = React.forwardRef<HTMLDivElement, IconProps>(
  ({ icon, className, variant, size, ...props }, ref) => {
    return (
      <div
        className={cn(iconVariants({ variant, size }), className)}
        ref={ref}
        {...props}
      >
        {icon}
      </div>
    );
  }
);

Icon.displayName = "Icon";
export { iconVariants, Icon };
