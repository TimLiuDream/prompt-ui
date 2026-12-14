import { useEffect, useRef, useState } from 'react'
import type { MouseEvent, PointerEvent, ReactNode } from 'react'

/* ---------- 磁吸 ---------- */
function Magnetic() {
  const ref = useRef<HTMLButtonElement>(null)
  const [style, setStyle] = useState<React.CSSProperties>({})
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const dx = e.clientX - (r.left + r.width / 2)
    const dy = e.clientY - (r.top + r.height / 2)
    if (Math.hypot(dx, dy) < 170) {
      setStyle({
        transform: `translate(${dx * 0.32}px, ${dy * 0.32}px)`,
        transition: 'transform .15s ease-out',
      })
    }
  }
  return (
    <div className="demo-pad" onPointerMove={move} onPointerLeave={() => setStyle({})}>
      <button ref={ref} className="btn btn-primary magnetic" style={style}>
        开始体验
      </button>
    </div>
  )
}

/* ---------- 弹性开关 ---------- */
function ElasticSwitch() {
  const [on, setOn] = useState(true)
  return (
    <button
      className={`switch${on ? ' on' : ''}`}
      aria-label="弹性开关"
      aria-pressed={on}
      onClick={() => setOn((v) => !v)}
    >
      <span className="switch-thumb" />
    </button>
  )
}

/* ---------- 跟手波纹 ---------- */
function Ripple() {
  const ref = useRef<HTMLButtonElement>(null)
  const down = (e: PointerEvent<HTMLButtonElement>) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const size = Math.max(r.width, r.height) * 2.2
    const wave = document.createElement('span')
    wave.className = 'ripple-wave'
    wave.style.cssText = `left:${e.clientX - r.left}px;top:${e.clientY - r.top}px;width:${size}px;height:${size}px`
    el.appendChild(wave)
    window.setTimeout(() => wave.remove(), 500)
  }
  return (
    <button ref={ref} className="btn btn-primary ripple-btn" onPointerDown={down}>
      查看邀请
    </button>
  )
}

/* ---------- 复选框 ---------- */
function Checkbox() {
  const [done, setDone] = useState(false)
  return (
    <button className={`check-wrap${done ? ' done' : ''}`} onClick={() => setDone((v) => !v)}>
      <span className="check-box">
        <svg viewBox="0 0 24 24">
          <path d="M4 12.5 L9.5 18 L20 6" />
        </svg>
      </span>
      <span className="check-label">写完这篇稿子</span>
    </button>
  )
}

/* ---------- 点赞 ---------- */
const DOT_COLORS = ['#f43f5e', '#f59e0b', '#60a5fa', '#34d399']
function Like() {
  const [liked, setLiked] = useState(false)
  const [count, setCount] = useState(128)
  const ref = useRef<HTMLButtonElement>(null)
  const toggle = () => {
    const next = !liked
    setLiked(next)
    setCount((n) => n + (next ? 1 : -1))
    if (next && ref.current) {
      for (let i = 0; i < 8; i++) {
        const d = document.createElement('span')
        d.className = 'like-dot'
        d.style.background = DOT_COLORS[i % 4]
        ref.current.appendChild(d)
        const a = (i / 8) * Math.PI * 2
        d.animate(
          [
            { transform: 'translate(-50%,-50%) scale(1)', opacity: 1 },
            {
              transform: `translate(${Math.cos(a) * 36 - 3}px, ${Math.sin(a) * 36 - 3}px) scale(.3)`,
              opacity: 0,
            },
          ],
          { duration: 540, easing: 'cubic-bezier(.2,.8,.4,1)' },
        ).onfinish = () => d.remove()
      }
    }
  }
  return (
    <div className="like-wrap">
      <button ref={ref} className={`like-btn${liked ? ' liked' : ''}`} aria-label="点赞" onClick={toggle}>
        <svg viewBox="0 0 24 24">
          <path d="M12 20.7C6.4 16.9 3 13.6 3 9.9 3 7.2 5 5 7.6 5c1.7 0 3.3.9 4.4 2.4C13.1 5.9 14.7 5 16.4 5 19 5 21 7.2 21 9.9c0 3.7-3.4 7-9 10.8z" />
        </svg>
      </button>
      <span className="like-count">{count}</span>
    </div>
  )
}

/* ---------- 加载 ---------- */
function LoadingBtn() {
  const [state, setState] = useState<'idle' | 'busy' | 'ok'>('idle')
  const timers = useRef<number[]>([])
  useEffect(() => () => timers.current.forEach(clearTimeout), [])
  const click = () => {
    if (state === 'busy') return
    setState('busy')
    timers.current.push(
      window.setTimeout(() => {
        setState('ok')
        timers.current.push(window.setTimeout(() => setState('idle'), 2200))
      }, 1800),
    )
  }
  return (
    <button className={`btn btn-primary loading-btn ${state}`} onClick={click}>
      {state === 'busy' && <span className="spinner" />}
      {state === 'idle' ? '提交订单' : state === 'busy' ? '处理中…' : '✓ 已提交'}
    </button>
  )
}

/* ---------- 成功确认 ---------- */
function SuccessBtn() {
  const [ok, setOk] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])
  const click = () => {
    if (ok) return
    setOk(true)
    timer.current = window.setTimeout(() => setOk(false), 2400)
  }
  return (
    <button className={`btn btn-primary success-btn${ok ? ' ok' : ''}`} onClick={click}>
      {ok ? '✓ 已保存' : '保存更改'}
    </button>
  )
}

/* ---------- 注册表 ---------- */
const DEMOS: Record<string, () => ReactNode> = {
  magnetic: () => <Magnetic />,
  switch: () => <ElasticSwitch />,
  ripple: () => <Ripple />,
  checkbox: () => <Checkbox />,
  rebound: () => <button className="btn btn-primary rebound-btn">立即开始</button>,
  like: () => <Like />,
  arrow: () => (
    <button className="btn btn-ghost arrow-btn">
      了解更多 <span className="arrow">→</span>
    </button>
  ),
  'loading-btn': () => <LoadingBtn />,
  success: () => <SuccessBtn />,
  glass: () => <button className="btn glass-btn">生成图片</button>,
}

export function Demo({ id }: { id: string }) {
  const render = DEMOS[id]
  return <>{render ? render() : null}</>
}

/** Hero 里飘着的迷你演示（复用真实组件） */
export function HeroFloaters({ onMove }: { onMove?: (e: MouseEvent) => void }) {
  return (
    <div className="hero-floaters" onMouseMove={onMove} aria-hidden="true">
      <div className="floater f1">
        <ElasticSwitch />
      </div>
      <div className="floater f2">
        <button className="btn glass-btn" tabIndex={-1}>
          生成图片
        </button>
      </div>
      <div className="floater f3">
        <Like />
      </div>
      <div className="floater f4">
        <button className="btn btn-ghost arrow-btn" tabIndex={-1}>
          了解更多 <span className="arrow">→</span>
        </button>
      </div>
      <div className="floater f5">
        <Checkbox />
      </div>
      <div className="floater f6">
        <span className="floater-code">450ms · scale(0.94)</span>
      </div>
    </div>
  )
}
