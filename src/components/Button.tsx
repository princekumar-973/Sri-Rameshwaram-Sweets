import React from 'react';
import Link from 'next/link';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  href?: string;
  className?: string;
  children: React.ReactNode;
}

export default function Button({ variant = 'primary', href, className = '', children, ...props }: ButtonProps) {
  const baseClasses = "inline-flex items-center justify-center px-8 py-3 rounded-full font-medium transition-all duration-300 shadow-sm hover:shadow-md";
  
  const variants = {
    primary: "bg-brand-red text-cream hover:bg-brand-red-dark border border-transparent",
    secondary: "bg-gold text-brand-red-dark hover:bg-saffron border border-transparent",
    outline: "bg-transparent text-brand-red border-2 border-brand-red hover:bg-brand-red hover:text-cream"
  };

  const classes = `${baseClasses} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
