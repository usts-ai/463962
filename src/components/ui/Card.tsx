import React from 'react';
import { motion } from 'framer-motion';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  variant?: 'default' | 'elevated' | 'outlined';
  onClick?: () => void;
  animate?: boolean;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
  variant = 'default',
  onClick,
  animate = true,
}) => {
  const baseClasses = 'rounded-xl overflow-hidden';
  
  const variantClasses = {
    default: 'bg-white dark:bg-gray-800 shadow-md',
    elevated: 'bg-white dark:bg-gray-800 shadow-xl',
    outlined: 'bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700',
  };

  const clickableClass = onClick ? 'cursor-pointer hover:shadow-lg transition-shadow duration-300' : '';

  const animationProps = animate ? {
    whileHover: onClick ? { y: -3, transition: { duration: 0.2 } } : {},
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.3 }
  } : {};

  return (
    <motion.div
      className={`${baseClasses} ${variantClasses[variant]} ${clickableClass} ${className}`}
      onClick={onClick}
      {...animationProps}
    >
      {children}
    </motion.div>
  );
};
