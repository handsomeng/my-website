import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import AppPortfolio from './AppPortfolio.jsx'
import './index.css'

const root = document.getElementById('root')
const app = (
  <StrictMode>
    <AppPortfolio />
  </StrictMode>
)

// 构建时已把首页预渲染进 HTML，这里接管已有内容；开发模式下没有预渲染，直接渲染
if (root.firstElementChild) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
