export interface Notification {
  id: string;
  title: string;
  message: string;
  severity: 'info' | 'success' | 'warning' | 'error';
  duration: number;
}

export interface ModalState {
  levelUp: boolean;
}

export type NavigationPage = 'system' | 'profile' | 'quests' | 'analytics' | 'ai';
