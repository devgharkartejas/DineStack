import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import HomePage from './components/HomePage';
import PricingPage from './components/PricingPage';
import LegalView from './components/LegalView';
import { useSpaPath } from './utils/router';

function App() {
  const path = useSpaPath();
  if (path === '/pricing') return <PricingPage />;
  if (path === '/terms' || path === '/privacy') return <LegalView type={path.slice(1)} />;
  if (path === '/') return <HomePage />;
  return <main className="max-w-xl mx-auto p-10"><h1 className="text-2xl font-bold">Page unavailable</h1><a className="underline" href="/#contact">Request a private demo</a></main>;
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>
);
