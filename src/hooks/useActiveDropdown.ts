import { useState, useEffect, useCallback } from 'react';

// Глобальное состояние для отслеживания активного дропдауна
let activeDropdownId: string | null = null;
const listeners = new Set<(id: string | null) => void>();

function setActiveDropdown(id: string | null): void {
  activeDropdownId = id;
  listeners.forEach((listener) => listener(id));
}

export function useActiveDropdown(id: string) {
  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    const handleChange = (activeId: string | null) => {
      setIsActive(activeId === id);
    };

    listeners.add(handleChange);

    return () => {
      listeners.delete(handleChange);
      if (activeDropdownId === id) {
        setActiveDropdown(null);
      }
    };
  }, [id]);

  const open = useCallback(() => {
    setActiveDropdown(id);
  }, [id]);

  const close = useCallback(() => {
    if (activeDropdownId === id) {
      setActiveDropdown(null);
    }
  }, [id]);

  const toggle = useCallback(() => {
    if (activeDropdownId === id) {
      setActiveDropdown(null);
    } else {
      setActiveDropdown(id);
    }
  }, [id]);

  return { isActive, open, close, toggle };
}

// Хук для обработки клика снаружи
export function useClickOutside(
  ref: React.RefObject<HTMLElement | null>,
  handler: () => void
): void {
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node | null;
      if (ref.current && target && !ref.current.contains(target)) {
        handler();
      }
    };

    // Используем click для лучшей совместимости с touch-устройствами
    document.addEventListener('click', handleClickOutside, true);
    document.addEventListener('touchend', handleClickOutside, true);

    return () => {
      document.removeEventListener('click', handleClickOutside, true);
      document.removeEventListener('touchend', handleClickOutside, true);
    };
  }, [ref, handler]);
}
