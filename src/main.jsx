import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import AppPortfolio from './AppPortfolio.jsx'
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <AppPortfolio />
  </StrictMode>,
)
