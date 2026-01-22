import { DropdownMenu } from '../DropdownMenu/DropdownMenu';
import { TriggerButton } from '../TriggerButton/TriggerButton';
import { DraggableShape } from '../DraggableShape/DraggableShape';
import type { DropdownItem, Obstacle } from '../../types/dropdown';
import { useState, useRef } from 'react';
import styles from './DemoSection.module.css';

interface DemoSectionProps {
  menuItems: (prefix: string) => DropdownItem[];
}

export function DemoSection({ menuItems }: DemoSectionProps) {
  const [shapePosition, setShapePosition] = useState<{
    x: number;
    y: number;
    rect: DOMRect;
  } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const obstacles: Obstacle[] = shapePosition ? [{ rect: shapePosition.rect }] : [];

  return (
    <div className={styles.demoSection}>
      <div className={styles.demoDescription}>
        <p>
          Переместите фигуру рядом с дропдауном, затем откройте дропдаун — он откроется в свободном
          месте
        </p>
      </div>
      <div ref={containerRef} className={styles.demoContainer}>
        <div className={styles.demoDropdownWrapper}>
          <DropdownMenu
            id="demo-dropdown"
            trigger={<TriggerButton iconName="more-vertical" ariaLabel="Открыть демо меню" />}
            items={menuItems('Демо')}
            obstacles={obstacles}
          />
        </div>
        <DraggableShape
          initialX={250}
          initialY={150}
          onPositionChange={setShapePosition}
          containerRef={containerRef}
        />
      </div>
    </div>
  );
}
