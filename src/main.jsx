import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// El CSS de Bootstrap va antes que el nuestro para que el nuestro tenga prioridad
import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
