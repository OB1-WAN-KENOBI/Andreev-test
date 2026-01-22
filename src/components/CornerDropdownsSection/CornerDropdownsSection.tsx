import { DropdownMenu } from '../DropdownMenu/DropdownMenu';
import { TriggerButton } from '../TriggerButton/TriggerButton';
import { ActionLog } from '../ActionLog/ActionLog';
import type { DropdownItem } from '../../types/dropdown';
import styles from './CornerDropdownsSection.module.css';

interface CornerDropdownsSectionProps {
  menuItems: (prefix: string) => DropdownItem[];
}

interface DropdownConfig {
  id: string;
  prefix: string;
  className: string;
}

const dropdownConfigs: DropdownConfig[] = [
  { id: 'dropdown-top-left', prefix: 'Верх-лево', className: styles.cornerTopLeft },
  { id: 'dropdown-top-right', prefix: 'Верх-право', className: styles.cornerTopRight },
  {
    id: 'dropdown-bottom-left',
    prefix: 'Низ-лево',
    className: styles.cornerBottomLeft,
  },
  {
    id: 'dropdown-bottom-right',
    prefix: 'Низ-право',
    className: styles.cornerBottomRight,
  },
];

export function CornerDropdownsSection({ menuItems }: CornerDropdownsSectionProps) {
  return (
    <div className={styles.cornerDropdowns}>
      {dropdownConfigs.map((config) => (
        <div key={config.id} className={`${styles.cornerDropdown} ${config.className}`}>
          <DropdownMenu
            id={config.id}
            trigger={
              <TriggerButton
                iconName="more-vertical"
                ariaLabel={`Открыть меню ${config.prefix}`}
              />
            }
            items={menuItems(config.prefix)}
          />
        </div>
      ))}
      <ActionLog />
    </div>
  );
}
