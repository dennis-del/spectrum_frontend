import React from "react";

interface BorderedContainerProps {
  children: React.ReactNode;
  className?: string;
  innerClassName?: string;
  onClick?: () => void;
}

const Border: React.FC<BorderedContainerProps> = ({ children, className, innerClassName }) => {
  return (
    <div 
      className={`relative rounded-2xl ${className}`}
      style={{
        background: "linear-gradient(180deg, #FFFFFF 0%, #BABABA 100%)",
        padding: "1.3px",
      }}
    >
      <div className={`bg-[#0A0A0A] rounded-2xl w-full h-full flex items-center ${innerClassName}`}>
        {children} 
      </div>
    </div>
  );
};

export default Border;