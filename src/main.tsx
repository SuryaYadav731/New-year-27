import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { Navigate, createBrowserRouter } from 'react-router'
import { RouterProvider } from 'react-router/dom'
import '@fontsource-variable/archivo/wdth.css'
import '@fontsource-variable/anek-devanagari/wdth.css'
import '@fontsource-variable/jetbrains-mono/index.css'
import './index.css'
import App from './App'
import { RouteError } from './components/RouteError'
import { HomePage } from './pages/HomePage'

/* Home ships in the first bundle. Every other page loads when it is first visited. */
const router = createBrowserRouter([
  {
    path: '/',
    element: <App />,
    errorElement: <RouteError />,
    hydrateFallbackElement: <div className="min-h-svh" />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'reality', lazy: () => import('./pages/RealityPage') },
      { path: 'professions', lazy: async () => ({ Component: (await import('./components/sections/Professions')).Professions }) },
      { path: 'technology', lazy: async () => ({ Component: (await import('./components/sections/Technology')).Technology }) },
      { path: 'hiring', lazy: async () => ({ Component: (await import('./components/sections/HumanStory')).HumanStory }) },
      { path: 'wishes', lazy: async () => ({ Component: (await import('./components/sections/WishGenerator')).WishGenerator }) },
      { path: 'command-center', lazy: async () => ({ Component: (await import('./components/sections/CommandCenter')).CommandCenter }) },
      { path: 'celebrate', lazy: () => import('./pages/CelebratePage') },
      // Unknown addresses open the homepage.
      { path: '*', element: <Navigate to="/" replace /> },
    ],
  },
])

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
