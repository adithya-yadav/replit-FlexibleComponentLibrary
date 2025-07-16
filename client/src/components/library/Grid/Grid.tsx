import React from 'react';
import { cn } from '@/lib/utils';
import styles from './Grid.module.css';

export interface GridProps {
  cols?: 1 | 2 | 3 | 4 | 5 | 6 | 12;
  gap?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  responsive?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

export const Grid: React.FC<GridProps> = ({
  cols = 12,
  gap = 'md',
  responsive = true,
  className = '',
  style,
  children,
}) => {
  return (
    <div
      className={cn(
        styles.grid,
        styles[`cols-${cols}`],
        styles[`gap-${gap}`],
        responsive && styles.responsive,
        className
      )}
      style={style}
    >
      {children}
    </div>
  );
};
