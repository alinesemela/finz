import { createBrowserRouter, Navigate } from 'react-router-dom'

import { RootLayout } from './components/layout/RootLayout'
import { SimulationChatPage } from './pages/SimulationChatPage'
import { SimulationFormPage } from './pages/SimulationFormPage'
import { SimulationHistoryPage } from './pages/SimulationHistoryPage'
import { SimulationResultsPage } from './pages/SimulationResultsPage'

export const router = createBrowserRouter([
  {
    element: <RootLayout />,
    children: [
      {
        path: '/',
        element: <SimulationFormPage />,
      },
      {
        path: '/resultado/:id',
        element: <SimulationResultsPage />,
      },
      {
        path: '/resultado',
        element: <Navigate to="/" replace />,
      },
      {
        path: '/historico',
        element: <SimulationHistoryPage />,
      },
      {
        path: '/chat/:id',
        element: <SimulationChatPage />,
      },
    ],
  },
])
