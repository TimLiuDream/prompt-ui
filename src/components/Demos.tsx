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

/* ---------- 积分目标卡 ---------- */
function PointsCard() {
  const [points, setPoints] = useState(86)
  const [floats, setFloats] = useState<number[]>([])
  const target = 120
  const add = () => {
    if (points >= target) {
      setPoints(86)
      return
    }
    setPoints((p) => Math.min(target, p + 10))
    const id = Date.now()
    setFloats((f) => [...f, id])
    setTimeout(() => setFloats((f) => f.filter((x) => x !== id)), 1100)
  }
  const pct = Math.max(6, Math.round((points / target) * 100))
  return (
    <button className="points-card" onClick={add} title="点一下加 10 分">
      <span className="points-top">
        <span>
          <em>小太阳积分</em>
          <strong>
            {points}
            <small>分</small>
          </strong>
        </span>
        <span className="points-medal">☀</span>
        {floats.map((id) => (
          <i key={id} className="points-float">
            +10
          </i>
        ))}
      </span>
      <span className="points-bar">
        <i style={{ width: `${pct}%` }} />
      </span>
      <span className="points-target">
        {points >= target ? '已经可以兑换「周末野餐」啦！' : `距离「周末野餐」还差 ${target - points} 分 · 点我加分`}
      </span>
    </button>
  )
}

/* ---------- 底部标签栏 ---------- */
function TabBar() {
  const tabs = [
    { icon: '⌂', label: '首页' },
    { icon: '❀', label: '花园' },
    { icon: '★', label: '奖励', dot: true },
    { icon: '☰', label: '记录' },
    { icon: '☺', label: '我的' },
  ]
  const [active, setActive] = useState(0)
  return (
    <div className="tabbar-demo">
      {tabs.map((t, i) => (
        <button key={t.label} className={i === active ? 'active' : ''} onClick={() => setActive(i)}>
          <span className="tabbar-icon">
            {t.icon}
            {t.dot && <i />}
          </span>
          <em>{t.label}</em>
        </button>
      ))}
    </div>
  )
}

/* ---------- 心情日历 ---------- */
function MoodCalendar() {
  const faces = ['😊', '🙂', '😊', '🤩', '😐', '😊', '🙂', null, '😊', '🤩', '🙂', '😊', null, '😐', '😊', '🙂', '🤩', '😊', '🙂', null, '😊', '🙂', '😊', '🤩', '😐', '🙂', '😊', null]
  const [selected, setSelected] = useState(17)
  return (
    <div className="moodcal-demo">
      <div className="moodcal-grid">
        {faces.map((f, i) => (
          <button
            key={i}
            className={`${i === selected ? 'selected' : ''}${i === 17 ? ' today' : ''}`}
            onClick={() => setSelected(i)}
          >
            {f ?? <i />}
            <em>{i + 1}</em>
          </button>
        ))}
      </div>
      <span>
        {selected + 1} 日 · {faces[selected] ? `心情 ${faces[selected]}` : '没有记录'}
      </span>
    </div>
  )
}

/* ---------- 环形占比图 ---------- */
function Donut() {
  const items = [
    { label: '开心', value: 46, color: '#dfa04e' },
    { label: '平静', value: 32, color: '#8aab7c' },
    { label: '兴奋', value: 22, color: '#e85d1f' },
  ]
  const [hover, setHover] = useState<number | null>(null)
  const total = items.reduce((s, i) => s + i.value, 0)
  const r = 44
  const c = 2 * Math.PI * r
  let acc = 0
  return (
    <div className="donut-demo">
      <svg viewBox="0 0 120 120" className="donut-svg">
        <circle cx="60" cy="60" r={r} fill="none" stroke="#f0eadd" strokeWidth="15" />
        {items.map((it, idx) => {
          const frac = it.value / total
          const dash = `${Math.max(frac * c - 3, 0)} ${c}`
          const offset = -acc * c
          acc += frac
          return (
            <circle
              key={it.label}
              cx="60"
              cy="60"
              r={r}
              fill="none"
              stroke={it.color}
              strokeWidth={hover === idx ? 20 : 15}
              strokeDasharray={dash}
              strokeDashoffset={offset}
              strokeLinecap="round"
              transform="rotate(-90 60 60)"
              opacity={hover === null || hover === idx ? 1 : 0.35}
              style={{ transition: 'all .3s', animation: `donut-grow .9s ease ${idx * 0.15}s backwards` }}
            />
          )
        })}
        <text x="60" y="58" textAnchor="middle" className="donut-total">
          {total}
        </text>
        <text x="60" y="76" textAnchor="middle" className="donut-caption">
          条记录
        </text>
      </svg>
      <div className="donut-legend">
        {items.map((it, idx) => (
          <button
            key={it.label}
            onMouseEnter={() => setHover(idx)}
            onMouseLeave={() => setHover(null)}
          >
            <i style={{ background: it.color }} />
            {it.label}
            <b>{it.value}</b>
          </button>
        ))}
      </div>
    </div>
  )
}

/* ---------- 连胜打卡 ---------- */
function Streak() {
  const [days, setDays] = useState(5)
  const week = ['一', '二', '三', '四', '五', '六', '日']
  return (
    <button
      className="streak-card"
      onClick={() => setDays((d) => (d >= 7 ? 5 : d + 1))}
      title="点一下打卡"
    >
      <span className="streak-top">
        <span className="streak-flame">🔥</span>
        <strong>
          {days}
          <small>天连胜</small>
        </strong>
        <em>点我打卡</em>
      </span>
      <span className="streak-week">
        {week.map((w, i) => (
          <span key={w} className={i < days ? 'done' : ''} style={{ transitionDelay: `${i * 60}ms` }}>
            {i < days ? '✓' : w}
          </span>
        ))}
      </span>
      <span className="streak-next">
        {days >= 7 ? '里程碑达成：7 天贴纸已解锁 ★' : `再坚持 ${7 - days} 天解锁 7 天贴纸`}
      </span>
    </button>
  )
}

/* ---------- 奖状证书 ---------- */
function Certificate() {
  const [round, setRound] = useState(0)
  return (
    <button className="cert-card" onClick={() => setRound((r) => r + 1)} title="点一下盖章">
      <span className="cert-inner">
        <i className="cert-corner tl" />
        <i className="cert-corner tr" />
        <i className="cert-corner bl" />
        <i className="cert-corner br" />
        <span className="cert-emblem">★</span>
        <em>奖 状</em>
        <span className="cert-divider">
          <i />
          <b>◆</b>
          <i />
        </span>
        <strong>小满同学</strong>
        <span>连续打卡 7 天，特发此状，以资鼓励。</span>
        <small>巴学园 · 2026 年 12 月</small>
        <i key={round} className="cert-seal">
          奖励
        </i>
      </span>
    </button>
  )
}

/* ---------- 天气氛围卡 ---------- */
function Weather() {
  const [rainy, setRainy] = useState(false)
  return (
    <button
      className={`weather-card${rainy ? ' rainy' : ''}`}
      onClick={() => setRainy((r) => !r)}
      title="点一下切换天气"
    >
      {rainy ? (
        <>
          <span className="weather-cloud dark" />
          {Array.from({ length: 12 }).map((_, i) => (
            <i
              key={i}
              className="weather-rain"
              style={{ left: `${8 + i * 7.5}%`, animationDelay: `${(i % 5) * 0.18}s` }}
            />
          ))}
          <strong>小雨 · 18°</strong>
          <em>点我放晴</em>
        </>
      ) : (
        <>
          <span className="weather-sun" />
          <span className="weather-cloud" />
          <strong>晴 · 24°</strong>
          <em>点我下雨</em>
        </>
      )}
    </button>
  )
}

/* ---------- 护眼休息屏 ---------- */
function EyeCare() {
  const [phase, setPhase] = useState<'吸气' | '呼气'>('吸气')
  useEffect(() => {
    const t = setInterval(() => setPhase((p) => (p === '吸气' ? '呼气' : '吸气')), 4000)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="eyecare-demo">
      <svg className="eyecare-hills" viewBox="0 0 272 148" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 96 Q60 62 128 84 T272 76 V148 H0 Z" fill="#e3ecdf" />
        <path d="M0 116 Q72 88 148 104 T272 100 V148 H0 Z" fill="#cfdfc9" />
        <circle cx="228" cy="34" r="13" fill="#f2cf92" />
      </svg>
      <span className="eyecare-ripple r1" />
      <span className="eyecare-ripple r2" />
      <span className="eyecare-circle">
        <strong>{phase}</strong>
      </span>
      <em>看向远处，放松眼睛</em>
    </div>
  )
}

/* ---------- 图片查看器 ---------- */
function Lightbox() {
  const scenes = [
    { label: '封面 A', bg: 'linear-gradient(150deg,#f3e2cf,#e6c39a)' },
    { label: '封面 B', bg: 'linear-gradient(150deg,#dfe8dc,#aec6a8)' },
    { label: '封面 C', bg: 'linear-gradient(150deg,#e8e2d5,#c9bda6)' },
    { label: '封面 D', bg: 'linear-gradient(150deg,#f0ddd3,#d9a98c)' },
  ]
  const DURATION = 3200
  const [idx, setIdx] = useState(0)
  const [paused, setPaused] = useState(false)
  const move = (d: number) => setIdx((i) => (i + d + scenes.length) % scenes.length)

  useEffect(() => {
    if (paused) return
    const t = window.setTimeout(() => move(1), DURATION)
    return () => window.clearTimeout(t)
  }, [idx, paused])

  return (
    <div
      className="lightbox-demo"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="lightbox-stage" style={{ background: scenes[idx].bg }} key={idx}>
        <strong>{scenes[idx].label}</strong>
        <span>
          {idx + 1} / {scenes.length}
        </span>
        <button className="lightbox-arrow left" onClick={() => move(-1)} aria-label="上一张">
          ‹
        </button>
        <button className="lightbox-arrow right" onClick={() => move(1)} aria-label="下一张">
          ›
        </button>
        <div className="lightbox-progress">
          {scenes.map((sc, i) => (
            <button
              key={sc.label}
              className="lightbox-seg"
              onClick={() => setIdx(i)}
              aria-label={sc.label}
            >
              <i
                className={i < idx ? 'done' : i === idx ? `filling${paused ? ' paused' : ''}` : ''}
                key={i === idx ? `fill-${idx}` : sc.label}
                style={i === idx ? { animationDuration: `${DURATION}ms` } : undefined}
              />
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}

/* ---------- 自定义下拉 ---------- */
function CustomSelect() {
  const options = ['全部状态', '生成中', '已完成', '已失败']
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState(0)
  return (
    <div className="select-demo">
      <button className={`select-trigger${open ? ' open' : ''}`} onClick={() => setOpen((o) => !o)}>
        {options[value]}
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="m6 8 4 4 4-4" />
        </svg>
      </button>
      {open && (
        <div className="select-menu">
          {options.map((o, i) => (
            <button
              key={o}
              className={i === value ? 'selected' : ''}
              onClick={() => {
                setValue(i)
                setOpen(false)
              }}
            >
              {o}
              {i === value && <span>✓</span>}
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

/* ---------- 拖拽上传区 ---------- */
function Dropzone() {
  const [over, setOver] = useState(false)
  const [files, setFiles] = useState<string[]>(['封面素材.png'])
  const add = () => setFiles((f) => (f.length >= 3 ? ['封面素材.png'] : [...f, `参考图 ${f.length}.jpg`]))
  return (
    <div className="dropzone-demo">
      <button
        className={`dropzone${over ? ' over' : ''}`}
        onClick={add}
        onDragOver={(e) => {
          e.preventDefault()
          setOver(true)
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault()
          setOver(false)
          add()
        }}
      >
        <strong>拖拽图片到此处</strong>
        <span>或点击选择 · 支持 Ctrl+V 粘贴</span>
      </button>
      <div className="dropzone-files">
        {files.map((f) => (
          <span key={f}>▦ {f}</span>
        ))}
      </div>
    </div>
  )
}

/* ---------- 涂抹标记 ---------- */
function MaskBrush() {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const drawing = useRef(false)
  const [brush, setBrush] = useState(22)
  const pos = (e: PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    return { x: ((e.clientX - r.left) / r.width) * 272, y: ((e.clientY - r.top) / r.height) * 148 }
  }
  const paint = (e: PointerEvent<HTMLCanvasElement>) => {
    const ctx = canvasRef.current?.getContext('2d')
    if (!ctx) return
    const { x, y } = pos(e)
    ctx.fillStyle = 'rgba(232,93,31,0.42)'
    ctx.beginPath()
    ctx.arc(x, y, brush / 2, 0, Math.PI * 2)
    ctx.fill()
  }
  const clear = () => {
    const c = canvasRef.current
    c?.getContext('2d')?.clearRect(0, 0, c.width, c.height)
  }
  return (
    <div className="mask-demo">
      <div className="mask-stage">
        <span className="mask-scene">在图上涂出要处理的地方</span>
        <canvas
          ref={canvasRef}
          width={272}
          height={148}
          onPointerDown={(e) => {
            drawing.current = true
            e.currentTarget.setPointerCapture(e.pointerId)
            paint(e)
          }}
          onPointerMove={(e) => drawing.current && paint(e)}
          onPointerUp={() => (drawing.current = false)}
        />
      </div>
      <div className="mask-tools">
        {[14, 22, 34].map((b) => (
          <button key={b} className={brush === b ? 'active' : ''} onClick={() => setBrush(b)}>
            <i style={{ width: b / 2, height: b / 2 }} />
          </button>
        ))}
        <button className="mask-clear" onClick={clear}>
          清除
        </button>
      </div>
    </div>
  )
}

/* ---------- 生成画廊 ---------- */
function GeneratingGallery() {
  const [round, setRound] = useState(0)
  const [done, setDone] = useState(0)
  useEffect(() => {
    setDone(0)
    const timers = [700, 1300, 1900, 2500].map((t, i) =>
      setTimeout(() => setDone(i + 1), t),
    )
    return () => timers.forEach(clearTimeout)
  }, [round])
  const bgs = [
    'linear-gradient(150deg,#f3e2cf,#e0b98e)',
    'linear-gradient(150deg,#dfe8dc,#a8c2a2)',
    'linear-gradient(150deg,#efe6da,#cdbfa8)',
    'linear-gradient(150deg,#f0ddd3,#d69f7e)',
  ]
  return (
    <button className="gallery-demo" onClick={() => setRound((r) => r + 1)} title="点一下重新生成">
      {bgs.map((bg, i) =>
        i < done ? (
          <span key={`${round}-${i}`} className="gallery-tile done" style={{ background: bg }}>
            封面 {String.fromCharCode(65 + i)}
          </span>
        ) : (
          <span key={`${round}-${i}`} className="gallery-tile generating">
            生成中…
          </span>
        ),
      )}
    </button>
  )
}

/* ---------- 更新日志时间线 ---------- */
function Changelog() {
  const entries = [
    { date: '12-14', ver: 'v2.4', text: '变体抽卡一次生成 4 张', fresh: true },
    { date: '12-07', ver: 'v2.3', text: '涂抹标记局部重绘' },
    { date: '11-28', ver: 'v2.2', text: '粘贴上传参考图' },
  ]
  return (
    <div className="changelog-demo">
      {entries.map((e, i) => (
        <div key={e.ver} className="changelog-row" style={{ animationDelay: `${i * 60}ms` }}>
          <span className={`changelog-dot${e.fresh ? ' fresh' : ''}`} />
          <span className="changelog-date">{e.date}</span>
          <span className="changelog-ver">{e.ver}</span>
          <span className="changelog-text">
            {e.text}
            {e.fresh && <i />}
          </span>
        </div>
      ))}
    </div>
  )
}

/* ---------- 规格价格选择 ---------- */
function SpecPricing() {
  const sizes = [
    { label: '1:1 方图', price: 0.4 },
    { label: '3:4 竖版', price: 0.5 },
    { label: '16:9 横版', price: 0.6 },
  ]
  const qualities = [
    { label: '标准', mult: 1 },
    { label: '高清', mult: 1.8 },
    { label: '超清', mult: 3 },
  ]
  const [size, setSize] = useState(1)
  const [quality, setQuality] = useState(1)
  const total = sizes[size].price * qualities[quality].mult
  return (
    <div className="pricing-demo">
      <div className="pricing-row">
        {sizes.map((s, i) => (
          <button key={s.label} className={i === size ? 'active' : ''} onClick={() => setSize(i)}>
            {s.label}
          </button>
        ))}
      </div>
      <div className="pricing-row">
        {qualities.map((q, i) => (
          <button key={q.label} className={i === quality ? 'active' : ''} onClick={() => setQuality(i)}>
            {q.label}
          </button>
        ))}
      </div>
      <div className="pricing-total">
        <span>
          ¥{sizes[size].price.toFixed(2)} × {qualities[quality].mult}
        </span>
        <strong key={total}>¥{total.toFixed(2)}</strong>
      </div>
    </div>
  )
}

/* ---------- 右键菜单 ---------- */
function ContextMenu() {
  const [menu, setMenu] = useState<{ x: number; y: number } | null>(null)
  const [picked, setPicked] = useState('')
  return (
    <div
      className="ctx-demo"
      onContextMenu={(e) => {
        e.preventDefault()
        const r = e.currentTarget.getBoundingClientRect()
        setMenu({
          x: Math.min(e.clientX - r.left, r.width - 148),
          y: Math.min(e.clientY - r.top, r.height - 168),
        })
      }}
      onClick={() => setMenu(null)}
    >
      <strong>在这里右键试试</strong>
      <span>{picked ? `已选择：${picked}` : '画廊图片 · 右键打开菜单'}</span>
      {menu && (
        <div className="ctx-menu" style={{ left: menu.x, top: menu.y }} onClick={(e) => e.stopPropagation()}>
          {['下载原图', '复制到剪贴板', '再次生成'].map((item) => (
            <button
              key={item}
              onClick={() => {
                setPicked(item)
                setMenu(null)
              }}
            >
              {item}
            </button>
          ))}
          <i />
          <button
            className="danger"
            onClick={() => {
              setPicked('删除')
              setMenu(null)
            }}
          >
            删除
          </button>
        </div>
      )}
    </div>
  )
}

/* ---------- 注册表 ---------- */
/* ---------- 第六批：contentPolish 启发 ---------- */

function PlatformPreview() {
  const [tab, setTab] = useState(0)
  const tabs = ['公众号', '小红书', '推特']
  return (
    <div className="cp-platform">
      <div className="cp-tabs">
        {tabs.map((t, i) => (
          <button key={t} className={i === tab ? 'active' : ''} onClick={() => setTab(i)}>{t}</button>
        ))}
      </div>
      <div className="cp-platform-body" key={tab}>
        {tab === 0 && (
          <>
            <h4 className="cp-wechat-title">把手感写进参数里</h4>
            <p>动效跑多快、按下缩多少，都有具体数字。</p>
            <p>1. 先定参数</p>
            <p>2. 再写护栏</p>
          </>
        )}
        {tab === 1 && (
          <>
            <h4>✨ 把手感写进参数里</h4>
            <p>动效跑多快、按下缩多少，都有具体数字～</p>
            <p>1️⃣ 先定参数</p>
            <p>2️⃣ 再写护栏</p>
          </>
        )}
        {tab === 2 && (
          <>
            <p>把手感写进参数里</p>
            <p>动效跑多快、按下缩多少，都有具体数字。</p>
            <p>1. 先定参数 2. 再写护栏</p>
          </>
        )}
      </div>
    </div>
  )
}

function TemplatePicker() {
  const tpls = [
    { name: '极简黑白', main: '#1a1815', bg: '#ffffff', soft: '#f3f0e9' },
    { name: '橙红活力', main: '#e85d1f', bg: '#fff8f2', soft: '#fdeadd' },
    { name: '萌绿', main: '#5d8a5a', bg: '#f6faf3', soft: '#e3efdd' },
    { name: '蔷薇紫', main: '#8a6a9e', bg: '#faf6fc', soft: '#eee3f2' },
  ]
  const [sel, setSel] = useState(1)
  const cur = tpls[sel]
  return (
    <div className="cp-template">
      <div className="cp-template-swatches">
        {tpls.map((t, i) => (
          <button key={t.name} className={i === sel ? 'active' : ''} onClick={() => setSel(i)}>
            <i style={{ background: `linear-gradient(135deg, ${t.main} 0 45%, ${t.soft} 45% 100%)` }} />
            {t.name}
          </button>
        ))}
      </div>
      <div className="cp-template-preview" style={{ background: cur.bg }}>
        <h4 style={{ color: cur.main }}>文章标题</h4>
        <span style={{ background: cur.soft }} />
        <span style={{ background: cur.soft, width: '72%' }} />
        <span style={{ background: cur.soft, width: '85%' }} />
      </div>
    </div>
  )
}

function HeadingStyle() {
  const styles = ['默认', '左竖线', '方框', '双线']
  const [sel, setSel] = useState(1)
  return (
    <div className="cp-heading">
      <div className="cp-heading-opts">
        {styles.map((t, i) => (
          <button key={t} className={i === sel ? 'active' : ''} onClick={() => setSel(i)}>{t}</button>
        ))}
      </div>
      <div className="cp-heading-preview">
        <h4 className={`hs-${sel}`}>这一节讲参数</h4>
        <p>标题长什么样，点一下就知道。</p>
      </div>
    </div>
  )
}

function SplitDrag() {
  const [ratio, setRatio] = useState(50)
  const ref = useRef<HTMLDivElement>(null)
  const drag = (e: React.PointerEvent<HTMLDivElement>) => {
    const box = ref.current
    if (!box) return
    const rect = box.getBoundingClientRect()
    const move = (ev: globalThis.PointerEvent) => {
      const r = ((ev.clientX - rect.left) / rect.width) * 100
      setRatio(Math.min(75, Math.max(25, r)))
    }
    const up = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerup', up)
    e.preventDefault()
  }
  return (
    <div className="cp-split" ref={ref}>
      <div className="cp-split-pane edit" style={{ width: `${ratio}%` }}>
        <strong>编辑</strong>
        <span />
        <span style={{ width: '70%' }} />
        <span style={{ width: '82%' }} />
      </div>
      <div className="cp-split-handle" onPointerDown={drag} onDoubleClick={() => setRatio(50)}>
        <i />
      </div>
      <div className="cp-split-pane preview">
        <strong>预览 {Math.round(ratio)}%</strong>
        <span />
        <span style={{ width: '64%' }} />
        <span style={{ width: '78%' }} />
      </div>
    </div>
  )
}

function FindReplace() {
  const [text, setText] = useState('好的组件有手感，组件的参数决定手感，护栏让组件不翻车。')
  const [kw, setKw] = useState('组件')
  const [cur, setCur] = useState(0)
  const parts = kw ? text.split(kw) : [text]
  const count = kw ? parts.length - 1 : 0
  const active = count ? ((cur % count) + count) % count : -1
  const replaceOne = () => {
    if (!count) return
    let seen = -1
    setText(parts.map((seg, i) => {
      if (i === parts.length - 1) return seg
      seen += 1
      return seg + (seen === active ? '元件' : kw)
    }).join(''))
  }
  return (
    <div className="cp-find">
      <div className="cp-find-bar">
        <input value={kw} onChange={(e) => { setKw(e.target.value); setCur(0) }} placeholder="查找…" />
        <span>{count ? `${active + 1}/${count}` : '0/0'}</span>
        <button onClick={() => setCur((c) => c - 1)} aria-label="上一个">↑</button>
        <button onClick={() => setCur((c) => c + 1)} aria-label="下一个">↓</button>
        <button className="cp-find-replace" onClick={replaceOne} disabled={!count}>替换</button>
      </div>
      <p className="cp-find-text">
        {parts.map((seg, i) => (
          <span key={i}>
            {seg}
            {i < parts.length - 1 && <mark className={i === active ? 'active' : ''}>{kw}</mark>}
          </span>
        ))}
      </p>
    </div>
  )
}

function StreamOutput() {
  const full = '参数决定手感，护栏决定它会不会翻车。把这两样写进 Prompt，AI 画出来的组件就不廉价了。'
  const [n, setN] = useState(0)
  const [running, setRunning] = useState(false)
  useEffect(() => {
    if (!running) return
    if (n >= full.length) { setRunning(false); return }
    const t = window.setTimeout(() => setN((v) => v + 1), 55)
    return () => window.clearTimeout(t)
  }, [running, n])
  return (
    <div className="cp-stream">
      <p>
        {full.slice(0, n)}
        {(running || n === 0) && <i className="cp-cursor" />}
        {n === 0 && !running && <span className="cp-stream-hint">点开始，看它逐字蹦出来</span>}
      </p>
      <div className="cp-stream-actions">
        {running ? (
          <button onClick={() => setRunning(false)}>■ 停止</button>
        ) : (
          <button onClick={() => { if (n >= full.length) setN(0); setRunning(true) }}>
            {n >= full.length ? '↻ 再来一遍' : '▶ 开始生成'}
          </button>
        )}
        <span>{n}/{full.length} 字</span>
      </div>
    </div>
  )
}

function TitleCards() {
  const titles = [
    '一天时间，我把一个想法做成了 51 个能直接抄的 UI 组件',
    'AI 画 UI 不难，难的是把手感写成参数',
    '复制 Prompt 就能用的组件库，长这样',
    '别再让 AI 猜动效了：参数+护栏一次给全',
  ]
  const [sel, setSel] = useState(0)
  return (
    <div className="cp-titles">
      {titles.map((t, i) => (
        <button key={t} className={i === sel ? 'active' : ''} style={{ animationDelay: `${i * 60}ms` }} onClick={() => setSel(i)}>
          <span>{t}</span>
          {i === sel && <em>✓ 已应用</em>}
        </button>
      ))}
    </div>
  )
}

function TableGrid() {
  const [hover, setHover] = useState({ r: 2, c: 3 })
  const [picked, setPicked] = useState('')
  return (
    <div className="cp-tablegrid">
      <div className="cp-grid" onMouseLeave={() => setHover({ r: 0, c: 0 })}>
        {Array.from({ length: 4 }, (_, r) =>
          Array.from({ length: 6 }, (_, c) => (
            <button
              key={`${r}-${c}`}
              className={r < hover.r && c < hover.c ? 'on' : ''}
              onMouseEnter={() => setHover({ r: r + 1, c: c + 1 })}
              onClick={() => setPicked(`${hover.c} 列 × ${hover.r} 行`)}
              aria-label={`${c + 1} 列 ${r + 1} 行`}
            />
          )),
        )}
      </div>
      <p>{picked ? `已插入 ${picked} 表格` : hover.r ? `${hover.c} 列 × ${hover.r} 行，点击插入` : '扫过网格选尺寸'}</p>
    </div>
  )
}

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
  points: () => <PointsCard />,
  tabbar: () => <TabBar />,
  moodcal: () => <MoodCalendar />,
  donut: () => <Donut />,
  streak: () => <Streak />,
  certificate: () => <Certificate />,
  weather: () => <Weather />,
  eyecare: () => <EyeCare />,
  lightbox: () => <Lightbox />,
  select: () => <CustomSelect />,
  dropzone: () => <Dropzone />,
  mask: () => <MaskBrush />,
  gallery: () => <GeneratingGallery />,
  changelog: () => <Changelog />,
  pricing: () => <SpecPricing />,
  contextmenu: () => <ContextMenu />,
  platform: () => <PlatformPreview />,
  templatepick: () => <TemplatePicker />,
  headingstyle: () => <HeadingStyle />,
  splitdrag: () => <SplitDrag />,
  findreplace: () => <FindReplace />,
  stream: () => <StreamOutput />,
  titlecards: () => <TitleCards />,
  tablegrid: () => <TableGrid />,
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
