import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { ThemeProvider } from '../../contexts/ThemeContext';
import { ThemeSwitcher } from './ThemeSwitcher';

describe('ThemeSwitcher', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  const renderWithProvider = () => {
    return render(
      <ThemeProvider>
        <ThemeSwitcher />
      </ThemeProvider>
    );
  };

  it('рендерит оба переключателя темы', () => {
    renderWithProvider();

    expect(screen.getByLabelText('Переключить на тему повстанцев')).toBeInTheDocument();
    expect(screen.getByLabelText('Переключить на тему империи')).toBeInTheDocument();
  });

  it('по умолчанию активна тема повстанцев', () => {
    renderWithProvider();

    const rebelButton = screen.getByLabelText('Переключить на тему повстанцев');
    expect(rebelButton.className).toContain('active');
  });

  it('переключает тему при клике на кнопку империи', () => {
    renderWithProvider();

    const empireButton = screen.getByLabelText('Переключить на тему империи');
    fireEvent.click(empireButton);

    expect(empireButton.className).toContain('active');
    const rebelButton = screen.getByLabelText('Переключить на тему повстанцев');
    expect(rebelButton.className).not.toContain('active');
  });

  it('переключает тему обратно при клике на кнопку повстанцев', () => {
    renderWithProvider();

    const empireButton = screen.getByLabelText('Переключить на тему империи');
    fireEvent.click(empireButton);

    const rebelButton = screen.getByLabelText('Переключить на тему повстанцев');
    fireEvent.click(rebelButton);

    expect(rebelButton.className).toContain('active');
    expect(empireButton.className).not.toContain('active');
  });

  it('переключает тему при клике на уже активную кнопку', () => {
    renderWithProvider();

    const rebelButton = screen.getByLabelText('Переключить на тему повстанцев');
    fireEvent.click(rebelButton);

    // После клика тема переключается (теперь это ожидаемое поведение)
    expect(rebelButton.className).not.toContain('active');
  });

  it('рендерит SVG иконки для обеих тем', () => {
    renderWithProvider();

    const rebelButton = screen.getByLabelText('Переключить на тему повстанцев');
    const empireButton = screen.getByLabelText('Переключить на тему империи');

    expect(rebelButton.querySelector('svg')).toBeInTheDocument();
    expect(empireButton.querySelector('svg')).toBeInTheDocument();
  });
});
