import React from "react";

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "default" | "connect" | "secondary" | "link";
  size?: "default" | "token";
}
const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { variant = "default", size = "default", className = "", ...props },
    ref
  ) => {
    let style =
      "inline-flex items-center justify-center gap-2 whitespace-nowrap font-medium transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 ";

    if (variant === "connect") {
      style += "bg-[#009E99] rounded-full cursor-pointer text-white focus:0 text-sm";
    } else if (variant === "secondary") {
      style +=
        "bg-white text-[#009E99] rounded-full shadow-sm hover:bg-secondary/80 text-sm";
    } else if (variant === "link") {
      style += "text-primary underline-offset-4 hover:underline text-sm";
    }

    if (size === "default") {
      style += " h-9 px-10 py-2 text-xs";
    }else {
      style += "text-base";
    }

    if (className) {
      style += ` ${className}`;
    }

    return <button ref={ref} className={style} {...props} />;
  }
);

Button.displayName = "Button";
export { Button };
