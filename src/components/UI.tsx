import React from "react";

export const Card: React.FC<{
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}> = ({ children, className = "", onClick }) => (
  <div
    className={`rounded-2xl border border-white/10 bg-[#13132b] p-6 transition-colors ${className}`}
    onClick={onClick}
  >
    {children}
  </div>
);
