import { ViteReactSSG } from 'vite-react-ssg';
import { routes } from './App.tsx';
import './index.css';

// Apex-to-www canonicalisation is handled by the server-side host redirect
// in vercel.json. A client-side redirect here forced a second full page load
// (duplicate JS, fonts and third-party scripts) and destroyed mobile LCP.

export const createRoot = ViteReactSSG({
  routes,
});
