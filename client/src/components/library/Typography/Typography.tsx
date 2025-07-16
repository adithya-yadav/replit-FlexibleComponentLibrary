import React from 'react';
import { cn } from '@/lib/utils';
import styles from './Typography.module.css';

export interface TypographyProps {
  variant?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'body1' | 'body2' | 'caption' | 'overline';
  component?: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span' | 'div';
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

export const Typography: React.FC<TypographyProps> = ({
  variant = 'body1',
  component,
  className = '',
  style,
  children,
}) => {
  const defaultComponent = {
    h1: 'h1',
    h2: 'h2',
    h3: 'h3',
    h4: 'h4',
    h5: 'h5',
    h6: 'h6',
    body1: 'p',
    body2: 'p',
    caption: 'span',
    overline: 'span',
  } as const;

  const Component = component || defaultComponent[variant] || 'p';

  return React.createElement(
    Component,
    {
      className: cn(styles.typography, styles[variant], className),
      style,
    },
    children
  );
};
