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

/* ---------- 支付成功 ---------- */
function Payment() {
  const [round, setRound] = useState(0)
  return (
    <button className="payment-card" onClick={() => setRound((r) => r + 1)} title="点一下重播">
      <span className="payment-badge" key={round}>
        <svg viewBox="0 0 52 52">
          <circle className="pay-circle" cx="26" cy="26" r="23" />
          <path className="pay-check" d="M15 27 L23 35 L38 18" />
        </svg>
        {Array.from({ length: 10 }).map((_, i) => (
          <i
            key={i}
            className="pay-dot"
            style={{ '--a': `${i * 36}deg` } as React.CSSProperties}
          />
        ))}
      </span>
      <strong>支付成功</strong>
      <span className="payment-amount">¥128.00</span>
    </button>
  )
}

/* ---------- 数字滚动 ---------- */
function Counter() {
  const [value, setValue] = useState(0)
  const raf = useRef<number | undefined>(undefined)
  const run = () => {
    cancelAnimationFrame(raf.current ?? 0)
    const target = 8420.5
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min((now - start) / 1400, 1)
      setValue(target * (1 - Math.pow(2, -10 * t)))
      if (t < 1) raf.current = requestAnimationFrame(tick)
      else setValue(target)
    }
    raf.current = requestAnimationFrame(tick)
  }
  useEffect(() => {
    run()
    return () => cancelAnimationFrame(raf.current ?? 0)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  return (
    <button className="counter-card" onClick={run} title="点一下重滚">
      <span className="counter-label">账户余额</span>
      <strong>
        ¥{value.toLocaleString('zh-CN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
      </strong>
      <span className="counter-delta">↑ 本月 +12.4%</span>
    </button>
  )
}

/* ---------- 光标聚光卡片 ---------- */
function Spotlight() {
  const ref = useRef<HTMLDivElement>(null)
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${e.clientX - r.left}px`)
    el.style.setProperty('--my', `${e.clientY - r.top}px`)
  }
  return (
    <div ref={ref} className="spotlight-card" onPointerMove={move}>
      <strong>把鼠标放上来</strong>
      <span>光会跟着你的光标走</span>
    </div>
  )
}

/* ---------- 图表描线 ---------- */
function Chart() {
  const [round, setRound] = useState(0)
  return (
    <button className="chart-card" onClick={() => setRound((r) => r + 1)} title="点一下重描">
      <span className="counter-label">近 7 天收入</span>
      <svg key={round} viewBox="0 0 220 84" className="chart-svg">
        <path className="chart-area" d="M6 66 L40 52 L74 58 L108 36 L142 42 L176 20 L214 12 L214 84 L6 84 Z" />
        <path className="chart-line" d="M6 66 L40 52 L74 58 L108 36 L142 42 L176 20 L214 12" />
        <circle className="chart-dot" cx="214" cy="12" r="4.5" />
      </svg>
    </button>
  )
}

/* ---------- 弹簧弹窗 ---------- */
function SpringModal() {
  const [open, setOpen] = useState(false)
  return (
    <div className="stage-fill">
      <button className="btn btn-primary" onClick={() => setOpen(true)}>
        打开弹窗
      </button>
      {open && (
        <div className="modal-backdrop" onClick={() => setOpen(false)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <strong>确定要删除吗？</strong>
            <span>删掉就找不回来了。</span>
            <div className="modal-actions">
              <button className="btn btn-ghost" onClick={() => setOpen(false)}>取消</button>
              <button className="btn btn-primary" onClick={() => setOpen(false)}>确定</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/* ---------- Toast ---------- */
function Toast() {
  const [show, setShow] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])
  const fire = () => {
    setShow(false)
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        setShow(true)
        clearTimeout(timer.current)
        timer.current = window.setTimeout(() => setShow(false), 2600)
      }),
    )
  }
  return (
    <div className="stage-fill">
      <button className="btn btn-primary" onClick={fire}>
        触发提示
      </button>
      {show && (
        <div className="toast">
          <span>✓ 已保存到草稿箱</span>
          <i className="toast-bar" />
        </div>
      )}
    </div>
  )
}

/* ---------- 骨架屏 ---------- */
function Skeleton() {
  const [loaded, setLoaded] = useState(false)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => clearTimeout(timer.current), [])
  const reload = () => {
    setLoaded(false)
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setLoaded(true), 1800)
  }
  useEffect(() => {
    timer.current = window.setTimeout(() => setLoaded(true), 1800)
  }, [])
  return (
    <button className="skeleton-card" onClick={reload} title="点一下重新加载">
      {loaded ? (
        <span className="skeleton-done">
          <span className="skeleton-avatar done" />
          <span className="skeleton-lines">
            <strong>内容加载好了</strong>
            <em>点一下再看一遍骨架屏</em>
          </span>
        </span>
      ) : (
        <span className="skeleton-wrap">
          <span className="skeleton-avatar shimmer" />
          <span className="skeleton-lines">
            <i className="shimmer" style={{ width: '72%' }} />
            <i className="shimmer" style={{ width: '48%' }} />
          </span>
        </span>
      )}
    </button>
  )
}

/* ---------- 进度环 ---------- */
function Ring() {
  const [pct, setPct] = useState(0)
  const raf = useRef<number | undefined>(undefined)
  const run = () => {
    cancelAnimationFrame(raf.current ?? 0)
    const target = 82
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min((now - start) / 1200, 1)
      setPct(Math.round(target * (1 - Math.pow(1 - t, 3))))
      if (t < 1) raf.current = requestAnimationFrame(tick)
    }
    raf.current = requestAnimationFrame(tick)
  }
  useEffect(() => {
    run()
    return () => cancelAnimationFrame(raf.current ?? 0)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])
  const c = 2 * Math.PI * 34
  return (
    <button className="ring-card" onClick={run} title="点一下重跑">
      <svg viewBox="0 0 84 84" className="ring-svg">
        <circle className="ring-track" cx="42" cy="42" r="34" />
        <circle
          className="ring-value"
          cx="42"
          cy="42"
          r="34"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - pct / 100)}
        />
      </svg>
      <strong>{pct}%</strong>
      <span>本周目标</span>
    </button>
  )
}

/* ---------- 液态玻璃按钮 ---------- */
function LiquidGlass() {
  const ref = useRef<HTMLButtonElement>(null)
  const move = (e: PointerEvent<HTMLButtonElement>) => {
    const el = ref.current
    if (!el) return
    const r = el.getBoundingClientRect()
    el.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`)
    el.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`)
  }
  return (
    <div className="liquid-wrap">
      <i className="liquid-blob b1" />
      <i className="liquid-blob b2" />
      <i className="liquid-blob b3" />
      <button ref={ref} className="liquid-btn" onPointerMove={move}>
        开始创作
      </button>
    </div>
  )
}

/* ---------- 打字指示器 ---------- */
function Typing() {
  return (
    <div className="typing-row">
      <span className="typing-avatar">满</span>
      <span className="typing-bubble">
        对方正在输入
        <i style={{ animationDelay: '0ms' }} />
        <i style={{ animationDelay: '150ms' }} />
        <i style={{ animationDelay: '300ms' }} />
      </span>
    </div>
  )
}

/* ---------- 底部弹层 ---------- */
function BottomSheet() {
  const [open, setOpen] = useState(false)
  return (
    <div className="stage-fill">
      <button className="btn btn-primary" onClick={() => setOpen(true)}>
        打开弹层
      </button>
      {open && (
        <div className="sheet-backdrop" onClick={() => setOpen(false)}>
          <div className="sheet-panel" onClick={(e) => e.stopPropagation()}>
            <i className="sheet-grip" />
            <strong>分享到</strong>
            <div className="sheet-options">
              <button onClick={() => setOpen(false)}>微信</button>
              <button onClick={() => setOpen(false)}>小红书</button>
              <button onClick={() => setOpen(false)}>复制链接</button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

/* ---------- 滑动标签页 ---------- */
function SlidingTabs() {
  const tabs = ['全部', '进行中', '已完成']
  const [active, setActive] = useState(0)
  const refs = useRef<(HTMLButtonElement | null)[]>([])
  const [pill, setPill] = useState({ left: 4, width: 52 })
  useEffect(() => {
    const el = refs.current[active]
    if (el) setPill({ left: el.offsetLeft, width: el.offsetWidth })
  }, [active])
  return (
    <div className="tabs-demo">
      <span
        className="tabs-pill"
        style={{ transform: `translateX(${pill.left}px)`, width: pill.width }}
      />
      {tabs.map((t, i) => (
        <button
          key={t}
          ref={(el) => {
            refs.current[i] = el
          }}
          className={i === active ? 'active' : ''}
          onClick={() => setActive(i)}
        >
          {t}
        </button>
      ))}
    </div>
  )
}

/* ---------- 成就解锁 ---------- */
function Achievement() {
  const [round, setRound] = useState(0)
  return (
    <button className="achieve-card" onClick={() => setRound((r) => r + 1)} title="点一下重播">
      <span className="achieve-badge" key={round}>
        ★
        {Array.from({ length: 24 }).map((_, i) => (
          <i
            key={i}
            className="confetti"
            style={
              {
                '--a': `${(i * 360) / 24}deg`,
                '--d': `${52 + (i % 4) * 14}px`,
                background: ['#e85d1f', '#d99a26', '#2f9e5f', '#c94f6d'][i % 4],
                animationDelay: `${(i % 5) * 30}ms`,
              } as React.CSSProperties
            }
          />
        ))}
      </span>
      <strong>连续打卡 7 天</strong>
      <span className="achieve-sub">成就解锁 · 点一下重播</span>
    </button>
  )
}

/* ---------- 心情选择器 ---------- */
function MoodPicker() {
  const moods = [
    { face: '😞', label: '难过' },
    { face: '😐', label: '平静' },
    { face: '🙂', label: '不错' },
    { face: '😊', label: '开心' },
    { face: '🤩', label: '超棒' },
  ]
  const [active, setActive] = useState(3)
  return (
    <div className="mood-demo">
      <div className="mood-row">
        {moods.map((m, i) => (
          <button
            key={m.label}
            className={i === active ? 'active' : ''}
            onClick={() => setActive(i)}
            aria-label={m.label}
          >
            {m.face}
          </button>
        ))}
      </div>
      <span>今天的心情：{moods[active].label}</span>
    </div>
  )
}

/* ---------- 人物卡片 ---------- */
function ProfileCard() {
  return (
    <button className="profile-card">
      <i className="profile-dot" />
      <span className="profile-avatar">满</span>
      <strong>小满</strong>
      <span className="profile-meta">
        ♥ 86 <em>亲近</em>
      </span>
    </button>
  )
}

/* ---------- 校验抖动 ---------- */
function ShakeInput() {
  const [value, setValue] = useState('')
  const [error, setError] = useState(false)
  const [round, setRound] = useState(0)
  const submit = () => {
    if (value.trim().length >= 4) {
      setError(false)
    } else {
      setError(true)
      setRound((r) => r + 1)
    }
  }
  return (
    <div className="shake-demo">
      <div key={round} className={`shake-wrap${error ? ' error shake' : ''}`}>
        <input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && submit()}
          placeholder="输入至少 4 个字"
        />
        <button className="btn btn-primary" onClick={submit}>
          提交
        </button>
      </div>
      {error && <span className="shake-error">太短了，至少输入 4 个字</span>}
    </div>
  )
}

/* ---------- 消息气泡入场 ---------- */
function MessageBubble() {
  const [round, setRound] = useState(0)
  const [generating, setGenerating] = useState(true)
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => {
    timer.current = window.setTimeout(() => setGenerating(false), 2400)
    return () => clearTimeout(timer.current)
  }, [])
  const replay = () => {
    setRound((r) => r + 1)
    setGenerating(true)
    clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setGenerating(false), 2400)
  }
  return (
    <button className="bubble-demo" onClick={replay} title="点一下重播">
      <span key={round} className={`bubble${generating ? ' generating' : ''}`}>
        {generating ? '正在为你整理答案…' : '整理好了，一共三点，都在下面。'}
      </span>
      <span className="bubble-hint">点一下重播入场</span>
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
  payment: () => <Payment />,
  counter: () => <Counter />,
  spotlight: () => <Spotlight />,
  chart: () => <Chart />,
  modal: () => <SpringModal />,
  toast: () => <Toast />,
  skeleton: () => <Skeleton />,
  ring: () => <Ring />,
  liquid: () => <LiquidGlass />,
  typing: () => <Typing />,
  sheet: () => <BottomSheet />,
  tabs: () => <SlidingTabs />,
  achievement: () => <Achievement />,
  mood: () => <MoodPicker />,
  character: () => <ProfileCard />,
  shake: () => <ShakeInput />,
  bubble: () => <MessageBubble />,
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
