import React from 'react';
import { cn } from '@/lib/utils';
import styles from './Divider.module.css';

export interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  variant?: 'solid' | 'dashed' | 'dotted';
  spacing?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
}

export const Divider: React.FC<DividerProps> = ({
  orientation = 'horizontal',
  variant = 'solid',
  spacing = 'md',
  className = '',
  style,
  children,
}) => {
  if (children) {
    return (
      <div
        className={cn(
          styles.divider,
          styles[`orientation-${orientation}`],
          styles[`variant-${variant}`],
          styles[`spacing-${spacing}`],
          styles.withText,
          className
        )}
        style={style}
      >
        <span className={styles.text}>{children}</span>
      </div>
    );
  }

  return (
    <hr
      className={cn(
        styles.divider,
        styles[`orientation-${orientation}`],
        styles[`variant-${variant}`],
        styles[`spacing-${spacing}`],
        className
      )}
      style={style}
    />
  );
};
