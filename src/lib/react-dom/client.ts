import { ReactNode, render } from '../react';

interface Root {
  render: (element: ReactNode) => void;
}

export function createRoot(container: HTMLElement): Root {
  return {
    render(element: ReactNode) {
      render(element, container);
    }
  };
}
