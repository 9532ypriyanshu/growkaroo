import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

// A checkout missing binary assets can still use the exact same fonts.
document.fonts?.addEventListener('loadingerror', () => {
  void import('./assets/fonts/critical.css')
  void import('./assets/fonts/supplemental.css')
}, { once: true })

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
