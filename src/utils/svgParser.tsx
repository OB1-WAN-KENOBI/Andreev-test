export function parseSvg(svgString: string, svgSize: number): React.ReactNode {
  if (!svgString) {
    return null;
  }

  // Парсим SVG строку для извлечения атрибутов
  const parser = new DOMParser();
  const doc = parser.parseFromString(svgString, 'image/svg+xml');
  const svgElement = doc.querySelector('svg');

  if (!svgElement) {
    return null;
  }

  // Извлекаем атрибуты для сохранения стилей
  const viewBox = svgElement.getAttribute('viewBox') || '0 0 24 24';
  const fill = svgElement.getAttribute('fill') || 'none';
  const stroke = svgElement.getAttribute('stroke') || 'currentColor';
  const strokeWidth = svgElement.getAttribute('stroke-width') || '2';
  const strokeLinecap =
    (svgElement.getAttribute('stroke-linecap') as 'round' | 'butt' | 'square') || 'round';
  const strokeLinejoin =
    (svgElement.getAttribute('stroke-linejoin') as 'round' | 'miter' | 'bevel') || 'round';

  return (
    <svg
      width={svgSize}
      height={svgSize}
      viewBox={viewBox}
      fill={fill}
      stroke={stroke}
      strokeWidth={strokeWidth}
      strokeLinecap={strokeLinecap}
      strokeLinejoin={strokeLinejoin}
      dangerouslySetInnerHTML={{ __html: svgElement.innerHTML }}
    />
  );
}
