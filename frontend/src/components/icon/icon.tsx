import React from 'react';
import { IconType } from 'react-icons';

interface IconProps {
  icon: IconType;
  size?: number;
  className?: string;
  color?: string;
}

export const Icon: React.FC<IconProps> = ({ 
  icon: IconComponent, 
  size = 24, 
  className = '', 
  color 
}) => {
  return React.createElement(IconComponent as React.ComponentType<any>, {
    size,
    className,
    color
  });
};
