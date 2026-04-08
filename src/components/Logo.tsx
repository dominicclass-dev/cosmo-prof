import React from 'react';

interface LogoProps {
  className?: string;
}

export const Logo: React.FC<LogoProps> = ({ className = "w-16 h-16" }) => {
  const logoUrl = "https://i.ibb.co/WN5Hh3tL/logo-cosmo-prof-1-1.png";
  
  return (
    <div 
      className={`${className} liquid-gold-effect logo-mask`}
      style={{
        maskImage: `url(${logoUrl})`,
        WebkitMaskImage: `url(${logoUrl})`,
      }}
      role="img"
      aria-label="Cosmo Prof Logo"
    />
  );
};
