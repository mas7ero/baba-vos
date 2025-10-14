import { createContext, ReactNode, useCallback, useContext, useMemo, useReducer } from 'react';
import { ModalState, Notification } from '../types/ui';

interface UIState {
  notifications: Notification[];
  modals: ModalState;
}

type UIAction =
  | { type: 'ADD_NOTIFICATION'; payload: Notification }
  | { type: 'REMOVE_NOTIFICATION'; payload: string }
  | { type: 'SET_LEVEL_UP_MODAL'; payload: boolean };

interface UIContextValue extends UIState {
  addNotification: (notification: Notification) => void;
  removeNotification: (id: string) => void;
  setLevelUpModal: (open: boolean) => void;
}

const UIContext = createContext<UIContextValue | undefined>(undefined);

const initialState: UIState = {
  notifications: [],
  modals: { levelUp: false }
};

function uiReducer(state: UIState, action: UIAction): UIState {
  switch (action.type) {
    case 'ADD_NOTIFICATION':
      return { ...state, notifications: [action.payload, ...state.notifications].slice(0, 5) };
    case 'REMOVE_NOTIFICATION':
      return { ...state, notifications: state.notifications.filter((n) => n.id !== action.payload) };
    case 'SET_LEVEL_UP_MODAL':
      return { ...state, modals: { ...state.modals, levelUp: action.payload } };
    default:
      return state;
  }
}

export function UIProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(uiReducer, initialState);

  const addNotification = useCallback((notification: Notification) => {
    dispatch({ type: 'ADD_NOTIFICATION', payload: notification });
  }, []);

  const removeNotification = useCallback((id: string) => {
    dispatch({ type: 'REMOVE_NOTIFICATION', payload: id });
  }, []);

  const setLevelUpModal = useCallback((open: boolean) => {
    dispatch({ type: 'SET_LEVEL_UP_MODAL', payload: open });
  }, []);

  const value = useMemo(
    () => ({
      ...state,
      addNotification,
      removeNotification,
      setLevelUpModal
    }),
    [state, addNotification, removeNotification, setLevelUpModal]
  );

  return <UIContext.Provider value={value}>{children}</UIContext.Provider>;
}

export function useUIContext(): UIContextValue {
  const context = useContext(UIContext);
  if (!context) {
    throw new Error('useUIContext must be used within UIProvider');
  }
  return context;
}
