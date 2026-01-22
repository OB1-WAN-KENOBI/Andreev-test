import { createContext, useContext, useState } from 'react';
import type { ReactNode } from 'react';

export type Theme = 'rebel' | 'empire';

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>('rebel');

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'rebel' ? 'empire' : 'rebel'));
  };

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
}
