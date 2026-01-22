import feather from 'feather-icons';
import type { DropdownItem } from '../types/dropdown';

export const MENU_ITEMS_TEMPLATE: Omit<DropdownItem, 'onClick'>[] = [
  {
    id: 'share',
    label: 'Поделиться в социальных сетях',
    icon: feather.icons.share.toSvg({ width: 16, height: 16 }),
  },
  {
    id: 'edit',
    label: 'Редактировать страницу',
    icon: feather.icons.edit.toSvg({ width: 16, height: 16 }),
  },
  {
    id: 'delete',
    label: 'Удалить страницу',
    icon: feather.icons['trash-2'].toSvg({ width: 16, height: 16 }),
  },
];

export function createMenuItems(
  prefix: string,
  logAction: (action: string) => void
): DropdownItem[] {
  return MENU_ITEMS_TEMPLATE.map((template) => ({
    ...template,
    id: `${prefix}-${template.id}`,
    onClick: () => logAction(`${prefix}: ${template.label}`),
  }));
}
