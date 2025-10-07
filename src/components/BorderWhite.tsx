import React from "react";

interface BorderedWhiteContainerProps {
  children: React.ReactNode;
  className?: string;
}

const BorderWhite: React.FC<BorderedWhiteContainerProps> = ({ children, className }) => {
  return (
    <div 
      className={`relative rounded-2xl ${className}`}
      style={{
        background: "linear-gradient(180deg, #FFFFFF 0%, #BABABA 100%)",
        padding: "1.3px",
      }}
    >
      <div className="rounded-2xl w-full h-full flex items-center justify-between">
        {children}
      </div>
    </div>
  );
};

export default BorderWhite;