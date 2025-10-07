import React from "react";

interface BorderHoverProps {
  children: React.ReactNode;
  className?: string;
}

const BorderHover: React.FC<BorderHoverProps> = ({ children, className }) => {
  return (
    <div 
      className={`relative rounded-2xl cursor-pointer group ${className}`}
      style={{
        background: "linear-gradient(180deg, #FFFFFF 0%, #BABABA 100%)",
        padding: "1.3px",
      }}
    >
      {/* Hover overlay that removes the border */}
      <div 
        className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        style={{
          background: "linear-gradient(180deg, #C69A2C -6.12%, #F4DD94 34.88%, #FCF1BA 69.67%, #C69538 117.99%)",
        }}
      />
      
      <div className="bg-[#0A0A0A] rounded-2xl w-full h-full flex items-center justify-between group-hover:bg-gradient-to-b group-hover:from-[#C69A2C] group-hover:via-[#F4DD94] group-hover:to-[#C69538] transition-all duration-300 relative z-10">
        {children}
      </div>
    </div>
  );
};

export default BorderHover;