import { useState, useEffect, useRef, useCallback } from 'react';
import type { DropdownPosition, Position, Obstacle } from '../types/dropdown';

interface UseDropdownPositionProps {
  triggerRef: React.RefObject<HTMLElement | null>;
  dropdownRef: React.RefObject<HTMLDivElement | null>;
  isOpen: boolean;
  obstacles?: Obstacle[];
}

interface UseDropdownPositionReturn {
  position: DropdownPosition;
  style: Position;
}

const GAP = 8; // Отступ между триггером и дропдауном

// Проверка видимости элемента в viewport
function isElementVisible(element: HTMLElement): boolean {
  const rect = element.getBoundingClientRect();
  const viewportWidth = window.innerWidth || document.documentElement.clientWidth;
  const viewportHeight = window.innerHeight || document.documentElement.clientHeight;

  return (
    rect.bottom > 0 && rect.top < viewportHeight && rect.right > 0 && rect.left < viewportWidth
  );
}

// Проверка пересечения препятствия с потенциальной позицией дропдауна
function checkObstacleIntersection(
  obstacleRect: DOMRect,
  dropdownX: number,
  dropdownY: number,
  dropdownWidth: number,
  dropdownHeight: number
): boolean {
  return (
    obstacleRect.left < dropdownX + dropdownWidth &&
    obstacleRect.right > dropdownX &&
    obstacleRect.top < dropdownY + dropdownHeight &&
    obstacleRect.bottom > dropdownY
  );
}

// Поиск ближайшего родителя с position: relative или absolute
function findPositionedContainer(element: HTMLElement): HTMLElement | null {
  let container: HTMLElement | null = element.parentElement;
  while (container && window.getComputedStyle(container).position === 'static') {
    container = container.parentElement;
  }
  return container && container !== document.body ? container : null;
}

export function useDropdownPosition({
  triggerRef,
  dropdownRef,
  isOpen,
  obstacles = [],
}: UseDropdownPositionProps): UseDropdownPositionReturn {
  const [position, setPosition] = useState<DropdownPosition>('bottom-right');
  const [style, setStyle] = useState<Position>({});
  const rafIdRef = useRef<number | undefined>(undefined);

  const calculatePosition = useCallback(() => {
    if (!triggerRef.current || !isOpen) {
      return;
    }

    // Проверяем видимость триггера перед обновлением позиции
    if (!isElementVisible(triggerRef.current)) {
      return;
    }

    const triggerRect = triggerRef.current.getBoundingClientRect();
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;

    // Получаем размеры дропдауна, если он уже отрендерен
    let dropdownWidth = 260; // max-width по умолчанию
    let dropdownHeight = 0;

    if (dropdownRef.current) {
      const dropdownRect = dropdownRef.current.getBoundingClientRect();
      dropdownWidth = dropdownRect.width;
      dropdownHeight = dropdownRect.height;
    }

    // Вычисляем доступное пространство в каждом направлении с учетом размеров дропдауна и препятствий
    let spaceBottom = viewportHeight - triggerRect.bottom;
    let spaceTop = triggerRect.top;
    let spaceRight = viewportWidth - triggerRect.right;
    let spaceLeft = triggerRect.left;

    // Учитываем препятствия
    obstacles.forEach((obstacle) => {
      const obstacleRect = obstacle.rect;

      // Проверяем, находится ли препятствие рядом с триггером
      const influenceRadius = dropdownWidth + dropdownHeight + GAP * 2;
      const triggerCenterX = triggerRect.left + triggerRect.width / 2;
      const triggerCenterY = triggerRect.top + triggerRect.height / 2;
      const obstacleCenterX = obstacleRect.left + obstacleRect.width / 2;
      const obstacleCenterY = obstacleRect.top + obstacleRect.height / 2;
      const distanceX = Math.abs(obstacleCenterX - triggerCenterX);
      const distanceY = Math.abs(obstacleCenterY - triggerCenterY);

      if (distanceX > influenceRadius && distanceY > influenceRadius) {
        return;
      }

      // Проверяем пересечение с позицией справа
      const rightX = triggerRect.right + GAP;
      const rightY = triggerRect.top;
      if (checkObstacleIntersection(obstacleRect, rightX, rightY, dropdownWidth, dropdownHeight)) {
        spaceRight = Math.min(spaceRight, obstacleRect.left - triggerRect.right - GAP);
      }

      // Проверяем пересечение с позицией слева
      const leftX = triggerRect.left - dropdownWidth - GAP;
      const leftY = triggerRect.top;
      if (checkObstacleIntersection(obstacleRect, leftX, leftY, dropdownWidth, dropdownHeight)) {
        spaceLeft = Math.min(spaceLeft, triggerRect.left - obstacleRect.right - GAP);
      }

      // Проверяем пересечение с позицией снизу
      const bottomX = triggerRect.left;
      const bottomY = triggerRect.bottom + GAP;
      if (
        checkObstacleIntersection(obstacleRect, bottomX, bottomY, dropdownWidth, dropdownHeight)
      ) {
        spaceBottom = Math.min(spaceBottom, obstacleRect.top - triggerRect.bottom - GAP);
      }

      // Проверяем пересечение с позицией сверху
      const topX = triggerRect.left;
      const topY = triggerRect.top - dropdownHeight - GAP;
      if (checkObstacleIntersection(obstacleRect, topX, topY, dropdownWidth, dropdownHeight)) {
        spaceTop = Math.min(spaceTop, triggerRect.top - obstacleRect.bottom - GAP);
      }
    });

    // Определяем вертикальное направление с учетом высоты дропдауна
    const verticalDirection =
      spaceBottom >= dropdownHeight && spaceBottom >= spaceTop ? 'bottom' : 'top';
    // Определяем горизонтальное направление с учетом ширины дропдауна
    const horizontalDirection =
      spaceRight >= dropdownWidth && spaceRight >= spaceLeft ? 'right' : 'left';

    const newPosition: DropdownPosition =
      `${verticalDirection}-${horizontalDirection}` as DropdownPosition;

    // Получаем позицию триггера относительно документа
    const triggerTop = triggerRect.top + window.scrollY;
    const triggerLeft = triggerRect.left + window.scrollX;
    const triggerBottom = triggerRect.bottom + window.scrollY;

    // Получаем позицию контейнера (родителя с position: relative)
    const container = findPositionedContainer(triggerRef.current);
    const containerTop = container
      ? container.getBoundingClientRect().top + window.scrollY
      : 0;
    const containerLeft = container
      ? container.getBoundingClientRect().left + window.scrollX
      : 0;

    // Вычисляем координаты относительно контейнера
    const newStyle: Position = {};

    if (verticalDirection === 'bottom') {
      newStyle.top = triggerBottom - containerTop + GAP;
    } else {
      const containerHeight = container?.getBoundingClientRect().height ?? window.innerHeight;
      newStyle.bottom = containerHeight - (triggerTop - containerTop) + GAP;
    }

    if (horizontalDirection === 'right') {
      newStyle.left = triggerLeft - containerLeft;
    } else {
      const containerWidth = container?.getBoundingClientRect().width ?? window.innerWidth;
      newStyle.right = containerWidth - (triggerLeft - containerLeft) - triggerRect.width;
    }

    // Обновляем состояние
    setPosition(newPosition);
    setStyle(newStyle);
  }, [triggerRef, dropdownRef, isOpen, obstacles]);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    const updatePosition = () => {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
      rafIdRef.current = requestAnimationFrame(() => {
        calculatePosition();
      });
    };

    // Первоначальный расчет
    updatePosition();

    // Обработчики для скролла и изменения размера окна
    window.addEventListener('scroll', updatePosition, { passive: true });
    window.addEventListener('resize', updatePosition, { passive: true });

    return () => {
      if (rafIdRef.current) {
        cancelAnimationFrame(rafIdRef.current);
      }
      window.removeEventListener('scroll', updatePosition);
      window.removeEventListener('resize', updatePosition);
    };
  }, [isOpen, calculatePosition]);

  return { position, style };
}
