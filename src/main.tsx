import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'

import { initTelegramMiniApp } from '@/lib/telegram'
import { router } from '@/routes'
import './index.css'

initTelegramMiniApp()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
)
