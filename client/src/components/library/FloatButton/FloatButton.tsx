import React from 'react';
import { cn } from '@/lib/utils';
import styles from './FloatButton.module.css';

export interface FloatButtonProps {
  icon?: React.ReactNode;
  size?: 'sm' | 'md' | 'lg';
  shape?: 'circle' | 'square';
  type?: 'primary' | 'default';
  className?: string;
  style?: React.CSSProperties;
  onClick?: () => void;
  tooltip?: string;
  disabled?: boolean;
}

export const FloatButton: React.FC<FloatButtonProps> = ({
  icon,
  size = 'md',
  shape = 'circle',
  type = 'primary',
  className = '',
  style,
  onClick,
  tooltip,
  disabled = false,
}) => {
  return (
    <button
      className={cn(
        styles.floatButton,
        styles[`size-${size}`],
        styles[`shape-${shape}`],
        styles[`type-${type}`],
        disabled && styles.disabled,
        className
      )}
      style={style}
      onClick={onClick}
      disabled={disabled}
      title={tooltip}
      aria-label={tooltip}
    >
      {icon}
    </button>
  );
};
