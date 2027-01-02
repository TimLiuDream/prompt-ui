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


const LIBRARIES = [
  { group: '交互类', name: 'sonner', use: '消息弹窗 Toast', repo: 'https://github.com/emilkowalski/sonner', ours: 'toast 滑入 / 可撤销提示条' },
  { group: '交互类', name: 'cmdk', use: '搜索命令面板', repo: 'https://github.com/pacocoursey/cmdk', ours: '命令搜索面板' },
  { group: '交互类', name: 'input-otp', use: '验证码输入', repo: 'https://github.com/guilhermerodz/input-otp', ours: '验证码输入' },
  { group: '交互类', name: 'dnd-kit', use: '拖拽排序', repo: 'https://github.com/clauderic/dnd-kit', ours: '项目看板拖拽 / 布局平滑换位' },
  { group: '交互类', name: 'floating-ui', use: '气泡提示定位', repo: 'https://github.com/floating-ui/floating-ui', ours: '工具提示 / 悬停预览卡' },
  { group: '数据类', name: 'TanStack Table', use: '数据表格', repo: 'https://github.com/TanStack/table', ours: '数据表格' },
  { group: '数据类', name: 'react-day-picker', use: '日历日期选择', repo: 'https://github.com/gpbl/react-day-picker', ours: '日期选择器' },
  { group: '数据类', name: 'react-dropzone', use: '文件拖放上传', repo: 'https://github.com/react-dropzone/react-dropzone', ours: '拖拽上传区 / 上传队列' },
  { group: '数据类', name: 'recharts', use: '图表', repo: 'https://github.com/recharts/recharts', ours: '图表描线 / 环形占比图' },
  { group: '数据类', name: 'TanStack Virtual', use: '虚拟列表', repo: 'https://github.com/TanStack/virtual', ours: '虚拟列表' },
  { group: '动效类', name: 'number-flow', use: '数字滚动', repo: 'https://github.com/barvian/number-flow', ours: '数字滚动 / 数字里程表' },
  { group: '动效类', name: 'embla-carousel', use: '轮播图', repo: 'https://github.com/davidjerleke/embla-carousel', ours: '轮播图 / 图片查看器' },
  { group: '动效类', name: 'motion', use: '动画引擎', repo: 'https://github.com/motiondivision/motion', ours: '动效分类全套参数' },
  { group: '动效类', name: 'react-loading-skeleton', use: '骨架屏', repo: 'https://github.com/dvtng/react-loading-skeleton', ours: '骨架屏' },
  { group: '基础类', name: 'radix-ui', use: '无障碍原语', repo: 'https://github.com/radix-ui/primitives', ours: '弹窗 / 下拉 / 标签页的参数标准' },
  { group: '基础类', name: 'lucide', use: '图标', repo: 'https://github.com/lucide-icons/lucide', ours: '—' },
]

const manifest = {
  name: 'Prompt UI',
  description: '好看的 UI 组件库：每个组件带实测参数与一键复制 Prompt，给 AI 编程工具执行。',
  site: 'https://prompt-ui-phi.vercel.app',
  repo: 'https://github.com/TimLiuDream/prompt-ui',
  usage: '按 scene/tags 匹配需求，取对应条目的 prompt 字段，把 {{占位符}} 换成实际文案/颜色后执行；params 是手感标准，不要自行改动。',
  total: items.length,
  categories: cats.map((c) => ({ ...c, count: items.filter((i) => i.category === c.id).length })),
  libraries: LIBRARIES,
  assets: '/assets.json',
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
  '## 现成库选型（别手搓）',
  '',
  '复杂交互优先用成熟开源库，本站 Prompt 负责参数与质感标准：',
  '',
  ...LIBRARIES.map((l) => `- [${l.group}] ${l.use}：${l.name} ${l.repo}（本站对应：${l.ours}）`),
  '',
  '## 游戏素材区（与组件分开）',
  '',
  '素材预览与清单见 /assets.json（画风：扁平 Q 版萌系）；全量原图在游戏仓 godot/assets/。游戏 UI 组件在「游戏」分类。',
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
