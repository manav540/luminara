import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
}

const Card: React.FC<CardProps> = ({ children, className = '', hoverEffect = false }) => {
  return (
    <div 
      className={`
        glass-panel rounded-2xl overflow-hidden p-6
        ${hoverEffect ? 'hover:transform hover:-translate-y-1 hover:shadow-2xl hover:shadow-sky-900/10 hover:border-white/20 transition-all duration-500' : ''}
        ${className}
      `}
    >
      {children}
    </div>
  );
};

export default Card;