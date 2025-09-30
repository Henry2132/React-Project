import React from "react";

export interface IconProps extends React.HTMLAttributes<HTMLDivElement>{
    variant? :"default";
    size? :"sm" | "xl" | "wh";
    icon: React.ReactNode
}

const Icon = React.forwardRef<HTMLDivElement,IconProps>(({variant="default",size="sm",className="",icon,...props},ref)=>{
   const style = ["text-[#787575]"];
   if(size === "sm"){
    style.push("text-sm");
   }else if(size === "xl"){
    style.push("text-2xl");
   }else{
    style.push("h-4 w-4");
   }
   if(className){
    style.push(`${className}`);
   }
   
   return <div ref={ref} className={style.join(" ")} {...props}>
    {icon}
    </div>
})

Icon.displayName = "Icon";
export {Icon};