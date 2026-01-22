import { useState, useRef, useEffect } from 'react';
import styles from './DraggableShape.module.css';

interface DraggableShapeProps {
  initialX?: number;
  initialY?: number;
  onPositionChange?: (position: { x: number; y: number; rect: DOMRect }) => void;
  containerRef?: React.RefObject<HTMLElement | null>;
}

export function DraggableShape({
  initialX = 100,
  initialY = 100,
  onPositionChange,
  containerRef,
}: DraggableShapeProps) {
  const [position, setPosition] = useState({ x: initialX, y: initialY });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const shapeRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!shapeRef.current) return;

    e.preventDefault();
    const rect = shapeRef.current.getBoundingClientRect();

    // Вычисляем смещение курсора относительно элемента
    const offsetX = e.clientX - rect.left;
    const offsetY = e.clientY - rect.top;

    setDragOffset({
      x: offsetX,
      y: offsetY,
    });
    setIsDragging(true);
  };

  useEffect(() => {
    if (!isDragging) return;

    const handleMouseMove = (e: MouseEvent) => {
      if (!shapeRef.current) return;

      const parent = shapeRef.current.offsetParent as HTMLElement;
      const parentRect = parent ? parent.getBoundingClientRect() : { left: 0, top: 0 };

      // Вычисляем новую позицию относительно родителя
      let newX = e.clientX - parentRect.left - dragOffset.x;
      let newY = e.clientY - parentRect.top - dragOffset.y;

      // Ограничиваем позицию границами контейнера
      if (containerRef?.current) {
        const containerRect = containerRef.current.getBoundingClientRect();
        const shapeRect = shapeRef.current.getBoundingClientRect();
        const shapeWidth = shapeRect.width;
        const shapeHeight = shapeRect.height;

        const minX = containerRect.left - parentRect.left;
        const minY = containerRect.top - parentRect.top;
        const maxX = containerRect.right - parentRect.left - shapeWidth;
        const maxY = containerRect.bottom - parentRect.top - shapeHeight;

        newX = Math.max(minX, Math.min(maxX, newX));
        newY = Math.max(minY, Math.min(maxY, newY));
      }

      setPosition({ x: newX, y: newY });
    };

    const handleMouseUp = () => {
      setIsDragging(false);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [isDragging, dragOffset]);

  // Уведомляем о изменении позиции (включая начальную)
  useEffect(() => {
    if (shapeRef.current && onPositionChange) {
      // Используем requestAnimationFrame для получения актуального rect после изменения стиля
      requestAnimationFrame(() => {
        if (shapeRef.current) {
          const rect = shapeRef.current.getBoundingClientRect();
          onPositionChange({ ...position, rect });
        }
      });
    }
  }, [position, onPositionChange]);

  return (
    <div
      ref={shapeRef}
      className={`${styles.shape} ${isDragging ? styles.dragging : ''}`}
      style={{
        left: `${position.x}px`,
        top: `${position.y}px`,
      }}
      onMouseDown={handleMouseDown}
      role="button"
      tabIndex={0}
      aria-label="Перемещаемая фигура"
    >
      <svg width="80" height="80" viewBox="0 0 80 80" xmlns="http://www.w3.org/2000/svg">
        <circle cx="40" cy="40" r="35" fill="currentColor" opacity="0.2" />
        <circle cx="40" cy="40" r="25" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="40" cy="40" r="15" fill="currentColor" opacity="0.4" />
        <circle cx="40" cy="40" r="5" fill="currentColor" />
      </svg>
    </div>
  );
}
