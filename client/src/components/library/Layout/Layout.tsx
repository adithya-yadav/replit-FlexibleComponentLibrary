import React from 'react';
import { cn } from '@/lib/utils';
import styles from './Layout.module.css';

export interface LayoutProps {
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

export interface LayoutHeaderProps {
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

export interface LayoutSiderProps {
  collapsed?: boolean;
  collapsedWidth?: number;
  width?: number;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

export interface LayoutContentProps {
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

export interface LayoutFooterProps {
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

const LayoutHeader: React.FC<LayoutHeaderProps> = ({
  className = '',
  style,
  children,
}) => {
  return (
    <header
      className={cn(styles.header, className)}
      style={style}
    >
      {children}
    </header>
  );
};

const LayoutSider: React.FC<LayoutSiderProps> = ({
  collapsed = false,
  collapsedWidth = 80,
  width = 200,
  className = '',
  style,
  children,
}) => {
  return (
    <aside
      className={cn(
        styles.sider,
        collapsed && styles.collapsed,
        className
      )}
      style={{
        width: collapsed ? collapsedWidth : width,
        ...style,
      }}
    >
      {children}
    </aside>
  );
};

const LayoutContent: React.FC<LayoutContentProps> = ({
  className = '',
  style,
  children,
}) => {
  return (
    <main
      className={cn(styles.content, className)}
      style={style}
    >
      {children}
    </main>
  );
};

const LayoutFooter: React.FC<LayoutFooterProps> = ({
  className = '',
  style,
  children,
}) => {
  return (
    <footer
      className={cn(styles.footer, className)}
      style={style}
    >
      {children}
    </footer>
  );
};

export const Layout: React.FC<LayoutProps> & {
  Header: typeof LayoutHeader;
  Sider: typeof LayoutSider;
  Content: typeof LayoutContent;
  Footer: typeof LayoutFooter;
} = ({
  className = '',
  style,
  children,
}) => {
  return (
    <div
      className={cn(styles.layout, className)}
      style={style}
    >
      {children}
    </div>
  );
};

Layout.Header = LayoutHeader;
Layout.Sider = LayoutSider;
Layout.Content = LayoutContent;
Layout.Footer = LayoutFooter;
