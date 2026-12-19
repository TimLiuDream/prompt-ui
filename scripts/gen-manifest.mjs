// 从 src/data/components.ts 生成给 AI 用的索引：public/components.json + public/llms.txt
import { readFileSync, writeFileSync } from 'node:fs'

const src = readFileSync('src/data/components.ts', 'utf8')
const cats = [...src.matchAll(/\{ id: '(\w+)', name: '([^']+)', en: '([^']+)', blurb: '([^']+)' \}/g)]
  .map((m) => ({ id: m[1], name: m[2], en: m[3], blurb: m[4] }))
const catName = Object.fromEntries(cats.map((c) => [c.id, c.name]))

// 按条目切分解析（兼容多行与紧凑两种格式）
const body = src.slice(src.indexOf('export const ITEMS'))
const chunks = body.split(/\n  \{\n|\n  \{ id: '/).slice(1)
const field = (chunk, key) => {
  const m = chunk.match(new RegExp(`${key}:\\s*'((?:[^'\\\\]|\\\\.)*)'`))
  return m ? m[1].replace(/\\'/g, "'") : ''
}
const items = chunks.map((chunk) => {
  const id = chunk.startsWith("'") ? '' : chunk.match(/^(\w+)'/)?.[1] || field(chunk, 'id')
  const tagsM = chunk.match(/tags: \[([^\]]*)\]/)
  return {
    id: id || field(chunk, 'id'),
    category: field(chunk, 'cat'),
    categoryName: catName[field(chunk, 'cat')] || '',
    name: field(chunk, 'name'),
    en: field(chunk, 'en'),
    scene: field(chunk, 'scene'),
    params: field(chunk, 'params').replace(/\*\*/g, ''),
    prompt: field(chunk, 'prompt'),
    tags: tagsM ? [...tagsM[1].matchAll(/'([^']+)'/g)].map((t) => t[1]) : [],
  }
}).filter((i) => i.id && i.name)

const manifest = {
  name: 'Prompt UI',
  description: '好看的 UI 组件库：每个组件带实测参数与一键复制 Prompt，给 AI 编程工具执行。',
  site: 'https://prompt-ui-phi.vercel.app',
  repo: 'https://github.com/TimLiuDream/prompt-ui',
  usage: '按 scene/tags 匹配需求，取对应条目的 prompt 字段，把 {{占位符}} 换成实际文案/颜色后执行；params 是手感标准，不要自行改动。',
  total: items.length,
  categories: cats.map((c) => ({ ...c, count: items.filter((i) => i.category === c.id).length })),
  components: items,
}
writeFileSync('public/components.json', JSON.stringify(manifest, null, 2))

const lines = [
  '# Prompt UI',
  '',
  `> ${manifest.description} 共 ${items.length} 个组件、${cats.length} 个分类。`,
  '',
  '## 给 AI 的用法',
  '',
  '1. 先读 https://prompt-ui-phi.vercel.app/components.json（全量清单，含每个组件的 scene 适用场景、params 手感参数、prompt 执行指令）。',
  '2. 按用户需求匹配 scene 与 tags，选 1 个最贴合的组件。',
  '3. 执行其 prompt，把 {{占位符}} 替换为实际文案与主题色；params 里的数值是调好的标准，不要改。',
  '4. 配色守本站色系：暖米白 #FAF9F6、白面板、墨字 #1A1815、单点缀烧橙 #E85D1F；禁止蓝紫渐变 AI 风。',
  '',
  '## 分类索引',
  '',
  ...cats.map((c) => `- ${c.name}（${c.en}，${items.filter((i) => i.category === c.id).length} 个）：${c.blurb}`),
  '',
  '## 组件清单（名称 · 场景）',
  '',
  ...items.map((i) => `- [${i.categoryName}] ${i.name}（${i.en}）：${i.scene}`),
  '',
]
writeFileSync('public/llms.txt', lines.join('\n'))
console.log(`manifest: ${items.length} components, ${cats.length} categories`)
