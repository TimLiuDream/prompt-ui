import { useEffect, useMemo, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { CATEGORIES, ITEMS } from './data/components'
import type { ComponentItem } from './data/components'
import { Demo } from './components/Demos'

const GITHUB = 'https://github.com/TimLiuDream/prompt-ui'

/* 跑马灯精选：只放视觉最出效果的 24 个，不随组件总数膨胀 */
const MARQUEE_IDS = [
  'magnetic', 'switch', 'like', 'liquid', 'payment', 'chart',
  'achievement', 'weather', 'eyecare', 'lightbox', 'stream', 'donut',
  'certificate', 'moodcal', 'streak', 'character', 'bubble', 'gallery',
  'platform', 'templatepick', 'titlecards', 'ring', 'counter', 'tabs',
]
const MARQUEE = MARQUEE_IDS.map((id) => ITEMS.find((it) => it.id === id)!).filter(Boolean)
const MARQUEE_A = MARQUEE.filter((_, i) => i % 2 === 0)
const MARQUEE_B = MARQUEE.filter((_, i) => i % 2 === 1)


function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setShown(true)),
      { threshold: 0, rootMargin: '0px 0px -60px 0px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return (
    <div ref={ref} className={`reveal${shown ? ' shown' : ''} ${className}`} style={{ transitionDelay: `${delay}ms` }}>
      {children}
    </div>
  )
}

function Params({ text }: { text: string }) {
  const parts = text.split(/\*\*(.+?)\*\*/g)
  return (
    <p className="params">
      {parts.map((p, i) => (i % 2 === 1 ? <b key={i}>{p}</b> : <span key={i}>{p}</span>))}
    </p>
  )
}

function CompCard({ item }: { item: ComponentItem }) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(item.prompt)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = item.prompt
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      ta.remove()
    }
    setCopied(true)
    timer.current = window.setTimeout(() => setCopied(false), 1600)
  }

  return (
    <article
      className="comp-card"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        e.currentTarget.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 7}deg`)
        e.currentTarget.style.setProperty('--rx', `${((e.clientY - r.top) / r.height - 0.5) * -7}deg`)
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.setProperty('--ry', '0deg')
        e.currentTarget.style.setProperty('--rx', '0deg')
      }}
    >
      <div className="comp-stage">
        <Demo id={item.id} />
      </div>
      <div className="comp-body">
        <div className="comp-title">
          <h3>{item.name}</h3>
          <span>{item.en}</span>
        </div>
        <p className="scene">{item.scene}</p>
        <Params text={item.params} />
        <div className="prompt-box">
          <span className="prompt-label">Prompt</span>
          <p>{item.prompt}</p>
        </div>
        <button className={`copy-btn${copied ? ' done' : ''}`} onClick={copy}>
          {copied ? '✓ 已复制' : '复制 Prompt'}
        </button>
      </div>
    </article>
  )
}

function Nav({ page }: { page: 'home' | 'library' }) {
  return (
    <header className="nav">
      <a className="logo" href="#top">
        <span className="logo-mark" />
        Prompt UI
      </a>
      <nav className="nav-links">
        <a href="#top" className={page === 'home' ? 'active' : ''}>首页</a>
        <a href="#why">为什么</a>
        <a href="#/components" className={page === 'library' ? 'active' : ''}>组件库</a>
        <a href="#roadmap">下一批</a>
      </nav>
      <a className="nav-cta" href={GITHUB} target="_blank" rel="noreferrer">GitHub</a>
    </header>
  )
}

function HeroStats() {
  const stats = [
    { v: ITEMS.length, suffix: ' 个', label: '能直接点的组件' },
    { v: 11, suffix: ' 类', label: '组件分类' },
    { v: 100, suffix: '%', label: '带参数与护栏' },
  ]
  const [vals, setVals] = useState([0, 0, 0])
  useEffect(() => {
    let raf = 0
    const t0 = performance.now()
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 1400)
      const e = 1 - Math.pow(1 - k, 4)
      setVals(stats.map((x) => Math.round(x.v * e)))
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])
  return (
    <div className="hero-stats hero-anim" style={{ animationDelay: '420ms' }}>
      {stats.map((x, i) => (
        <div key={x.label}>
          <strong>
            {vals[i]}
            <em>{x.suffix}</em>
          </strong>
          <span>{x.label}</span>
        </div>
      ))}
    </div>
  )
}

function SiteFooter() {
  const word = 'PROMPT UI'
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-top">
          <div>
            <h2>
              参数是起点，手感要自己调<span className="accent-dot">.</span>
            </h2>
            <p>
              按钮尺寸、产品气质、平台规范不同，都值得再微调一轮。
              动效的原则就一条：反馈要快、要克制，别让用户等动画演完。
            </p>
          </div>
          <div className="site-footer-links">
            <a href="#why">为什么</a>
            <a href="#/components">组件库</a>
            <a href="#roadmap">下一批</a>
            <a href={GITHUB} target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
        </div>
        <h3 className="site-wordmark" aria-label={word}>
          {word.split('').map((ch, i) => (
            <span key={i} style={{ transitionDelay: `${i * 30}ms` }}>
              {ch === ' ' ? '\u00A0' : ch}
            </span>
          ))}
        </h3>
        <div className="site-footer-meta">
          <span>© 2026 Prompt UI</span>
          <span>参数决定手感，护栏决定它会不会翻车。</span>
          <a href="#top">回顶部 ↑</a>
        </div>
      </div>
    </footer>
  )
}

function HowItWorks() {
  const steps = [
    {
      no: '01',
      title: '挑一个组件',
      body: '在组件库里直接点，开关弹不弹、按钮跟不跟手，手感对了再带走。',
      visual: 'pick',
    },
    {
      no: '02',
      title: '复制 Prompt',
      body: '参数和护栏都写在里面，双花括号是占位符，换成你的文案和主题色。',
      visual: 'copy',
    },
    {
      no: '03',
      title: '粘给你的 AI',
      body: '丢给 Claude Code、Codex 或任何编码工具，它照着参数做，不靠猜。',
      visual: 'paste',
    },
    {
      no: '04',
      title: '再微调一轮',
      body: '尺寸、气质、平台规范不同，参数是起点。反馈要快、要克制。',
      visual: 'tune',
    },
  ]
  const [progress, setProgress] = useState(0)
  const refs = useRef<(HTMLDivElement | null)[]>([])
  useEffect(() => {
    let raf = 0
    const onScroll = () => {
      cancelAnimationFrame(raf)
      raf = requestAnimationFrame(() => {
        const els = refs.current.filter(Boolean) as HTMLDivElement[]
        if (els.length < 2) return
        const mid = window.innerHeight * 0.52
        const tops = els.map((el) => el.getBoundingClientRect().top + el.offsetHeight / 2)
        let p = 0
        for (let i = 0; i < tops.length - 1; i++) {
          if (mid >= tops[i + 1]) p = i + 1
          else if (mid > tops[i]) p = i + (mid - tops[i]) / (tops[i + 1] - tops[i])
        }
        setProgress(Math.min(steps.length - 1, Math.max(0, p)))
      })
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])
  const active = Math.round(progress)
  return (
    <section id="how" className="section wide how">
      <Reveal>
        <h2 className="section-title center">怎么用</h2>
        <p className="section-sub center">四步，从挑中到上线。</p>
      </Reveal>
      <div className="how-grid">
        <div className="how-steps">
          {steps.map((st, i) => (
            <div
              key={st.no}
              ref={(el) => { refs.current[i] = el }}
              className={`how-step${i === active ? ' active' : ''}`}
              onClick={() => refs.current[i]?.scrollIntoView({ behavior: 'smooth', block: 'center' })}
            >
              <span className="how-no">{st.no}</span>
              <div>
                <h3>{st.title}</h3>
                <p>{st.body}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="how-panel-wrap">
          <div className="how-panel">
            <div className="how-panel-bar">
              <i className="r" /><i className="y" /><i className="g" />
              <span>prompt-ui</span>
            </div>
            <div className="how-panel-body">
              {steps.map((st, i) => {
                const cover = Math.min(1, Math.max(0, (i - progress) / 0.55))
                return (
                  <div
                    key={st.no}
                    className="how-layer"
                    style={{
                      transform: `translateY(${cover * 100}%)`,
                      zIndex: i,
                      visibility: cover >= 1 ? 'hidden' : 'visible',
                    }}
                  >
                    {st.visual === 'pick' && (
                      <div className="how-visual">
                        <Demo id="switch" />
                        <Demo id="like" />
                        <Demo id="liquid" />
                      </div>
                    )}
                    {st.visual === 'copy' && (
                      <div className="how-code">
                        <p><em>做一个弹性开关：</em>点击时滑块滑向另一侧，</p>
                        <p>按住期间横向拉长到约 <b>1.3 倍</b>，松手弹回圆形</p>
                        <p>并带弹簧感；轨道颜色 <b>280ms</b> 渐变到</p>
                        <p><span>{'{{主题色}}'}</span>。把关到开的完整过程展示出来。</p>
                        <strong>✓ 已复制到剪贴板</strong>
                      </div>
                    )}
                    {st.visual === 'paste' && (
                      <div className="how-chat">
                        <div className="how-chat-user">按这个 Prompt 做一个弹性开关</div>
                        <div className="how-chat-ai">
                          <span className="how-typing"><i /><i /><i /></span>
                          正在按参数生成：拉长 1.3 倍 · 280ms 渐变…
                        </div>
                        <Demo id="switch" />
                      </div>
                    )}
                    {st.visual === 'tune' && (
                      <div className="how-tune">
                        {[
                          { k: '拉长倍数', v: '1.3×', w: '62%' },
                          { k: '渐变时长', v: '280ms', w: '45%' },
                          { k: '回弹过冲', v: '1.03×', w: '30%' },
                        ].map((r) => (
                          <div key={r.k} className="how-tune-row">
                            <span>{r.k}</span>
                            <i><b style={{ width: r.w }} /></i>
                            <em>{r.v}</em>
                          </div>
                        ))}
                        <p>参数是起点，手感要自己调。</p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
            <div className="how-panel-foot">
              {steps.map((st, i) => (
                <i key={st.no} className={i === active ? 'active' : ''} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

function LibraryPanel({ full = false }: { full?: boolean }) {
  const [cat, setCat] = useState<'all' | string>('all')
  const [keyword, setKeyword] = useState('')

  const list = useMemo(
    () =>
      ITEMS.filter(
        (it) =>
          (cat === 'all' || it.cat === cat) &&
          (!keyword || `${it.name}${it.en}${it.scene}${it.tags.join('')}`.toLowerCase().includes(keyword.toLowerCase())),
      ),
    [cat, keyword],
  )
  const shown = full ? list : list.slice(0, 10)

  return (
    <div className="library">
      <aside className="library-side">
        <p className="side-label">分类</p>
        <button className={`side-item${cat === 'all' ? ' active' : ''}`} onClick={() => setCat('all')}>
          全部组件 <span>{ITEMS.length}</span>
        </button>
        {CATEGORIES.map((c) =>
          c.soon ? (
            <button key={c.id} className="side-item soon" disabled>
              {c.name} <span>敬请期待</span>
            </button>
          ) : (
            <button key={c.id} className={`side-item${cat === c.id ? ' active' : ''}`} onClick={() => setCat(c.id)}>
              {c.name} <span>{ITEMS.filter((i) => i.cat === c.id).length}</span>
            </button>
          ),
        )}
        <p className="side-foot">
          每加一批组件，
          <br />
          这里就多一排能点的东西。
        </p>
      </aside>

      <div className="library-main">
        <div className="library-bar">
          <div className="library-tabs">
            <button className={`pill${cat === 'all' ? ' active' : ''}`} onClick={() => setCat('all')}>全部</button>
            {CATEGORIES.filter((c) => !c.soon).map((c) => (
              <button key={c.id} className={`pill${cat === c.id ? ' active' : ''}`} onClick={() => setCat(c.id)}>
                {c.name}
              </button>
            ))}
          </div>
          <label className="search">
            <span aria-hidden="true">⌕</span>
            <input value={keyword} onChange={(e) => setKeyword(e.target.value)} placeholder="搜组件…" />
          </label>
        </div>
        {list.length ? (
          <>
            <div className="comp-grid">
              {shown.map((it) => (
                <CompCard key={it.id} item={it} />
              ))}
            </div>
            {!full && list.length > 10 && (
              <div className="load-more">
                <a className="load-more-btn" href="#/components">
                  查看全部 {list.length} 个组件 →
                </a>
                <span>首页只放前 10 个，完整组件库在单独页面</span>
              </div>
            )}
          </>
        ) : (
          <p className="empty">没找到这个组件，换个关键词试试。</p>
        )}
      </div>
    </div>
  )
}

export default function App() {
  const [route, setRoute] = useState(() => window.location.hash)
  useEffect(() => {
    const onHash = () => {
      const h = window.location.hash
      setRoute(h)
      if (h.startsWith('#/') || h === '#top' || h === '') {
        window.scrollTo({ top: 0 })
      } else {
        window.setTimeout(() => document.querySelector(h)?.scrollIntoView({ behavior: 'smooth' }), 60)
      }
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])
  const isLibraryPage = route.startsWith('#/components')

  if (isLibraryPage) {
    return (
      <div className="page">
        <Nav page="library" />
        <main>
          <section className="section wide lib-page">
            <a className="back-link" href="#top">← 回首页</a>
            <h1 className="section-title lib-page-title">组件库</h1>
            <p className="section-sub">
              全部 {ITEMS.length} 个组件都在这里。能直接点，点完觉得手感对，复制 Prompt 带走。
            </p>
            <div className="lib-page-panel">
              <LibraryPanel full />
            </div>
          </section>
        </main>
        <footer className="footer">
          <p className="footer-big">参数决定手感，护栏决定它会不会翻车。</p>
          <div className="footer-meta">
            <span>Prompt UI · {ITEMS.length} 个组件</span>
            <a href="https://github.com/TimLiuDream/prompt-ui" target="_blank" rel="noreferrer">GitHub 仓库 ↗</a>
            <a href="#top">回首页 ↑</a>
          </div>
        </footer>
      </div>
    )
  }

  return (
    <div className="page">
      <Nav page="home" />

      <main id="top">
        {/* ---------- Hero ---------- */}
        <section
          className="hero"
          onMouseMove={(e) => {
            const r = e.currentTarget.getBoundingClientRect()
            e.currentTarget.style.setProperty('--px', ((e.clientX - r.left) / r.width - 0.5).toFixed(3))
            e.currentTarget.style.setProperty('--py', ((e.clientY - r.top) / r.height - 0.5).toFixed(3))
          }}
        >
          <div className="floaters" aria-hidden="true">
            <div className="floater fl-1"><Demo id="switch" /></div>
            <div className="floater fl-2"><Demo id="like" /></div>
            <div className="floater fl-3"><Demo id="checkbox" /></div>
            <div className="floater fl-4"><Demo id="glass" /></div>
            <div className="floater fl-5"><span className="floater-code">scale(0.94) · 450ms</span></div>
            <div className="floater fl-6"><Demo id="arrow" /></div>
            <div className="floater fl-7"><Demo id="payment" /></div>
            <div className="floater fl-8"><Demo id="ring" /></div>
            <div className="floater fl-9"><Demo id="chart" /></div>
            <div className="floater fl-10"><Demo id="liquid" /></div>
          </div>
          <div className="hero-inner">
            <p className="hero-eyebrow hero-anim">
              <i />
              按钮 / 卡片 / AI / 落地页 / 数据 / 表单
            </p>
            <h1 className="hero-title">
              <span className="hero-mask">
                <span style={{ animationDelay: '80ms' }}>好看的组件，</span>
              </span>
              <span className="hero-mask">
                <span style={{ animationDelay: '190ms' }}>
                  复制 Prompt 就能用<span className="accent-dot">.</span>
                </span>
              </span>
            </h1>
            <p className="hero-sub hero-anim" style={{ animationDelay: '320ms' }}>
              每个组件都能在线点，参数都调好了，Prompt 一键复制。
              <br />
              别让 AI 猜手感，把标准写死给它执行。
            </p>
            <div className="hero-actions hero-anim" style={{ animationDelay: '420ms' }}>
              <a href="#/components" className="btn btn-fill">
                <span>开始挑组件 →</span>
              </a>
              <a href={GITHUB} target="_blank" rel="noreferrer" className="btn btn-white">看 GitHub 仓库</a>
            </div>
            <HeroStats />
          </div>
        </section>

        {/* ---------- 组件跑马灯 ---------- */}
        <h2 className="marquee-title">挑一个组件，点一点试试 <span>→</span></h2>
        <section className="marquee" aria-label="组件一览">
          <div className="marquee-track">
            {[0, 1].map((n) => (
              <div key={n} className="marquee-chunk" aria-hidden={n === 1}>
                {MARQUEE_A.map((it) => (
                  <figure key={it.id} className="tile">
                    <div className="tile-stage">
                      <Demo id={it.id} />
                    </div>
                    <figcaption>
                      <strong>{it.name}</strong>
                      <span>{it.en}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            ))}
          </div>
          <div className="marquee-track reverse" aria-hidden="true">
            {[0, 1].map((n) => (
              <div key={n} className="marquee-chunk">
                {MARQUEE_B.map((it) => (
                  <figure key={it.id} className="tile">
                    <div className="tile-stage">
                      <Demo id={it.id} />
                    </div>
                    <figcaption>
                      <strong>{it.name}</strong>
                      <span>{it.en}</span>
                    </figcaption>
                  </figure>
                ))}
              </div>
            ))}
          </div>
        </section>

        {/* ---------- 为什么 ---------- */}
        <section id="why" className="section narrow">
          <Reveal>
            <h2 className="section-title">AI 不缺代码，缺的是手感</h2>
            <p className="section-sub">
              动效跑多快、按下缩多少、回弹过冲多少，它全靠猜，猜出来就是廉价感。
            </p>
          </Reveal>
          <div className="why-list">
            {[
              {
                no: '01',
                title: '参数不靠猜',
                body: '响应半径 110px、缩放 0.94、回弹 500ms——每个数字都是实际调过、能在线点着验证的。AI 拿到的是结论，不是让它再猜一遍。',
              },
              {
                no: '02',
                title: 'Prompt 带护栏',
                body: '布局别动、文字别被盖住、失败别假装成功——约束写进 Prompt，生成出来的效果才稳。好看是手感，稳是规矩，两个都要。',
              },
              {
                no: '03',
                title: '先点，再复制',
                body: '每个组件都是活的。手感对了再复制，不对就换下一个，不用对着截图脑补效果。换掉占位符，丢给 Claude Code / Cursor / v0 就行。',
              },
            ].map((w, i) => (
              <Reveal key={w.no} delay={i * 80}>
                <div className="why-row">
                  <span className="why-no">{w.no}</span>
                  <div>
                    <h3>{w.title}</h3>
                    <p>{w.body}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <HowItWorks />

        {/* ---------- 组件库面板 ---------- */}
        <section id="components" className="section wide">
          <Reveal>
            <h2 className="section-title center">组件库</h2>
            <p className="section-sub center">全部能直接点。点完觉得手感对，复制 Prompt 带走。</p>
          </Reveal>

          <Reveal>
            <LibraryPanel />
          </Reveal>
        </section>

        {/* ---------- 下一批 ---------- */}
        <section id="roadmap" className="section narrow">
          <Reveal>
            <h2 className="section-title">下一批</h2>
            <p className="section-sub">十一个分类，下一批从这些候选里挑。</p>
          </Reveal>
          <div className="road-list">
            {[
              { id: 'starfield', name: '星空背景', blurb: '闪烁星点 + 缓慢漂移的氛围层' },
              { id: 'graph', name: '关系图谱', blurb: '节点连线、拖拽缩放的社交图' },
              { id: 'gift', name: '礼物选择', blurb: '礼物格子选中弹跳 + 数量步进' },
              { id: 'transition', name: '页面转场', blurb: '前进后退方向感知的滑入滑出' },
            ].map((c, i) => (
              <Reveal key={c.id} delay={i * 50}>
                <div className="road-row">
                  <span className="road-no">{String(i + 1).padStart(2, '0')}</span>
                  <h3>{c.name}</h3>
                  <p>{c.blurb}</p>
                  <span className="road-soon">候选中</span>
                </div>
              </Reveal>
            ))}
          </div>
        </section>

        <SiteFooter />
      </main>
    </div>
  )
}
