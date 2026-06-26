import { createRoot } from 'react-dom/client';
import './index.css';
import App from './App.tsx';
import SelectedTipProvider from './contexts/selectedTipContext.tsx';

createRoot(document.getElementById('root')!).render(
  <SelectedTipProvider>
    <App />
  </SelectedTipProvider>
);
