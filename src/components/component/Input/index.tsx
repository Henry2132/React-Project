import React from "react";

export interface InputProps
  extends React.InputHTMLAttributes<HTMLInputElement> {
  variant?: "default";
  inputSize?: "default";
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    { variant = "default", size = "default", className = "", ...props },
    ref
  ) => {
    const style = [
  "flex",
  "w-full",
  "rounded-md",
  "border-input",
  "bg-[#F5FBFB]",
  "font-normal",
  "px-3",
  "py-2",
  "text-base",
  "placeholder:text-muted-foreground",
  "hover:border-[#009E99]",
  "focus:border-[#009E99]",
  "outline-none",
  "focus:ring-0",
  "focus:border-transparent",
  "disabled:cursor-not-allowed",
  "disabled:opacity-50",
];
     
    if (size === "default") {
      style.push("h-10 border border-transparent");
    }

    if (className) {
      style.push(`${className}`);
    }
    return <input ref={ref} className={style.join(" ")} {...props} />;
  }
);

Input.displayName = "Input";
export { Input };
