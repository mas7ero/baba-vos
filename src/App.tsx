import { useState } from 'react';
import NotificationToast from './components/NotificationToast';
import { useNotifications } from './hooks/useNotifications';
import GlowButton from './components/GlowButton';
import ModalOverlay from './components/ModalOverlay';
import { useUIContext } from './contexts/UIContext';
import { NavigationPage } from './types/ui';
import SystemStatus from './pages/SystemStatus';
import HunterProfile from './pages/HunterProfile';
import QuestManagement from './pages/QuestManagement';
import ProgressAnalytics from './pages/ProgressAnalytics';
import AIAgent from './pages/AIAgent';

const navItems: Array<{ id: NavigationPage; label: string }> = [
  { id: 'system', label: 'System Status' },
  { id: 'profile', label: 'Hunter Profile' },
  { id: 'quests', label: 'Quest Management' },
  { id: 'analytics', label: 'Progress Analytics' },
  { id: 'ai', label: 'AI Agent' }
];

function App() {
  const { notifications, removeNotification } = useNotifications();
  const { modals, setLevelUpModal } = useUIContext();
  const [activePage, setActivePage] = useState<NavigationPage>('system');

  const handleNavigate = (page: NavigationPage) => {
    setActivePage(page);
  };

  const renderPage = () => {
    switch (activePage) {
      case 'system':
        return <SystemStatus onNavigate={handleNavigate} />;
      case 'profile':
        return <HunterProfile />;
      case 'quests':
        return <QuestManagement />;
      case 'analytics':
        return <ProgressAnalytics />;
      case 'ai':
        return <AIAgent onNavigate={handleNavigate} />;
      default:
        return null;
    }
  };

  return (
    <div className="app-root">
      <header className="app-header">
        <h1 className="app-title">Solo Leveling System</h1>
        <nav className="app-nav">
          {navItems.map((item) => (
            <GlowButton key={item.id} onClick={() => handleNavigate(item.id)} active={activePage === item.id}>
              {item.label}
            </GlowButton>
          ))}
        </nav>
      </header>
      <main className="app-main">{renderPage()}</main>
      <div className="toast-stack">
        {notifications.map((notification) => (
          <NotificationToast
            key={notification.id}
            notification={notification}
            onDismiss={() => removeNotification(notification.id)}
          />
        ))}
      </div>
      <ModalOverlay open={modals.levelUp} onClose={() => setLevelUpModal(false)} title="Level Up">
        <p>Congratulations! Your stats have improved and a new level has been reached.</p>
      </ModalOverlay>
    </div>
  );
}

export default App;
