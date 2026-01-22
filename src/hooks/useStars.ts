import { useEffect } from 'react';

interface StarConfig {
  elementId: string;
  count: number;
}

export function useStars(configs: StarConfig[]) {
  useEffect(() => {
    const generateStars = (count: number): string => {
      const stars: string[] = [];
      for (let i = 0; i < count; i++) {
        const x = Math.floor(Math.random() * 2000);
        const y = Math.floor(Math.random() * 2000);
        stars.push(`${x}px ${y}px #FFF`);
      }
      return stars.join(', ');
    };

    configs.forEach(({ elementId, count }) => {
      const element = document.getElementById(elementId);
      if (element) {
        const shadow = generateStars(count);
        element.style.setProperty(`--${elementId}-shadow`, shadow);
        element.style.boxShadow = shadow;
      }
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []); // configs всегда константа, зависимость не нужна
}
