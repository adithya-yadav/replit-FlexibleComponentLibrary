import React, { useState, useRef, useCallback } from 'react';
import { cn } from '@/lib/utils';
import styles from './Splitter.module.css';

export interface SplitterProps {
  direction?: 'horizontal' | 'vertical';
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

export interface SplitterPanelProps {
  defaultSize?: number;
  minSize?: number;
  maxSize?: number;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}

const SplitterPanel: React.FC<SplitterPanelProps> = ({
  defaultSize = 50,
  minSize = 10,
  maxSize = 90,
  className = '',
  style,
  children,
}) => {
  return (
    <div
      className={cn(styles.panel, className)}
      style={{
        flex: `0 0 ${defaultSize}%`,
        ...style,
      }}
      data-min-size={minSize}
      data-max-size={maxSize}
    >
      {children}
    </div>
  );
};

export const Splitter: React.FC<SplitterProps> & {
  Panel: typeof SplitterPanel;
} = ({
  direction = 'horizontal',
  className = '',
  style,
  children,
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const splitterRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging || !splitterRef.current) return;

    const rect = splitterRef.current.getBoundingClientRect();
    const panels = splitterRef.current.querySelectorAll(`.${styles.panel}`);
    
    if (panels.length !== 2) return;

    const [leftPanel, rightPanel] = panels as NodeListOf<HTMLElement>;
    
    let percentage: number;
    if (direction === 'horizontal') {
      percentage = ((e.clientX - rect.left) / rect.width) * 100;
    } else {
      percentage = ((e.clientY - rect.top) / rect.height) * 100;
    }

    const leftMinSize = parseInt(leftPanel.dataset.minSize || '10');
    const leftMaxSize = parseInt(leftPanel.dataset.maxSize || '90');
    
    percentage = Math.max(leftMinSize, Math.min(leftMaxSize, percentage));

    leftPanel.style.flex = `0 0 ${percentage}%`;
    rightPanel.style.flex = `0 0 ${100 - percentage}%`;
  }, [isDragging, direction]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  React.useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, handleMouseMove, handleMouseUp]);

  const panels = React.Children.toArray(children).filter(
    (child): child is React.ReactElement => React.isValidElement(child)
  );

  if (panels.length !== 2) {
    console.warn('Splitter component expects exactly 2 panels');
    return null;
  }

  return (
    <div
      ref={splitterRef}
      className={cn(
        styles.splitter,
        styles[`direction-${direction}`],
        isDragging && styles.dragging,
        className
      )}
      style={style}
    >
      {panels[0]}
      <div
        className={cn(
          styles.handle,
          styles[`handle-${direction}`]
        )}
        onMouseDown={handleMouseDown}
      />
      {panels[1]}
    </div>
  );
};

Splitter.Panel = SplitterPanel;
