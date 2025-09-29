import React from "react";

export interface IconProps extends React.HTMLAttributes<HTMLDivElement>{
    variant? :"default";
    size? :"sm" | "xl" | "wh";
    icon: React.ReactNode
}

const Icon = React.forwardRef<HTMLDivElement,IconProps>(({variant="default",size="sm",className="",icon,...props},ref)=>{
   let style = "text-[#787575] ";
   if(size === "sm"){
    style += "text-sm";
   }else if(size === "xl"){
    style += "text-2xl";
   }else{
    style += "h-4 w-4 "
   }
   if(className){
    style += `${className}`
   }
   
   return <div ref={ref} className={style} {...props}>
    {icon}
    </div>
})

Icon.displayName = "Icon";
export {Icon};