import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'parchment' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  ...props
}) => {
  const baseStyles =
    'inline-flex items-center justify-center gap-2.5 font-sans font-medium transition-all duration-200 rounded border focus:outline-none focus-visible:ring-2 focus-visible:ring-gold disabled:opacity-50 disabled:pointer-events-none';

  const variants = {
    primary:
      'bg-barn hover:bg-barn-light text-parchment border-barn-light shadow-md',
    secondary:
      'bg-brown/90 hover:bg-brown-light text-parchment border-parchment/25 hover:border-gold/70',
    parchment:
      'bg-parchment hover:bg-gold text-charcoal border-parchment font-semibold shadow-md',
    ghost:
      'bg-transparent hover:bg-brown/60 text-parchment/80 hover:text-parchment border-transparent',
  };

  const sizes = {
    sm: 'px-3.5 py-1.5 text-xs tracking-wider uppercase',
    md: 'px-5 py-2.5 text-xs tracking-widest uppercase',
    lg: 'px-7 py-3.5 text-sm tracking-[0.18em] uppercase font-semibold',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
