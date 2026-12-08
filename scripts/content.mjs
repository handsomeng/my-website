// 读 content/thoughts/*.md，解析开头的 front matter，供首页列表和文章页共用
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
export const THOUGHTS_DIR = path.join(ROOT, 'content/thoughts')

export function loadThoughts() {
  return fs
    .readdirSync(THOUGHTS_DIR)
    .filter((f) => f.endsWith('.md'))
    .map((f) => {
      const raw = fs.readFileSync(path.join(THOUGHTS_DIR, f), 'utf8')
      const m = raw.match(/^---\n([\s\S]*?)\n---\n?/)
      if (!m) throw new Error(`缺少 front matter：${f}`)
      const meta = {}
      for (const line of m[1].split('\n')) {
        const i = line.indexOf(':')
        if (i > 0) meta[line.slice(0, i).trim()] = line.slice(i + 1).trim()
      }
      for (const k of ['title', 'slug', 'date', 'tag', 'summary']) {
        if (!meta[k]) throw new Error(`${f} 缺少 ${k}`)
      }
      return { ...meta, body: raw.slice(m[0].length) }
    })
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : a.slug.localeCompare(b.slug)))
}

// 直接运行时：生成首页要用的列表（不带正文，避免把文章塞进首页 JS）
if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const list = loadThoughts().map(({ body, ...meta }) => meta)
  fs.mkdirSync(path.join(ROOT, 'src/generated'), { recursive: true })
  fs.writeFileSync(path.join(ROOT, 'src/generated/thoughts.json'), JSON.stringify(list, null, 2) + '\n')
  console.log(`thoughts.json：${list.length} 篇`)
}
