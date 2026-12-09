import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router/dom'
import router from './router.jsx'
import './index.css'
import FavoriteProvider from './context/FavoriteProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <FavoriteProvider>
      <RouterProvider router={router} />
    </FavoriteProvider>
  </StrictMode>,
)
