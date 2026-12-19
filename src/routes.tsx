import { createBrowserRouter } from 'react-router-dom'

import RootLayout from '@/layouts/RootLayout'
import Contact from '@/pages/Contact'
import Home from '@/pages/Home'
import Services from '@/pages/Services'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      { index: true, Component: Home },
      { path: 'services', Component: Services },
      { path: 'contact', Component: Contact },
    ],
  },
])

export default router
