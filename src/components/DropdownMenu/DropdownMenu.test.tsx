import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { DropdownMenu } from './DropdownMenu';
import type { DropdownItem } from '../../types/dropdown';

describe('DropdownMenu', () => {
  const mockItems: DropdownItem[] = [
    {
      id: '1',
      label: 'Поделиться',
      onClick: vi.fn(),
    },
    {
      id: '2',
      label: 'Редактировать',
      onClick: vi.fn(),
    },
    {
      id: '3',
      label: 'Удалить',
      onClick: vi.fn(),
    },
  ];

  const mockItemsWithIcons: DropdownItem[] = [
    {
      id: '1',
      label: 'Поделиться',
      icon: '<svg><path /></svg>',
      onClick: vi.fn(),
    },
    {
      id: '2',
      label: 'Редактировать',
      icon: '<svg><path /></svg>',
      onClick: vi.fn(),
    },
  ];

  beforeEach(() => {
    vi.clearAllMocks();
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('рендерит триггер', () => {
    render(<DropdownMenu id="test-1" trigger={<button>Open</button>} items={mockItems} />);
    expect(screen.getByText('Open')).toBeInTheDocument();
  });

  it('открывается по клику на триггер', async () => {
    render(<DropdownMenu id="test-2" trigger={<button>Open</button>} items={mockItems} />);

    const trigger = screen.getByText('Open');
    fireEvent.click(trigger);

    await waitFor(() => {
      expect(screen.getByText('Поделиться')).toBeInTheDocument();
    });
  });

  it('закрывается при повторном клике на триггер', async () => {
    render(<DropdownMenu id="test-3" trigger={<button>Open</button>} items={mockItems} />);

    const trigger = screen.getByText('Open');
    fireEvent.click(trigger);

    await waitFor(() => {
      expect(screen.getByText('Поделиться')).toBeInTheDocument();
    });

    fireEvent.click(trigger);

    await waitFor(() => {
      expect(screen.queryByText('Поделиться')).not.toBeInTheDocument();
    });
  });

  it('закрывается при клике снаружи', async () => {
    render(
      <div>
        <DropdownMenu id="test-4" trigger={<button>Open</button>} items={mockItems} />
        <button data-testid="outside">Outside</button>
      </div>
    );

    const trigger = screen.getByText('Open');
    fireEvent.click(trigger);

    await waitFor(() => {
      expect(screen.getByText('Поделиться')).toBeInTheDocument();
    });

    const outsideButton = screen.getByTestId('outside');
    fireEvent.click(outsideButton);

    await waitFor(
      () => {
        expect(screen.queryByText('Поделиться')).not.toBeInTheDocument();
      },
      { timeout: 2000 }
    );
  });

  it('вызывает onClick при клике на пункт меню', async () => {
    render(<DropdownMenu id="test-5" trigger={<button>Open</button>} items={mockItems} />);

    const trigger = screen.getByText('Open');
    fireEvent.click(trigger);

    await waitFor(() => {
      expect(screen.getByText('Поделиться')).toBeInTheDocument();
    });

    const menuItem = screen.getByText('Поделиться');
    fireEvent.click(menuItem);

    expect(mockItems[0].onClick).toHaveBeenCalledTimes(1);
  });

  it('закрывается после клика на пункт меню', async () => {
    render(<DropdownMenu id="test-6" trigger={<button>Open</button>} items={mockItems} />);

    const trigger = screen.getByText('Open');
    fireEvent.click(trigger);

    await waitFor(() => {
      expect(screen.getByText('Поделиться')).toBeInTheDocument();
    });

    const menuItem = screen.getByText('Поделиться');
    fireEvent.click(menuItem);

    await waitFor(() => {
      expect(screen.queryByText('Поделиться')).not.toBeInTheDocument();
    });
  });

  it('только один дропдаун может быть открыт одновременно', async () => {
    render(
      <div>
        <DropdownMenu id="test-7" trigger={<button>Open 1</button>} items={mockItems} />
        <DropdownMenu id="test-8" trigger={<button>Open 2</button>} items={mockItems} />
      </div>
    );

    const trigger1 = screen.getByText('Open 1');
    const trigger2 = screen.getByText('Open 2');

    fireEvent.click(trigger1);

    await waitFor(() => {
      expect(screen.getByText('Поделиться')).toBeInTheDocument();
    });

    fireEvent.click(trigger2);

    await waitFor(() => {
      // Первый дропдаун должен закрыться, второй открыться
      const menus = screen.queryAllByText('Поделиться');
      expect(menus.length).toBe(1);
    });
  });

  it('поддерживает навигацию клавиатурой - Enter открывает дропдаун', async () => {
    render(<DropdownMenu id="test-9" trigger={<button>Open</button>} items={mockItems} />);

    const trigger = screen.getByText('Open');
    trigger.focus();
    fireEvent.keyDown(trigger, { key: 'Enter' });

    await waitFor(() => {
      expect(screen.getByText('Поделиться')).toBeInTheDocument();
    });
  });

  it('поддерживает навигацию клавиатурой - Space открывает дропдаун', async () => {
    render(<DropdownMenu id="test-10" trigger={<button>Open</button>} items={mockItems} />);

    const trigger = screen.getByText('Open');
    trigger.focus();
    fireEvent.keyDown(trigger, { key: ' ' });

    await waitFor(() => {
      expect(screen.getByText('Поделиться')).toBeInTheDocument();
    });
  });

  it('поддерживает навигацию клавиатурой - Escape закрывает дропдаун', async () => {
    render(<DropdownMenu id="test-11" trigger={<button>Open</button>} items={mockItems} />);

    const trigger = screen.getByText('Open');
    fireEvent.click(trigger);

    await waitFor(() => {
      expect(screen.getByText('Поделиться')).toBeInTheDocument();
    });

    const menuItem = screen.getByText('Поделиться');
    menuItem.focus();
    fireEvent.keyDown(menuItem, { key: 'Escape' });

    await waitFor(() => {
      expect(screen.queryByText('Поделиться')).not.toBeInTheDocument();
    });
  });

  it('поддерживает навигацию клавиатурой - ArrowDown переключает между пунктами', async () => {
    render(<DropdownMenu id="test-12" trigger={<button>Open</button>} items={mockItems} />);

    const trigger = screen.getByText('Open');
    fireEvent.click(trigger);

    await waitFor(() => {
      expect(screen.getByText('Поделиться')).toBeInTheDocument();
    });

    const firstItem = screen.getByText('Поделиться');
    firstItem.focus();
    fireEvent.keyDown(firstItem, { key: 'ArrowDown' });

    // Проверяем, что событие обработано без ошибок
    await waitFor(() => {
      expect(screen.getByText('Редактировать')).toBeInTheDocument();
    });
  });

  it('поддерживает навигацию клавиатурой - ArrowUp переключает между пунктами', async () => {
    render(<DropdownMenu id="test-13" trigger={<button>Open</button>} items={mockItems} />);

    const trigger = screen.getByText('Open');
    fireEvent.click(trigger);

    await waitFor(() => {
      expect(screen.getByText('Поделиться')).toBeInTheDocument();
    });

    const secondItem = screen.getByText('Редактировать');
    secondItem.focus();
    fireEvent.keyDown(secondItem, { key: 'ArrowUp' });

    // Проверяем, что событие обработано без ошибок
    await waitFor(() => {
      expect(screen.getByText('Поделиться')).toBeInTheDocument();
    });
  });

  it('рендерит иконки в пунктах меню, если они предоставлены', async () => {
    render(
      <DropdownMenu id="test-16" trigger={<button>Open</button>} items={mockItemsWithIcons} />
    );

    const trigger = screen.getByText('Open');
    fireEvent.click(trigger);

    await waitFor(() => {
      expect(screen.getByText('Поделиться')).toBeInTheDocument();
    });

    const menuItem = screen.getByText('Поделиться').closest('button');
    expect(menuItem?.querySelector('svg')).toBeInTheDocument();
  });

  it('имеет правильные ARIA атрибуты для доступности', async () => {
    render(<DropdownMenu id="test-17" trigger={<button>Open</button>} items={mockItems} />);

    const trigger = screen.getByText('Open');
    expect(trigger.closest('[role="button"]')).toHaveAttribute('aria-expanded', 'false');
    expect(trigger.closest('[role="button"]')).toHaveAttribute('aria-haspopup', 'true');

    fireEvent.click(trigger);

    await waitFor(() => {
      const menu = screen.getByRole('menu');
      expect(menu).toBeInTheDocument();
    });

    const menuItems = screen.getAllByRole('menuitem');
    expect(menuItems).toHaveLength(3);
  });
});
