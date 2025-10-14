import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/globals.css';
import './styles/components.css';
import './styles/animations.css';
import { HunterProvider } from './contexts/HunterContext';
import { QuestProvider } from './contexts/QuestContext';
import { AIProvider } from './contexts/AIContext';
import { UIProvider } from './contexts/UIContext';
import { registerServiceWorker } from './serviceWorker';

const rootElement = document.getElementById('root');

if (!rootElement) {
  throw new Error('Root element not found');
}

const root = createRoot(rootElement);

root.render(
  <UIProvider>
    <HunterProvider>
      <QuestProvider>
        <AIProvider>
          <App />
        </AIProvider>
      </QuestProvider>
    </HunterProvider>
  </UIProvider>
);

registerServiceWorker();
