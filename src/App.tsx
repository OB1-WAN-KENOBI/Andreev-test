import { useEffect } from 'react';
import { ThemeSwitcher } from './components/ThemeSwitcher/ThemeSwitcher';
import { StarsBackground } from './components/StarsBackground/StarsBackground';
import { CornerDropdownsSection } from './components/CornerDropdownsSection/CornerDropdownsSection';
import { DemoSection } from './components/DemoSection/DemoSection';
import { useTheme } from './contexts/ThemeContext';
import { useStars } from './hooks/useStars';
import { createMenuItems } from './utils/menuItems';
import { useActionLog } from './hooks/useActionLog';
import './App.css';

const STARS_CONFIG = [
  { elementId: 'stars', count: 700 },
  { elementId: 'stars2', count: 200 },
  { elementId: 'stars3', count: 100 },
];

function App() {
  const { theme } = useTheme();
  const { logAction } = useActionLog();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  useStars(STARS_CONFIG);

  const menuItems = (prefix: string) => createMenuItems(prefix, logAction);

  return (
    <div className="app" data-theme={theme}>
      <StarsBackground />
      <ThemeSwitcher />
      <div className="content">
        <CornerDropdownsSection menuItems={menuItems} />
        <DemoSection menuItems={menuItems} />
      </div>
    </div>
  );
}

export default App;
