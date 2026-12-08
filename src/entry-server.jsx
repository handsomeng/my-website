import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import AppPortfolio from './AppPortfolio.jsx'

// 构建时用：把首页渲染成 HTML 字符串，写进 dist/index.html
export function render() {
  return renderToString(
    <StrictMode>
      <AppPortfolio />
    </StrictMode>
  )
}
