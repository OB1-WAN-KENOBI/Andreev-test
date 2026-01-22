import feather from 'feather-icons';
import { parseSvg } from '../../utils/svgParser';
import styles from './TriggerButton.module.css';

type FeatherIconName =
  | 'more-vertical'
  | 'more-horizontal'
  | 'menu'
  | 'settings'
  | 'chevron-down'
  | string;

interface TriggerButtonProps {
  iconName: FeatherIconName;
  size?: number;
  ariaLabel?: string;
}

export function TriggerButton({
  iconName,
  size = 20,
  ariaLabel = 'Открыть меню',
}: TriggerButtonProps) {
  // Получаем SVG строку из feather-icons
  const iconSvgString =
    feather.icons[iconName as keyof typeof feather.icons]?.toSvg({
      width: size,
      height: size,
    }) || '';

  // Проверка существования иконки в dev-mode
  if (import.meta.env.DEV && !iconSvgString) {
    console.warn(
      `[TriggerButton] Иконка "${iconName}" не найдена в feather-icons. Проверьте правильность имени иконки.`
    );
  }

  const parsedSvg = parseSvg(iconSvgString, size);

  return (
    <button className={styles.button} type="button" aria-label={ariaLabel}>
      {parsedSvg}
    </button>
  );
}
