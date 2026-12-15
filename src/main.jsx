import { StrictMode } from 'react'
import { hydrateRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { AppRoutes } from './routes.jsx'
import ErrorBoundary from './components/ErrorBoundary'
import './index.css'

/* `hydrateRoot` since 2026-12-15 (was `createRoot` on purpose, Máté changed
   it). createRoot threw the prerendered markup away and rebuilt the page, so
   the hero text painted twice and mobile LCP was the second paint: ~3.0 s
   against ~2.4 s first paint in a devtools-throttled Lighthouse run. The
   first client render must now match the prerender, which is why useInView
   and useReducedMotion start from the server's values and correct
   themselves in an effect. */
/* The boundary is here and not in routes.jsx on purpose: routes.jsx is shared
   with entry-server.jsx, and a boundary in the prerender path would convert a
   build-time crash into a shipped fallback page. Build failures should stay
   loud; only the browser gets the net. */
hydrateRoot(
  document.getElementById('root'),
  <StrictMode>
    <ErrorBoundary>
      <BrowserRouter>
        <AppRoutes />
      </BrowserRouter>
    </ErrorBoundary>
  </StrictMode>
)
