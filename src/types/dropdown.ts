export type DropdownPosition = 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';

export interface Position {
  top?: number;
  bottom?: number;
  left?: number;
  right?: number;
}

export interface DropdownItem {
  id: string;
  label: string;
  icon?: string;
  onClick: () => void;
}

export interface Obstacle {
  rect: DOMRect;
}
