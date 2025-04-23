import React from 'react';

interface FloatLabelProps {
  children: React.ReactNode;  // El input o cualquier componente de formulario
  className?: string; 
  htmlFor?: string;         // Clases adicionales personalizadas
}

const FloatLabel: React.FC<FloatLabelProps> = ({ children, className = '', htmlFor }) => {
  console.log("FloatLabel rendered");
  return (
    <div className={`relative ${className}`}>
      <label htmlFor={htmlFor}>{children}</label>
    </div>
  );
};

export default FloatLabel;
