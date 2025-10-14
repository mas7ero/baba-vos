import { CSSProperties, useEffect, useMemo, useState } from 'react';

/**
 * Provides a smooth width transition for progress indicators without relying on external animation libraries.
 */
export function useXPAnimation(value: number) {
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    const target = Math.max(0, Math.min(100, value));
    const frame = requestAnimationFrame(() => setDisplayValue(target));
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return useMemo<CSSProperties>(
    () => ({
      width: `${displayValue}%`,
      transition: 'width 600ms cubic-bezier(0.22, 1, 0.36, 1)'
    }),
    [displayValue]
  );
}

interface ModalTransitionResult {
  shouldRender: boolean;
  style: CSSProperties;
}

/**
 * Handles simple enter/exit transitions for modal overlays using CSS transitions.
 */
export function useModalTransition(visible: boolean, duration = 200): ModalTransitionResult {
  const [shouldRender, setShouldRender] = useState(visible);
  const [style, setStyle] = useState<CSSProperties>(() => ({
    opacity: visible ? 1 : 0,
    transform: visible ? 'translateY(0px)' : 'translateY(20px)',
    transition: `opacity ${duration}ms ease, transform ${duration}ms ease`
  }));

  useEffect(() => {
    let timeout: ReturnType<typeof setTimeout> | undefined;

    if (visible) {
      setShouldRender(true);
      const frame = requestAnimationFrame(() => {
        setStyle({
          opacity: 1,
          transform: 'translateY(0px)',
          transition: `opacity ${duration}ms ease, transform ${duration}ms ease`
        });
      });

      return () => {
        cancelAnimationFrame(frame);
      };
    }

    setStyle({
      opacity: 0,
      transform: 'translateY(20px)',
      transition: `opacity ${duration}ms ease, transform ${duration}ms ease`
    });

    timeout = setTimeout(() => setShouldRender(false), duration);

    return () => {
      if (timeout) {
        clearTimeout(timeout);
      }
    };
  }, [visible, duration]);

  return { shouldRender, style };
}
