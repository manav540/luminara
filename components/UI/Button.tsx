import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ variant = 'primary', children, className = '', ...props }) => {
  const baseStyles = "inline-flex items-center justify-center px-6 py-3 rounded-full text-sm font-medium transition-all duration-300 ease-out focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-[#0f1115]";
  
  const variants = {
    primary: "bg-[#e2e2e2] text-[#0f1115] hover:bg-white hover:shadow-[0_0_20px_rgba(255,255,255,0.3)] focus:ring-white",
    secondary: "bg-[#1a1d24] text-white border border-white/10 hover:border-white/30 hover:bg-[#252a33]",
    outline: "bg-transparent border border-white/20 text-white hover:bg-white/5 hover:border-white/50",
    ghost: "bg-transparent text-white/70 hover:text-white hover:bg-white/5"
  };

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;