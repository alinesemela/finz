import './index.css'

import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'

import { ThemeProvider } from './components/context/theme/ThemeProvider.tsx'
import { router } from './router.tsx'

// Ponto de entrada: disponibiliza tema e rotas para toda a árvore React.
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <RouterProvider router={router} />
    </ThemeProvider>
  </StrictMode>,
)
