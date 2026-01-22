import { useRef, useEffect } from 'react';
import { useDropdownPosition } from '../../hooks/useDropdownPosition';
import { useActiveDropdown, useClickOutside } from '../../hooks/useActiveDropdown';
import styles from './DropdownMenu.module.css';
import type { DropdownItem, Obstacle } from '../../types/dropdown';

interface DropdownMenuProps {
  trigger: React.ReactNode;
  items: DropdownItem[];
  id: string;
  obstacles?: Obstacle[];
}

export function DropdownMenu({ trigger, items, id, obstacles }: DropdownMenuProps) {
  const triggerRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const menuItemRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const { isActive, toggle, close, open } = useActiveDropdown(id);
  const { position, style } = useDropdownPosition({
    triggerRef,
    dropdownRef,
    isOpen: isActive,
    obstacles,
  });

  const dropdownId = `dropdown-${id}`;

  const containerRef = useRef<HTMLDivElement>(null);
  useClickOutside(containerRef, close);

  // Intersection Observer для отслеживания видимости триггера
  const isActiveRef = useRef(isActive);
  isActiveRef.current = isActive;
  const wasOpenBeforeExitRef = useRef(false);
  const autoToggleRef = useRef(false);

  // Управление фокусом при открытии/закрытии
  useEffect(() => {
    if (isActive && dropdownRef.current) {
      menuItemRefs.current[0]?.focus();
    }

    const wasAuto = autoToggleRef.current;
    
    if (!isActive && triggerRef.current && !wasAuto) {
      triggerRef.current.focus();
    }

    // Сбрасываем флаг авто-переключения после обработки
    autoToggleRef.current = false;

    // Сбрасываем флаг "был открыт перед выходом" только при ручном закрытии
    // (не при авто-закрытии из-за viewport)
    if (!isActive && !wasAuto) {
      wasOpenBeforeExitRef.current = false;
    }
  }, [isActive]);

  useEffect(() => {
    if (!triggerRef.current) {
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) {
            // Закрываем только если этот дроп был активен
            if (isActiveRef.current) {
              autoToggleRef.current = true;
              wasOpenBeforeExitRef.current = true;
              close();
            }
          } else {
            // Восстанавливаем только если этот дроп был открыт перед выходом
            if (wasOpenBeforeExitRef.current && !isActiveRef.current) {
              wasOpenBeforeExitRef.current = false;
              autoToggleRef.current = true;
              requestAnimationFrame(open);
            }
          }
        });
      },
      {
        threshold: 0,
        rootMargin: '0px',
      }
    );

    observer.observe(triggerRef.current);

    return () => {
      observer.disconnect();
    };
  }, [close, open]);

  // Базовая навигация клавиатурой для триггера
  const handleTriggerKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      toggle();
    } else if (e.key === 'Escape' && isActive) {
      e.preventDefault();
      close();
    }
  };

  // Базовая навигация клавиатурой для пунктов меню
  const handleMenuItemKeyDown = (e: React.KeyboardEvent, index: number) => {
    const itemsCount = items.length;

    switch (e.key) {
      case 'ArrowDown': {
        e.preventDefault();
        const nextIndex = (index + 1) % itemsCount;
        menuItemRefs.current[nextIndex]?.focus();
        break;
      }
      case 'ArrowUp': {
        e.preventDefault();
        const prevIndex = (index - 1 + itemsCount) % itemsCount;
        menuItemRefs.current[prevIndex]?.focus();
        break;
      }
      case 'Escape':
        e.preventDefault();
        close();
        break;
    }
  };

  return (
    <div ref={containerRef} className={styles.container}>
      <div
        ref={triggerRef}
        onClick={toggle}
        className={styles.trigger}
        role="button"
        tabIndex={0}
        aria-expanded={isActive}
        aria-haspopup="true"
        aria-controls={dropdownId}
        aria-label="Открыть меню"
        onKeyDown={handleTriggerKeyDown}
      >
        {trigger}
      </div>
      {isActive && (
        <div
          ref={dropdownRef}
          id={dropdownId}
          className={`${styles.dropdown} ${styles[position]}`}
          style={style}
          role="menu"
          aria-label="Меню"
        >
          <div className={styles.menu}>
            {items.map((item, index) => (
              <button
                key={item.id}
                ref={(el) => {
                  menuItemRefs.current[index] = el;
                }}
                type="button"
                className={styles.menuItem}
                role="menuitem"
                onClick={() => {
                  item.onClick();
                  close();
                }}
                onKeyDown={(e) => handleMenuItemKeyDown(e, index)}
              >
                <span className={styles.menuItemLabel}>{item.label}</span>
                {item.icon && (
                  <span
                    className={styles.menuItemIcon}
                    aria-hidden="true"
                    dangerouslySetInnerHTML={{ __html: item.icon }}
                  />
                )}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
