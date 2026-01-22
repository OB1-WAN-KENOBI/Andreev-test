import { describe, it, expect, beforeEach, afterEach } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { useActiveDropdown } from './useActiveDropdown';

describe('useActiveDropdown', () => {
  beforeEach(() => {
    // Очищаем глобальное состояние перед каждым тестом
    const { result } = renderHook(() => useActiveDropdown('test-1'));
    act(() => {
      result.current.close();
    });
  });

  afterEach(() => {
    // Очищаем глобальное состояние после каждого теста
    const { result } = renderHook(() => useActiveDropdown('test-cleanup'));
    act(() => {
      result.current.close();
    });
  });

  it('возвращает isActive = false по умолчанию', () => {
    const { result } = renderHook(() => useActiveDropdown('test-1'));

    expect(result.current.isActive).toBe(false);
  });

  it('открывает дропдаун при вызове open', () => {
    const { result } = renderHook(() => useActiveDropdown('test-2'));

    act(() => {
      result.current.open();
    });

    expect(result.current.isActive).toBe(true);
  });

  it('закрывает дропдаун при вызове close', () => {
    const { result } = renderHook(() => useActiveDropdown('test-3'));

    act(() => {
      result.current.open();
    });

    expect(result.current.isActive).toBe(true);

    act(() => {
      result.current.close();
    });

    expect(result.current.isActive).toBe(false);
  });

  it('переключает состояние при вызове toggle', () => {
    const { result } = renderHook(() => useActiveDropdown('test-4'));

    act(() => {
      result.current.toggle();
    });

    expect(result.current.isActive).toBe(true);

    act(() => {
      result.current.toggle();
    });

    expect(result.current.isActive).toBe(false);
  });

  it('закрывает предыдущий дропдаун при открытии нового', () => {
    const { result: result1 } = renderHook(() => useActiveDropdown('test-5'));
    const { result: result2 } = renderHook(() => useActiveDropdown('test-6'));

    act(() => {
      result1.current.open();
    });

    expect(result1.current.isActive).toBe(true);
    expect(result2.current.isActive).toBe(false);

    act(() => {
      result2.current.open();
    });

    expect(result1.current.isActive).toBe(false);
    expect(result2.current.isActive).toBe(true);
  });

  it('не закрывает дропдаун при вызове close на неактивном дропдауне', () => {
    const { result: result1 } = renderHook(() => useActiveDropdown('test-7'));
    const { result: result2 } = renderHook(() => useActiveDropdown('test-8'));

    act(() => {
      result1.current.open();
    });

    expect(result1.current.isActive).toBe(true);
    expect(result2.current.isActive).toBe(false);

    act(() => {
      result2.current.close();
    });

    expect(result1.current.isActive).toBe(true);
    expect(result2.current.isActive).toBe(false);
  });
});
