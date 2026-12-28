import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import AppPortfolio from './AppPortfolio.jsx'
import FdePage from './portfolio/FdePage.jsx'
import CasesPage from './portfolio/CasesPage.jsx'
import TrainingPage from './portfolio/TrainingPage.jsx'
import './index.css'

const root = document.getElementById('root')
// 判断方式和 entry-server.jsx 一致
const path = window.location.pathname
// 二级页 /fde 放最后判断，它是两个三级页的前缀
const Page = path.startsWith('/fde/training') ? TrainingPage
  : path.startsWith('/fde/cases') ? CasesPage
  : path.startsWith('/fde') ? FdePage
  : AppPortfolio
const app = (
  <StrictMode>
    <Page />
  </StrictMode>
)

// 构建时已把页面预渲染进 HTML，这里接管已有内容；开发模式下没有预渲染，直接渲染
if (root.firstElementChild) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}

// 平滑滚动等页面加载完再开（index.css 里认 data-smooth）：带锚点跳进来（如 /#speaking）时，
// 加载期间的平滑滚动会被动效启动打断，停在半路。首屏字号接管后才换成手机尺寸，所以稍等再校正一次位置；
// 刷新和前进后退不校正，保留浏览器恢复的位置
window.addEventListener('load', () => setTimeout(() => {
  if (window.location.hash && performance.getEntriesByType('navigation')[0]?.type === 'navigate') {
    document.getElementById(window.location.hash.slice(1))?.scrollIntoView({ behavior: 'instant', block: 'start' })
  }
  document.documentElement.dataset.smooth = ''
}, 200))
