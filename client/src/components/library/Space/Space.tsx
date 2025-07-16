import React from 'react';
import { cn } from '@/lib/utils';
import styles from './Space.module.css';

export interface SpaceProps {
  direction?: 'horizontal' | 'vertical';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  align?: 'start' | 'end' | 'center' | 'baseline';
  wrap?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

export const Space: React.FC<SpaceProps> = ({
  direction = 'horizontal',
  size = 'md',
  align = 'center',
  wrap = false,
  className = '',
  style,
  children,
}) => {
  return (
    <div
      className={cn(
        styles.space,
        styles[`direction-${direction}`],
        styles[`size-${size}`],
        styles[`align-${align}`],
        wrap && styles.wrap,
        className
      )}
      style={style}
    >
      {children}
    </div>
  );
};
