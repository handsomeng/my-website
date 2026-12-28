import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import AppPortfolio from './AppPortfolio.jsx'
import FdePage from './portfolio/FdePage.jsx'
import CasesPage from './portfolio/CasesPage.jsx'

// 构建时用：按路径把页面渲染成 HTML 字符串，写进 dist 里对应的 index.html
export function render(path = '/') {
  const Page = path.startsWith('/fde/cases') ? CasesPage : path.startsWith('/fde') ? FdePage : AppPortfolio
  return renderToString(
    <StrictMode>
      <Page />
    </StrictMode>
  )
}
