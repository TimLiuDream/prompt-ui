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
        <path d="M0 158 Q72 88 148 104 T272 100 V148 H0 Z" fill="#cfdfc9" />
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

/* ---------- 第七批：ccTeacher 启发 ---------- */

function Timetable() {
  const days = ['一', '二', '三', '四', '五']
  const rows = [
    ['语文', '数学', '英语', '语文', '数学'],
    ['数学', '语文', '语文', '英语', '语文'],
    ['体育', '美术', '科学', '音乐', '班会'],
  ]
  const today = 2
  return (
    <div className="ct-timetable">
      <div className="ct-tt-head">
        {days.map((d, i) => (
          <span key={d} className={i === today ? 'today' : ''}>周{d}</span>
        ))}
      </div>
      {rows.map((row, r) => (
        <div className="ct-tt-row" key={r}>
          {row.map((c, i) => (
            <span key={i} className={`${i === today ? 'today' : ''}${i === today && r === 1 ? ' now' : ''}`}>
              {c}
              {i === today && r === 1 && <i />}
            </span>
          ))}
        </div>
      ))}
    </div>
  )
}

function Leaderboard() {
  const [boost, setBoost] = useState(false)
  const base = [
    { name: '小宇', score: 128 },
    { name: '朵朵', score: 121 },
    { name: '阿哲', score: 115 },
    { name: '米粒', score: 104 },
    { name: '团团', score: 97 },
  ]
  const list = base
    .map((s) => (boost && s.name === '米粒' ? { ...s, score: s.score + 26 } : s))
    .sort((a, b) => b.score - a.score)
  const podium = [list[1], list[0], list[2]]
  return (
    <div className="ct-board">
      <div className="ct-podium">
        {podium.map((s, i) => (
          <div key={s.name} className={`ct-pod p${i}`}>
            <strong>{s.name}</strong>
            <span>{s.score} 分</span>
            <i>{[2, 1, 3][i]}</i>
          </div>
        ))}
      </div>
      {list.slice(3).map((s, i) => (
        <div className="ct-board-row" key={s.name}>
          <span>{i + 4}</span>
          <strong>{s.name}</strong>
          <em>{s.score} 分</em>
        </div>
      ))}
      <button className="ct-board-btn" onClick={() => setBoost((b) => !b)}>
        {boost ? '↩ 还原' : '给米粒 +26 分看换位'}
      </button>
    </div>
  )
}

function PinPad() {
  const [pin, setPin] = useState('')
  const [state, setState] = useState<'idle' | 'ok' | 'err'>('idle')
  const press = (k: string) => {
    if (state !== 'idle') return
    if (k === 'del') { setPin((v) => v.slice(0, -1)); return }
    const next = (pin + k).slice(0, 4)
    setPin(next)
    if (next.length === 4) {
      const ok = next === '1234'
      setState(ok ? 'ok' : 'err')
      window.setTimeout(() => { setPin(''); setState('idle') }, ok ? 1400 : 700)
    }
  }
  return (
    <div className="ct-pin">
      <p className="ct-pin-hint">{state === 'ok' ? '✓ 已解锁' : state === 'err' ? '密码不对，再试一次' : '输入大屏 PIN（试试 1234）'}</p>
      <div className={`ct-pin-dots ${state}`}>
        {[0, 1, 2, 3].map((i) => (
          <i key={i} className={i < pin.length ? 'filled' : ''} />
        ))}
      </div>
      <div className="ct-pin-keys">
        {['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'].map((k, i) =>
          k ? (
            <button key={i} onClick={() => press(k)}>{k === 'del' ? '⌫' : k}</button>
          ) : (
            <span key={i} />
          ),
        )}
      </div>
    </div>
  )
}

function DatePickerDemo() {
  const [open, setOpen] = useState(true)
  const [sel, setSel] = useState(14)
  const today = 14
  const firstDay = 3 // 本月 1 号是周三（演示固定）
  const days = 31
  return (
    <div className="ct-datepicker">
      <button className="ct-dp-input" onClick={() => setOpen((o) => !o)}>
        2026-12-{String(sel).padStart(2, '0')} <span>▾</span>
      </button>
      {open && (
        <div className="ct-dp-pop">
          <div className="ct-dp-head">
            <button aria-label="上个月">‹</button>
            <strong>2026 年 12 月</strong>
            <button aria-label="下个月">›</button>
          </div>
          <div className="ct-dp-week">
            {['一', '二', '三', '四', '五', '六', '日'].map((d) => <span key={d}>{d}</span>)}
          </div>
          <div className="ct-dp-days">
            {Array.from({ length: firstDay }, (_, i) => <span key={`e${i}`} />)}
            {Array.from({ length: days }, (_, i) => i + 1).map((d) => (
              <button
                key={d}
                className={`${d === sel ? 'sel' : ''}${d === today ? ' today' : ''}`}
                onClick={() => { setSel(d); setOpen(false) }}
              >
                {d}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

function BigClock() {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = window.setInterval(() => setNow(new Date()), 1000)
    return () => window.clearInterval(t)
  }, [])
  const pad = (n: number) => String(n).padStart(2, '0')
  const minsLeft = 60 - now.getMinutes()
  return (
    <div className="ct-clock">
      <strong>
        {pad(now.getHours())}:{pad(now.getMinutes())}
        <em>:{pad(now.getSeconds())}</em>
      </strong>
      <p>
        {now.getMonth() + 1} 月 {now.getDate()} 日 · 下一节课还有{' '}
        <span className={minsLeft <= 1 ? 'soon' : ''}>{minsLeft} 分钟</span>
      </p>
    </div>
  )
}

function EmptyState() {
  const [has, setHas] = useState(false)
  return (
    <div className="ct-empty">
      {has ? (
        <>
          <div className="ct-empty-row"><span>批改作业</span><em>今天</em></div>
          <div className="ct-empty-row"><span>家长会通知</span><em>明天</em></div>
          <button className="ct-empty-btn ghost" onClick={() => setHas(false)}>清空看看</button>
        </>
      ) : (
        <>
          <div className="ct-empty-art">✎</div>
          <strong>还没有待办</strong>
          <p>今天的事都处理完了，或者先加一件。</p>
          <button className="ct-empty-btn" onClick={() => setHas(true)}>＋ 新增待办</button>
        </>
      )}
    </div>
  )
}

function DataTable() {
  const [sort, setSort] = useState<{ key: 'score' | 'name'; dir: 1 | -1 }>({ key: 'score', dir: -1 })
  const rows = [
    { name: '小宇', score: 96, status: '优秀' },
    { name: '朵朵', score: 88, status: '良好' },
    { name: '阿哲', score: 72, status: '待提升' },
    { name: '米粒', score: 91, status: '优秀' },
  ]
  const sorted = [...rows].sort((a, b) =>
    sort.key === 'score' ? (a.score - b.score) * sort.dir : a.name.localeCompare(b.name) * sort.dir,
  )
  const head = (key: 'score' | 'name', label: string) => (
    <button
      className={sort.key === key ? 'active' : ''}
      onClick={() => setSort((s) => ({ key, dir: s.key === key ? (s.dir === 1 ? -1 : 1) : -1 }))}
    >
      {label}
      <i className={sort.key === key && sort.dir === 1 ? 'up' : ''}>▾</i>
    </button>
  )
  return (
    <div className="ct-table">
      <div className="ct-table-head">
        {head('name', '姓名')}
        {head('score', '分数')}
        <span>状态</span>
      </div>
      {sorted.map((r) => (
        <div className="ct-table-row" key={r.name}>
          <strong>{r.name}</strong>
          <span className="num">{r.score}</span>
          <em className={r.status === '优秀' ? 'good' : r.status === '良好' ? 'mid' : 'low'}>{r.status}</em>
        </div>
      ))}
    </div>
  )
}

function TaskList() {
  const [tasks, setTasks] = useState([
    { id: 1, text: '批改五（2）班作业', urgent: true, done: false },
    { id: 2, text: '发家长会通知', urgent: false, done: false },
    { id: 3, text: '准备明天的课件', urgent: false, done: false },
    { id: 4, text: '填晨检表', urgent: false, done: true },
  ])
  const toggle = (id: number) =>
    setTasks((ts) => ts.map((t) => (t.id === id ? { ...t, done: !t.done } : t)))
  const ordered = [...tasks].sort((a, b) => Number(a.done) - Number(b.done))
  const pct = Math.round((tasks.filter((t) => t.done).length / tasks.length) * 100)
  return (
    <div className="ct-tasks">
      <div className="ct-tasks-bar">
        <i style={{ width: `${pct}%` }} />
        <span>{pct}%</span>
      </div>
      {ordered.map((t) => (
        <button key={t.id} className={`ct-task${t.done ? ' done' : ''}`} onClick={() => toggle(t.id)}>
          <span className="ct-task-box">{t.done ? '✓' : ''}</span>
          <strong>{t.text}</strong>
          {t.urgent && !t.done && <em>P1</em>}
        </button>
      ))}
    </div>
  )
}

/* ---------- 第八批：DadHustle 启发 ---------- */

function NetWorth() {
  const [val, setVal] = useState(0)
  const [hidden, setHidden] = useState(false)
  const target = 486320
  useEffect(() => {
    let raf = 0
    const t0 = performance.now()
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 1200)
      setVal(Math.round(target * (1 - Math.pow(1 - k, 3))))
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])
  return (
    <div className="dh-card dh-networth">
      <div className="dh-nw-head">
        <span>资产净值</span>
        <button onClick={() => setHidden((h) => !h)} aria-label="切换金额可见">{hidden ? '◉' : '◎'}</button>
      </div>
      <strong>{hidden ? '¥ ••••••' : `¥ ${val.toLocaleString()}`}</strong>
      <div className="dh-nw-foot">
        <em className="up">▲ 3.2% 本月</em>
        <svg viewBox="0 0 120 32" className="dh-spark">
          <polyline points="0,26 18,22 36,24 54,16 72,18 90,10 108,12 120,5" />
        </svg>
      </div>
    </div>
  )
}

function Cashflow() {
  const months = [
    { m: '8月', inn: 62, out: 48 },
    { m: '9月', inn: 78, out: 52 },
    { m: '10月', inn: 70, out: 66 },
    { m: '11月', inn: 92, out: 58 },
    { m: '12月', inn: 84, out: 44 },
  ]
  const [hover, setHover] = useState(4)
  return (
    <div className="dh-card dh-cashflow">
      <div className="dh-cf-head">
        <span>现金流</span>
        <strong>
          {months[hover].m}净结余 ¥{((months[hover].inn - months[hover].out) * 100).toLocaleString()}
        </strong>
      </div>
      <div className="dh-cf-bars">
        {months.map((d, i) => (
          <div
            key={d.m}
            className={`dh-cf-group${i === hover ? ' active' : ''}`}
            onMouseEnter={() => setHover(i)}
          >
            <div className="dh-cf-pair">
              <i className="inn" style={{ height: `${d.inn}%`, animationDelay: `${i * 70}ms` }} />
              <i className="out" style={{ height: `${d.out}%`, animationDelay: `${i * 70 + 40}ms` }} />
            </div>
            <span>{d.m}</span>
          </div>
        ))}
      </div>
      <p className="dh-cf-legend"><i className="inn" />收入 <i className="out" />支出</p>
    </div>
  )
}

function Countdown() {
  const [days, setDays] = useState(23)
  return (
    <div className="dh-card dh-countdown">
      <div className="dh-cd-head">
        <span>🎂 大儿子的生日</span>
        <em>农历冬月十八</em>
      </div>
      <div className="dh-cd-main">
        <strong className={days <= 7 ? 'soon' : ''}>{days}</strong>
        <span>天后</span>
      </div>
      <div className="dh-cd-bar">
        <i className={days <= 7 ? 'soon' : ''} style={{ width: `${Math.max(4, 100 - (days / 365) * 100)}%` }} />
      </div>
      <button className="dh-cd-btn" onClick={() => setDays((d) => (d <= 3 ? 23 : d - 10))}>
        {days <= 3 ? '↩ 还原' : '快进 10 天看看'}
      </button>
    </div>
  )
}

function RiskGauge() {
  const score = 72
  const dims = [
    { name: '集中度', v: 64 },
    { name: '杠杆健康', v: 82 },
    { name: '市场波动', v: 58 },
    { name: '清算接近度', v: 88 },
  ]
  const angle = -90 + (score / 100) * 180
  return (
    <div className="dh-card dh-gauge">
      <div className="dh-gauge-dial">
        <svg viewBox="0 0 200 110">
          <path d="M 15 100 A 85 85 0 0 1 185 100" className="dh-gauge-track" />
          <path
            d="M 15 100 A 85 85 0 0 1 185 100"
            className="dh-gauge-fill"
            strokeDasharray={`${(score / 100) * 267} 267`}
          />
          <line x1="100" y1="100" x2="100" y2="34" className="dh-gauge-needle" style={{ transform: `rotate(${angle}deg)` }} />
          <circle cx="100" cy="100" r="7" className="dh-gauge-hub" />
        </svg>
        <strong>{score}</strong>
        <span>风险评分 · 中等</span>
      </div>
      <div className="dh-gauge-dims">
        {dims.map((d, i) => (
          <div key={d.name}>
            <span>{d.name}</span>
            <i><b style={{ width: `${d.v}%`, animationDelay: `${i * 120}ms` }} /></i>
            <em>{d.v}</em>
          </div>
        ))}
      </div>
    </div>
  )
}

function SidebarNav() {
  const groups = [
    { name: '经营', items: ['看板', '撸毛项目', '收益'] },
    { name: '家庭', items: ['重要日子', 'FIRE 总览'] },
  ]
  const [active, setActive] = useState('看板')
  const [closed, setClosed] = useState<string[]>([])
  const toggle = (g: string) =>
    setClosed((c) => (c.includes(g) ? c.filter((x) => x !== g) : [...c, g]))
  return (
    <div className="dh-sidebar">
      {groups.map((g) => (
        <div key={g.name} className="dh-side-group">
          <button className="dh-side-head" onClick={() => toggle(g.name)}>
            {g.name}
            <i className={closed.includes(g.name) ? 'closed' : ''}>▾</i>
          </button>
          <div className={`dh-side-items${closed.includes(g.name) ? ' closed' : ''}`}>
            {g.items.map((it) => (
              <button
                key={it}
                className={it === active ? 'active' : ''}
                onClick={() => setActive(it)}
              >
                {it}
                {it === '撸毛项目' && <em>3</em>}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function CmdK() {
  const all = [
    { type: '页面', name: '资产总览' },
    { type: '页面', name: '风险诊断' },
    { type: '项目', name: '币安 Alpha 刷分' },
    { type: '项目', name: '资产配置复盘' },
    { type: '文章', name: 'FIRE 测算笔记' },
  ]
  const [kw, setKw] = useState('资产')
  const [sel, setSel] = useState(0)
  const results = all.filter((r) => r.name.includes(kw))
  const mark = (name: string) => {
    const i = kw ? name.indexOf(kw) : -1
    if (i < 0) return name
    return (
      <>
        {name.slice(0, i)}
        <mark>{kw}</mark>
        {name.slice(i + kw.length)}
      </>
    )
  }
  return (
    <div className="dh-card dh-cmdk">
      <div className="dh-cmdk-input">
        <span>⌕</span>
        <input
          value={kw}
          onChange={(e) => { setKw(e.target.value); setSel(0) }}
          onKeyDown={(e) => {
            if (e.key === 'ArrowDown') { e.preventDefault(); setSel((v) => Math.min(results.length - 1, v + 1)) }
            if (e.key === 'ArrowUp') { e.preventDefault(); setSel((v) => Math.max(0, v - 1)) }
          }}
          placeholder="搜页面、项目、文章…"
        />
        <kbd>⌘K</kbd>
      </div>
      <div className="dh-cmdk-results">
        {results.length ? (
          results.map((r, i) => (
            <button key={r.name} className={i === sel ? 'active' : ''} onMouseEnter={() => setSel(i)}>
              <em>{r.type}</em>
              <span>{mark(r.name)}</span>
              {i === sel && <i>↵</i>}
            </button>
          ))
        ) : (
          <p>没找到，换个关键词试试</p>
        )}
      </div>
    </div>
  )
}

function ServerStatus() {
  const [m, setM] = useState({ cpu: 42, mem: 63, disk: 71 })
  useEffect(() => {
    const t = window.setInterval(() => {
      setM((v) => ({
        cpu: Math.min(96, Math.max(12, v.cpu + Math.round((Math.random() - 0.45) * 22))),
        mem: Math.min(92, Math.max(40, v.mem + Math.round((Math.random() - 0.5) * 8))),
        disk: v.disk,
      }))
    }, 2000)
    return () => window.clearInterval(t)
  }, [])
  const bar = (label: string, v: number) => (
    <div className="dh-srv-row">
      <span>{label}</span>
      <i><b className={v > 95 ? 'bad' : v > 80 ? 'warn' : ''} style={{ width: `${v}%` }} /></i>
      <em>{v}%</em>
    </div>
  )
  return (
    <div className="dh-card dh-server">
      <div className="dh-srv-head">
        <span><i className="dh-dot ok" /> 主服务器</span>
        <em>已运行 23 天</em>
      </div>
      {bar('CPU', m.cpu)}
      {bar('内存', m.mem)}
      {bar('磁盘', m.disk)}
      <div className="dh-srv-procs">
        <span><i className="dh-dot ok" /> api</span>
        <span><i className="dh-dot ok" /> web</span>
        <span><i className="dh-dot off" /> worker</span>
      </div>
    </div>
  )
}

function Kanban() {
  const cols = ['待开始', '进行中', '已完成']
  const [cards, setCards] = useState([
    { id: 1, title: 'Alpha 每日任务', tag: 'Web3', col: 1 },
    { id: 2, title: '绘本第 19 篇', tag: '内容', col: 0 },
    { id: 3, title: '闲鱼圣诞海报', tag: '副业', col: 2 },
    { id: 4, title: '面试复习 Day 12', tag: '成长', col: 1 },
  ])
  const move = (id: number) =>
    setCards((cs) => cs.map((c) => (c.id === id ? { ...c, col: Math.min(2, c.col + 1) } : c)))
  const [dragId, setDragId] = useState<number | null>(null)
  const [overCol, setOverCol] = useState<number | null>(null)
  const dropTo = (ci: number) => {
    if (dragId != null) {
      setCards((cs) => cs.map((c) => (c.id === dragId ? { ...c, col: ci } : c)))
    }
    setDragId(null)
    setOverCol(null)
  }
  return (
    <div className="dh-kanban">
      {cols.map((col, ci) => (
        <div
          key={col}
          className={`dh-kb-col${overCol === ci && dragId != null ? ' over' : ''}`}
          onDragOver={(e) => { e.preventDefault(); setOverCol(ci) }}
          onDragLeave={() => setOverCol((v) => (v === ci ? null : v))}
          onDrop={(e) => { e.preventDefault(); dropTo(ci) }}
        >
          <div className="dh-kb-head">
            {col}
            <span>{cards.filter((c) => c.col === ci).length}</span>
          </div>
          {cards.filter((c) => c.col === ci).map((c) => (
            <div
              key={c.id}
              className={`dh-kb-card${dragId === c.id ? ' dragging' : ''}`}
              draggable
              onDragStart={(e) => {
                setDragId(c.id)
                e.dataTransfer.effectAllowed = 'move'
                e.dataTransfer.setData('text/plain', String(c.id))
              }}
              onDragEnd={() => { setDragId(null); setOverCol(null) }}
            >
              <strong>{c.title}</strong>
              <div>
                <em>{c.tag}</em>
                {ci < 2 && (
                  <button onClick={() => move(c.id)} aria-label="推进">→</button>
                )}
              </div>
            </div>
          ))}
          {!cards.some((c) => c.col === ci) && <div className="dh-kb-empty">拖到这里</div>}
        </div>
      ))}
    </div>
  )
}

/* ---------- 第九批：落地页质感（参考站方向启发） ---------- */

function ParallaxHero() {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  return (
    <div
      className="lp-parallax"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        setPos({
          x: ((e.clientX - r.left) / r.width - 0.5) * 2,
          y: ((e.clientY - r.top) / r.height - 0.5) * 2,
        })
      }}
      onMouseLeave={() => setPos({ x: 0, y: 0 })}
    >
      <i className="lp-px-blob b1" style={{ transform: `translate(${pos.x * -6}px, ${pos.y * -6}px)` }} />
      <i className="lp-px-blob b2" style={{ transform: `translate(${pos.x * -12}px, ${pos.y * -12}px)` }} />
      <span className="lp-px-chip" style={{ transform: `translate(${pos.x * 14}px, ${pos.y * 10}px)` }}>
        scale(0.94)
      </span>
      <h4 style={{ transform: `translate(${pos.x * 8}px, ${pos.y * 6}px)` }}>
        好看的组件
        <br />
        复制就能用
      </h4>
      <p style={{ transform: `translate(${pos.x * 4}px, ${pos.y * 3}px)` }}>移动鼠标试试三层漂移</p>
    </div>
  )
}

function RevealLines() {
  const [run, setRun] = useState(0)
  const lines = ['AI 不缺代码，', '缺的是手感。', '把参数写死，', '它就不廉价了。']
  return (
    <div className="lp-reveal">
      <h4 key={run}>
        {lines.map((l, i) => (
          <span className="lp-reveal-mask" key={l}>
            <span style={{ animationDelay: `${i * 90}ms` }}>{l}</span>
          </span>
        ))}
      </h4>
      <button onClick={() => setRun((r) => r + 1)}>↻ 再播一遍</button>
    </div>
  )
}

function PricingToggle() {
  const [yearly, setYearly] = useState(true)
  const plans = [
    { name: '免费', m: 0, y: 0, feats: ['10 个组件', '社区支持'] },
    { name: '专业', m: 29, y: 23, feats: ['全部组件', '优先更新'], hot: true },
    { name: '团队', m: 79, y: 63, feats: ['全部组件', '专属支持'] },
  ]
  return (
    <div className="lp-pricing">
      <div className="lp-price-switch">
        <span className={!yearly ? 'active' : ''}>月付</span>
        <button
          className={yearly ? 'on' : ''}
          onClick={() => setYearly((y) => !y)}
          aria-label="切换年付"
        >
          <i />
        </button>
        <span className={yearly ? 'active' : ''}>年付 <em>省 20%</em></span>
      </div>
      <div className="lp-price-plans">
        {plans.map((pl) => (
          <div key={pl.name} className={`lp-plan${pl.hot ? ' hot' : ''}`}>
            {pl.hot && <em className="lp-plan-tag">推荐</em>}
            <span>{pl.name}</span>
            <strong key={yearly ? 'y' : 'm'}>¥{yearly ? pl.y : pl.m}</strong>
            <small>/月</small>
            {pl.feats.map((f) => (
              <p key={f}>✓ {f}</p>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function BigFooter() {
  const word = 'PROMPT UI'
  return (
    <div className="lp-footer">
      <div className="lp-footer-links">
        <span>组件库</span>
        <span>GitHub</span>
        <span>更新日志</span>
      </div>
      <h4 aria-label={word}>
        {word.split('').map((ch, i) => (
          <span key={i} style={{ transitionDelay: `${i * 30}ms` }}>
            {ch === ' ' ? '\u00A0' : ch}
          </span>
        ))}
      </h4>
      <p>© 2026 Prompt UI · 参数决定手感</p>
    </div>
  )
}

function TextMarquee() {
  const words = ['好看', '好用', '参数', '护栏', '手感', '复制即用']
  const row = [...words, ...words]
  return (
    <div className="lp-textmarquee">
      <div className="lp-tm-track">
        {[0, 1].map((n) => (
          <div className="lp-tm-chunk" key={n} aria-hidden={n === 1}>
            {row.map((w, i) => (
              <span key={i} className={i % 2 ? 'outline' : ''}>
                {w} <i>✦</i>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  )
}

function StatsRow() {
  const stats = [
    { v: 197, suffix: ' 个', label: '能点的组件' },
    { v: 11, suffix: ' 类', label: '组件分类' },
    { v: 100, suffix: '%', label: '带参数护栏' },
  ]
  const [vals, setVals] = useState([0, 0, 0])
  const [run, setRun] = useState(0)
  useEffect(() => {
    let raf = 0
    const t0 = performance.now()
    const tick = (t: number) => {
      const k = Math.min(1, (t - t0) / 1400)
      const e = 1 - Math.pow(1 - k, 4)
      setVals(stats.map((s) => Math.round(s.v * e)))
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [run])
  return (
    <div className="lp-stats">
      <div className="lp-stats-row">
        {stats.map((s, i) => (
          <div key={s.label}>
            <strong>
              {vals[i]}
              <em>{s.suffix}</em>
            </strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
      <button onClick={() => setRun((r) => r + 1)}>↻ 再滚一遍</button>
    </div>
  )
}

function FillButton() {
  const [done, setDone] = useState(false)
  return (
    <div className="lp-fill-wrap">
      <button
        className={`lp-fill-btn${done ? ' done' : ''}`}
        onClick={() => {
          setDone(true)
          window.setTimeout(() => setDone(false), 1600)
        }}
      >
        <span>{done ? '✓ 已开始' : '免费开始使用 →'}</span>
      </button>
      <p>悬停看填充扫入</p>
    </div>
  )
}

function ImageZoom() {
  return (
    <div className="lp-zoom">
      <div className="lp-zoom-img" />
      <div className="lp-zoom-shade" />
      <div className="lp-zoom-text">
        <strong>品牌官网改版</strong>
        <span>落地页 · 2026</span>
      </div>
    </div>
  )
}

function ScrollStory() {
  const steps = ['挑组件', '复制 Prompt', '粘给 AI', '微调参数']
  const [active, setActive] = useState(0)
  useEffect(() => {
    const t = window.setInterval(() => setActive((a) => (a + 1) % steps.length), 1800)
    return () => window.clearInterval(t)
  }, [])
  return (
    <div className="lp-story">
      <div className="lp-story-steps">
        {steps.map((st, i) => (
          <button key={st} className={i === active ? 'active' : ''} onClick={() => setActive(i)}>
            <span>0{i + 1}</span>
            {st}
          </button>
        ))}
      </div>
      <div className="lp-story-panel">
        <div key={active} className="lp-story-visual">
          {active === 0 && <Demo id="switch" />}
          {active === 1 && <strong>✓ Prompt 已复制</strong>}
          {active === 2 && <strong>AI 正在按参数生成…</strong>}
          {active === 3 && <strong>1.3× · 280ms · 1.03×</strong>}
        </div>
        <div className="lp-story-dots">
          {steps.map((st, i) => (
            <i key={st} className={i === active ? 'active' : ''} />
          ))}
        </div>
      </div>
    </div>
  )
}

function FlipList() {
  const base = [
    { n: '磁吸按钮', v: 92 },
    { n: '弹性开关', v: 87 },
    { n: '液态玻璃', v: 95 },
    { n: '项目看板', v: 78 },
  ]
  const [asc, setAsc] = useState(false)
  const items = [...base].sort((a, b) => (asc ? a.v - b.v : b.v - a.v))
  return (
    <div className="an-flip">
      {items.map((it) => (
        <div key={it.n} className="an-flip-row" style={{ transform: `translateY(${items.indexOf(it) * 52}px)` }}>
          <span>{it.n}</span>
          <em>{it.v}</em>
        </div>
      ))}
      <button className="demo-replay" onClick={() => setAsc((a) => !a)}>
        {asc ? '按热度 ↓' : '按热度 ↑'}
      </button>
    </div>
  )
}

function StaggerGrid() {
  const [run, setRun] = useState(0)
  const cells = Array.from({ length: 24 }, (_, i) => i)
  return (
    <div className="an-stagger-wrap">
      <div className="an-stagger" key={run}>
        {cells.map((i) => {
          const col = i % 6
          const row = Math.floor(i / 6)
          return (
            <i
              key={i}
              style={{ animationDelay: `${(col + row) * 45}ms` }}
              className={i % 7 === 3 ? 'hot' : ''}
            />
          )
        })}
      </div>
      <button className="demo-replay" onClick={() => setRun((r) => r + 1)}>重播</button>
    </div>
  )
}

function VectorPlayer() {
  const [playing, setPlaying] = useState(true)
  const [speed, setSpeed] = useState(1)
  const [prog, setProg] = useState(0)
  useEffect(() => {
    if (!playing) return
    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = (now - last) / 1000
      last = now
      setProg((p) => (p + (dt * speed) / 3) % 1)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [playing, speed])
  const bounce = Math.abs(Math.sin(prog * Math.PI * 2))
  return (
    <div className="an-player">
      <div className="an-player-stage">
        <svg viewBox="0 0 200 110">
          <ellipse cx="100" cy="96" rx={26 - bounce * 8} ry="5" fill="rgba(60,50,35,0.16)" />
          <circle cx="100" cy={78 - bounce * 44} r={20 - bounce * 2} fill="#e85d1f" />
          <circle cx="93" cy={71 - bounce * 44} r="4" fill="#fff" opacity="0.85" />
        </svg>
      </div>
      <div className="an-player-bar">
        <button onClick={() => setPlaying((p) => !p)}>{playing ? '❚❚' : '▶'}</button>
        <input
          type="range" min={0} max={1000} value={Math.round(prog * 1000)}
          onChange={(e) => { setPlaying(false); setProg(Number(e.target.value) / 1000) }}
        />
        {[0.5, 1, 2].map((sp) => (
          <button key={sp} className={speed === sp ? 'active' : ''} onClick={() => setSpeed(sp)}>
            {sp}×
          </button>
        ))}
      </div>
    </div>
  )
}

function CanvasDrag() {
  const ref = useRef<HTMLDivElement>(null)
  const [pos, setPos] = useState({ x: 36, y: 30 })
  const [snap, setSnap] = useState(false)
  const drag = useRef<{ dx: number; dy: number } | null>(null)
  const GRID = 44
  const move = (e: React.PointerEvent) => {
    if (!drag.current || !ref.current) return
    const r = ref.current.getBoundingClientRect()
    let x = e.clientX - r.left - drag.current.dx
    let y = e.clientY - r.top - drag.current.dy
    const sx = Math.round(x / GRID) * GRID
    const sy = Math.round(y / GRID) * GRID
    const hit = Math.abs(x - sx) < 9 || Math.abs(y - sy) < 9
    if (Math.abs(x - sx) < 9) x = sx
    if (Math.abs(y - sy) < 9) y = sy
    setSnap(hit)
    setPos({
      x: Math.max(0, Math.min(r.width - 54, x)),
      y: Math.max(0, Math.min(r.height - 54, y)),
    })
  }
  return (
    <div
      className="an-canvas"
      ref={ref}
      onPointerMove={move}
      onPointerUp={() => { drag.current = null; setSnap(false) }}
    >
      <div
        className={`an-canvas-shape${snap ? ' snap' : ''}`}
        style={{ left: pos.x, top: pos.y }}
        onPointerDown={(e) => {
          const r = (e.currentTarget as HTMLDivElement).getBoundingClientRect()
          drag.current = { dx: e.clientX - r.left, dy: e.clientY - r.top }
          ;(e.currentTarget as HTMLDivElement).setPointerCapture(e.pointerId)
        }}
      >
        拖我
      </div>
      <span className="an-canvas-hint">靠近网格线自动吸附</span>
    </div>
  )
}

function SpringFollow() {
  const [target, setTarget] = useState(50)
  const [val, setVal] = useState(50)
  const state = useRef({ x: 50, v: 0 })
  useEffect(() => {
    let raf = 0
    const tick = () => {
      const s = state.current
      const k = 120
      const c = 14
      const dt = 1 / 60
      const f = -k * (s.x - target) - c * s.v
      s.v += f * dt
      s.x += s.v * dt
      setVal(s.x)
      if (Math.abs(s.x - target) > 0.05 || Math.abs(s.v) > 0.05) raf = requestAnimationFrame(tick)
      else setVal(target)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [target])
  return (
    <div className="an-spring">
      <strong>{Math.round(val)}</strong>
      <div className="an-spring-track">
        <i style={{ left: `${Math.max(0, Math.min(100, val))}%` }} />
        <b style={{ left: `${target}%` }} />
      </div>
      <input type="range" min={0} max={100} value={target} onChange={(e) => setTarget(Number(e.target.value))} />
      <span>拖滑杆，圆点用弹簧追赶（会过冲）</span>
    </div>
  )
}

function DiagramDraw() {
  const [run, setRun] = useState(0)
  return (
    <div className="an-diagram-wrap">
      <svg className="an-diagram" key={run} viewBox="0 0 260 150">
        <path className="d1" d="M30 120 L130 30 L230 120 Z" fill="none" stroke="#1a1815" strokeWidth="2.5" strokeLinejoin="round" />
        <path className="d2" d="M130 30 L130 120" fill="none" stroke="#e85d1f" strokeWidth="2.5" strokeDasharray="5 5" />
        <circle className="d3" cx="130" cy="30" r="5" fill="#e85d1f" />
        <text className="d4" x="130" y="18" textAnchor="middle">顶点</text>
        <text className="d5" x="146" y="82">高</text>
        <text className="d6" x="130" y="142" textAnchor="middle">底边</text>
      </svg>
      <button className="demo-replay" onClick={() => setRun((r) => r + 1)}>重播讲解</button>
    </div>
  )
}

function TiltCard() {
  const [tilt, setTilt] = useState({ x: 0, y: 0 })
  const [flipped, setFlipped] = useState(false)
  return (
    <div
      className="an-tilt-wrap"
      onMouseMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        setTilt({
          x: ((e.clientY - r.top) / r.height - 0.5) * -24,
          y: ((e.clientX - r.left) / r.width - 0.5) * 24,
        })
      }}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      onClick={() => setFlipped((f) => !f)}
    >
      <div
        className="an-tilt"
        style={{ transform: `rotateX(${tilt.x}deg) rotateY(${tilt.y + (flipped ? 180 : 0)}deg)` }}
      >
        <div className="an-tilt-face front">
          <strong>Prompt UI</strong>
          <span>移动倾斜 · 点击翻面</span>
        </div>
        <div className="an-tilt-face back">
          <strong>197 个</strong>
          <span>参数决定手感</span>
        </div>
      </div>
    </div>
  )
}

function AgentTrace() {
  const steps = [
    { name: '读取仓库结构', time: '0.4s', state: 'done', detail: 'src/ 下 5 个文件' },
    { name: '搜索组件用法', time: '1.2s', state: 'done', detail: '命中 12 处引用' },
    { name: '生成新组件', time: '进行中', state: 'running', detail: '正在写 Demos.tsx…' },
    { name: '跑构建验收', time: '等待', state: 'wait', detail: 'npm run build' },
  ]
  const [open, setOpen] = useState(2)
  return (
    <div className="an-trace">
      {steps.map((st, i) => (
        <div key={st.name} className={`an-trace-row ${st.state}`}>
          <button onClick={() => setOpen(open === i ? -1 : i)}>
            <i className="an-trace-dot" />
            <span>{st.name}</span>
            <em>{st.time}</em>
          </button>
          {open === i && <p>{st.detail}</p>}
        </div>
      ))}
    </div>
  )
}

function AvatarStack() {
  const people = [
    { n: 'Tim', c: '#e8b48c' }, { n: '张老师', c: '#a8c69a' }, { n: 'Ran', c: '#9db8c9' },
    { n: '雪糕', c: '#d9a7b8' }, { n: 'Scot', c: '#c9b896' },
  ]
  return (
    <div className="af-avatars">
      {people.map((pp) => (
        <span key={pp.n} title={pp.n} style={{ background: pp.c }}>{pp.n[0]}</span>
      ))}
      <span className="more">+3</span>
    </div>
  )
}
function Breadcrumb() {
  const [cur, setCur] = useState(2)
  const path = ['首页', '组件库', '卡片', '头像堆叠']
  return (
    <nav className="af-crumb">
      {path.map((p, i) => (
        <span key={p}>
          {i > 0 && <i>/</i>}
          <button className={i === cur ? 'cur' : ''} onClick={() => setCur(i)}>{p}</button>
        </span>
      ))}
    </nav>
  )
}
function CodeBlock() {
  const [done, setDone] = useState(false)
  const code = 'const spring = { stiffness: 120,\n  damping: 14 }\nanimate(spring)'
  return (
    <div className="af-code">
      <div className="af-code-head">
        <span>TypeScript</span>
        <button onClick={() => { setDone(true); setTimeout(() => setDone(false), 1600) }}>
          {done ? '✓ 已复制' : '复制'}
        </button>
      </div>
      <pre>{code.split('\n').map((l, i) => <div key={i}><em>{i + 1}</em>{l}</div>)}</pre>
    </div>
  )
}
function ColorPicker() {
  const colors = ['#e85d1f', '#7fae7a', '#5b8db8', '#c9a227', '#b85b7a', '#1a1815', '#8a7f70', '#e8b48c']
  const [cur, setCur] = useState(colors[0])
  const [open, setOpen] = useState(false)
  return (
    <div className="af-color">
      <button className="af-color-btn" onClick={() => setOpen((o) => !o)}>
        <i style={{ background: cur }} />{cur}
      </button>
      {open && (
        <div className="af-color-pop">
          {colors.map((c) => (
            <button key={c} className={c === cur ? 'sel' : ''} style={{ background: c }}
              onClick={() => { setCur(c); setOpen(false) }} />
          ))}
        </div>
      )}
    </div>
  )
}
function CommentThread() {
  const [liked, setLiked] = useState(false)
  const [reply, setReply] = useState(false)
  return (
    <div className="af-comment">
      <div className="af-comment-main">
        <span className="af-ava" style={{ background: '#a8c69a' }}>张</span>
        <div>
          <strong>张老师</strong><em>2 小时前</em>
          <p>这个参数调得真好，复制过去一次就对了。</p>
          <div className="af-comment-acts">
            <button className={liked ? 'liked' : ''} onClick={() => setLiked((l) => !l)}>
              {liked ? '♥' : '♡'} {liked ? 13 : 12}
            </button>
            <button onClick={() => setReply((r) => !r)}>回复</button>
          </div>
        </div>
      </div>
      <div className="af-comment-reply">
        <span className="af-ava" style={{ background: '#e8b48c' }}>T</span>
        <div><strong>Tim</strong><p>护栏写死，AI 就不乱猜了。</p></div>
      </div>
      {reply && <input className="af-comment-input" placeholder="写下你的回复…" autoFocus />}
    </div>
  )
}
function DecisionInbox() {
  const items = [
    { q: '发布帖今晚发吗？', a: '今晚发', b: '明早发' },
    { q: '新组件先上哪批？', a: 'AI 批', b: '表单批' },
    { q: '录屏还是长截图？', a: '录屏', b: '长截图' },
  ]
  const [idx, setIdx] = useState(0)
  const [dir, setDir] = useState(0)
  const pick = (d: number) => {
    setDir(d)
    setTimeout(() => { setIdx((i) => i + 1); setDir(0) }, 320)
  }
  if (idx >= items.length)
    return (
      <div className="af-decision done">
        <strong>✓ 全部拍板</strong>
        <button onClick={() => setIdx(0)}>重新来</button>
      </div>
    )
  return (
    <div className="af-decision">
      <div className="af-decision-dots">
        {items.map((_, i) => <i key={i} className={i <= idx ? 'on' : ''} />)}
      </div>
      <div className="af-decision-card" style={{ transform: `translateX(${dir * 120}%) rotate(${dir * 6}deg)`, opacity: dir ? 0 : 1 }}>
        <p>{items[idx].q}</p>
        <div>
          <button onClick={() => pick(-1)}>{items[idx].a}</button>
          <button className="primary" onClick={() => pick(1)}>{items[idx].b}</button>
        </div>
      </div>
    </div>
  )
}
function EmailDraft() {
  const [state, setState] = useState<'draft' | 'sent'>('draft')
  if (state === 'sent')
    return (
      <div className="af-email sent">
        <strong>✓ 已发送</strong>
        <button onClick={() => setState('draft')}>再写一封</button>
      </div>
    )
  return (
    <div className="af-email">
      <p className="af-email-meta">收件人：雪糕战神 · 主题：AS 赠金怎么接</p>
      <textarea defaultValue="雪糕，Ultra 的 AI Studio 赠金我这边能领了。确认一下接法：是我把 key 录进你的台子，还是绑你的结算账号？" rows={3} />
      <div className="af-email-acts">
        <button className="ghost">丢弃</button>
        <button className="primary" onClick={() => setState('sent')}>确认发送</button>
      </div>
    </div>
  )
}
function FilterMenu() {
  const groups = [
    { name: '分类', opts: ['按钮', '卡片', '弹窗'] },
    { name: '难度', opts: ['入门', '进阶'] },
  ]
  const [sel, setSel] = useState<string[]>(['卡片'])
  const toggle = (o: string) =>
    setSel((s) => (s.includes(o) ? s.filter((x) => x !== o) : [...s, o]))
  return (
    <div className="af-filter">
      <div className="af-filter-chips">
        {sel.length === 0 && <span className="af-filter-none">未筛选</span>}
        {sel.map((o) => (
          <button key={o} onClick={() => toggle(o)}>{o} ✕</button>
        ))}
        {sel.length > 0 && <button className="clear" onClick={() => setSel([])}>清除全部</button>}
      </div>
      {groups.map((g) => (
        <div key={g.name} className="af-filter-group">
          <strong>{g.name}</strong>
          {g.opts.map((o) => (
            <label key={o}>
              <input type="checkbox" checked={sel.includes(o)} onChange={() => toggle(o)} />{o}
            </label>
          ))}
        </div>
      ))}
    </div>
  )
}
function HoverCard() {
  return (
    <p className="af-hovercard-text">
      这批组件参考了{' '}
      <span className="af-hovercard-trigger">
        affectUI
        <span className="af-hovercard">
          <strong>affectUI</strong>
          <span>给 Agent 界面准备的组件库，工具调用、轨迹、决策收件箱都在里面。</span>
          <em>50+ 组件 · MIT</em>
        </span>
      </span>{' '}
      的功能清单，全部按本站语言重做。
    </p>
  )
}
function NotifStack() {
  const [open, setOpen] = useState(false)
  const notes = ['量序额度开了，还剩 444', '发布帖草稿已备好', '绘本第 18 篇等发布']
  return (
    <div className={`af-notifs${open ? ' open' : ''}`} onClick={() => setOpen((o) => !o)}>
      {notes.map((n, i) => (
        <div key={n} className="af-notif" style={{ zIndex: notes.length - i }}>
          <i />{n}
        </div>
      ))}
      <span>{open ? '点击收起' : '点击展开'}</span>
    </div>
  )
}
function OtpInput() {
  const [vals, setVals] = useState(['', '', '', '', '', ''])
  const [err, setErr] = useState(false)
  const refs = useRef<(HTMLInputElement | null)[]>([])
  const set = (i: number, v: string) => {
    const digits = v.replace(/\D/g, '')
    if (digits.length > 1) {
      const next = [...vals]
      digits.slice(0, 6).split('').forEach((d, j) => { next[j] = d })
      setVals(next)
      refs.current[Math.min(5, digits.length)]?.focus()
      return
    }
    const next = [...vals]
    next[i] = digits
    setVals(next)
    setErr(false)
    if (digits && i < 5) refs.current[i + 1]?.focus()
    if (next.every(Boolean) && next.join('') !== '123456') {
      setErr(true)
      setTimeout(() => { setVals(['', '', '', '', '', '']); refs.current[0]?.focus() }, 650)
    }
  }
  return (
    <div className="af-otp-wrap">
      <div className={`af-otp${err ? ' err' : ''}`}>
        {vals.map((v, i) => (
          <input
            key={i} ref={(el) => { refs.current[i] = el }} value={v} inputMode="numeric"
            onChange={(e) => set(i, e.target.value)}
            onKeyDown={(e) => { if (e.key === 'Backspace' && !vals[i] && i > 0) refs.current[i - 1]?.focus() }}
          />
        ))}
      </div>
      <span>{err ? '验证码不对，再试一次' : '试试输入 123456，或粘贴整串'}</span>
    </div>
  )
}
function Pagination() {
  const [page, setPage] = useState(4)
  const total = 12
  const pages: (number | string)[] = [1, '…', page - 1, page, page + 1, '…', total]
    .filter((p, i, a) => typeof p !== 'number' || (p >= 1 && p <= total && a.indexOf(p) === i))
  return (
    <nav className="af-pages">
      <button disabled={page === 1} onClick={() => setPage(page - 1)}>‹</button>
      {pages.map((p, i) =>
        typeof p === 'number' ? (
          <button key={i} className={p === page ? 'cur' : ''} onClick={() => setPage(p)}>{p}</button>
        ) : (
          <span key={i}>…</span>
        ),
      )}
      <button disabled={page === total} onClick={() => setPage(page + 1)}>›</button>
    </nav>
  )
}

function ProfileMenu() {
  const [open, setOpen] = useState(true)
  return (
    <div className="af-profile">
      <button className="af-profile-ava" onClick={() => setOpen((o) => !o)}>T</button>
      {open && (
        <div className="af-profile-card">
          <div className="af-profile-head">
            <span className="af-ava" style={{ background: '#e8b48c' }}>T</span>
            <div><strong>Tim</strong><em>timliu92 · Pro</em></div>
          </div>
          <div className="af-profile-prog">
            <span>资料完善 80%</span>
            <i><b style={{ width: '80%' }} /></i>
          </div>
          {['我的组件', '收藏夹', '设置'].map((m) => (
            <button key={m} className="af-profile-item">{m}<span>›</span></button>
          ))}
          <button className="af-profile-item danger">退出登录</button>
        </div>
      )}
    </div>
  )
}
function ProgressTracker() {
  const tasks = ['创建第一个组件', '复制一条 Prompt', '分享给朋友', '发布到社区']
  const [done, setDone] = useState([true, true, false, false])
  const pct = Math.round((done.filter(Boolean).length / tasks.length) * 100)
  return (
    <div className="af-tracker">
      <div className="af-tracker-head">
        <strong>上手进度</strong><em>{pct}%</em>
      </div>
      <div className="af-tracker-bar"><i style={{ width: `${pct}%` }} /></div>
      {tasks.map((t, i) => (
        <button key={t} className={done[i] ? 'done' : ''} onClick={() =>
          setDone((d) => d.map((v, j) => (j === i ? !v : v)))}>
          <span className="af-tracker-check">{done[i] && '✓'}</span>{t}
        </button>
      ))}
      {pct === 100 && <p className="af-tracker-celebrate">🎉 全部完成，你出师了</p>}
    </div>
  )
}
function Rating() {
  const [val, setVal] = useState(4)
  const [hover, setHover] = useState(0)
  const words = ['', '不太行', '一般', '还不错', '很好用', '神器']
  const show = hover || val
  return (
    <div className="af-rating">
      <div onMouseLeave={() => setHover(0)}>
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} className={n <= show ? 'on' : ''}
            onMouseEnter={() => setHover(n)} onClick={() => setVal(n)}>★</button>
        ))}
      </div>
      <span>{words[show]}</span>
    </div>
  )
}
function ReactionBar() {
  const [liked, setLiked] = useState(false)
  const [shared, setShared] = useState(false)
  return (
    <div className="af-reactions">
      <button className={liked ? 'liked' : ''} onClick={() => setLiked((l) => !l)}>
        {liked ? '♥' : '♡'} {liked ? 158 : 128}
      </button>
      <button>💬 24</button>
      <button>↻ 36</button>
      <button onClick={() => { setShared(true); setTimeout(() => setShared(false), 1600) }}>
        {shared ? '✓ 已复制' : '↗ 分享'}
      </button>
    </div>
  )
}
function SmartRec() {
  const opts = [
    { text: '今晚 21:00 发发布帖，配「怎么用」滚动录屏', conf: 86 },
    { text: '明早 8:00 发，配长截图', conf: 64 },
  ]
  const [idx, setIdx] = useState(0)
  const [state, setState] = useState<'idle' | 'accepted'>('idle')
  if (state === 'accepted')
    return (
      <div className="af-rec accepted">
        <strong>✓ 已采纳</strong>
        <button onClick={() => setState('idle')}>撤销</button>
      </div>
    )
  return (
    <div className="af-rec" key={idx}>
      <span className="af-rec-tag">AI 建议</span>
      <p>{opts[idx].text}</p>
      <div className="af-rec-conf">
        <span>置信度 {opts[idx].conf}%</span>
        <i><b style={{ width: `${opts[idx].conf}%` }} /></i>
      </div>
      <div className="af-rec-acts">
        <button onClick={() => setIdx((idx + 1) % opts.length)}>换一个</button>
        <button className="primary" onClick={() => setState('accepted')}>采纳</button>
      </div>
    </div>
  )
}
function TagInput() {
  const [tags, setTags] = useState(['按钮', '动效'])
  const [text, setText] = useState('')
  const [shake, setShake] = useState(false)
  const add = () => {
    const v = text.trim()
    if (!v) return
    if (tags.includes(v)) {
      setShake(true)
      setTimeout(() => setShake(false), 400)
      return
    }
    setTags([...tags, v])
    setText('')
  }
  return (
    <div className={`af-tags${shake ? ' shake' : ''}`}>
      {tags.map((t) => (
        <span key={t}>{t}<button onClick={() => setTags(tags.filter((x) => x !== t))}>✕</button></span>
      ))}
      <input
        value={text} placeholder="输入后回车"
        onChange={(e) => setText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); add() }
          if (e.key === 'Backspace' && !text) setTags(tags.slice(0, -1))
        }}
      />
    </div>
  )
}
function ThinkingLoader() {
  const words = ['思考中', '查资料中', '组织语言中', '马上就好']
  const [i, setI] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % words.length), 1800)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="af-thinking">
      <span className="af-thinking-dots"><i /><i /><i /></span>
      <span key={i} className="af-thinking-word">{words[i]}…</span>
    </div>
  )
}
function TimePicker() {
  const [h, setH] = useState(21)
  const [m, setM] = useState(0)
  const col = (val: number, set: (n: number) => void, max: number, step = 1) => (
    <div className="af-time-col">
      <button onClick={() => set((val - step + max) % max)}>▲</button>
      <strong>{String(val).padStart(2, '0')}</strong>
      <button onClick={() => set((val + step) % max)}>▼</button>
    </div>
  )
  return (
    <div className="af-time">
      {col(h, setH, 24)}
      <span className="af-time-colon">:</span>
      {col(m, setM, 60, 5)}
      <em>{String(h).padStart(2, '0')}:{String(m).padStart(2, '0')}</em>
    </div>
  )
}
function TipsPanel() {
  const tips = [
    { t: '参数写死，AI 不猜手感', a: '看示例' },
    { t: '护栏防翻车：失败别假装成功', a: '去设置' },
    { t: '反馈要快，100ms 内有反应', a: '测一下' },
    { t: '每批组件就是一篇集合帖', a: '写草稿' },
  ]
  const [gone, setGone] = useState<number[]>([])
  const left = tips.filter((_, i) => !gone.includes(i))
  if (!left.length) return <p className="af-tips-empty">技巧都看完了 ✓</p>
  return (
    <div className="af-tips">
      {tips.map((tip, i) =>
        gone.includes(i) ? null : (
          <div key={tip.t} className="af-tip" style={{ animationDelay: `${i * 60}ms` }}>
            <button className="af-tip-x" onClick={() => setGone([...gone, i])}>✕</button>
            <p>{tip.t}</p>
            <button className="af-tip-act">{tip.a} →</button>
          </div>
        ),
      )}
    </div>
  )
}
function TooltipDemo() {
  return (
    <div className="af-tooltips">
      {['复制 Prompt', '收藏', '分享'].map((t) => (
        <span key={t} className="af-tooltip-wrap">
          <button>{t === '复制 Prompt' ? '⧉' : t === '收藏' ? '☆' : '↗'}</button>
          <span className="af-tooltip">{t}</span>
        </span>
      ))}
    </div>
  )
}
function TreeView() {
  const [open, setOpen] = useState({ src: true, comp: true, docs: false })
  const [sel, setSel] = useState('Demos.tsx')
  const row = (label: string, depth: number, isDir = false, key?: keyof typeof open) => (
    <button
      key={label}
      className={`af-tree-row${sel === label ? ' sel' : ''}`}
      style={{ paddingLeft: 12 + depth * 20 }}
      onClick={() => (isDir && key ? setOpen({ ...open, [key]: !open[key] }) : setSel(label))}
    >
      <span className="af-tree-arrow">{isDir ? (key && open[key] ? '▾' : '▸') : ''}</span>
      {isDir ? '📁' : '📄'} {label}
    </button>
  )
  return (
    <div className="af-tree">
      {row('src', 0, true, 'src')}
      {open.src && row('App.tsx', 1)}
      {open.src && row('components', 1, true, 'comp')}
      {open.src && open.comp && row('Demos.tsx', 2)}
      {open.src && open.comp && row('styles.css', 2)}
      {row('docs', 0, true, 'docs')}
      {open.docs && row('design-principles.md', 1)}
      {row('README.md', 0)}
    </div>
  )
}
function ChangeSummary() {
  const groups = [
    { name: '新增', cls: 'add', items: ['粘性滚动叙事', 'Agent 运行轨迹'] },
    { name: '修改', cls: 'mod', items: ['跑马灯精选 24 个'] },
    { name: '删除', cls: 'del', items: ['首页文字跑马灯分隔带'] },
  ]
  return (
    <div className="af-changes">
      <strong>上次以来变了什么</strong>
      {groups.map((g, i) => (
        <div key={g.name} className="af-change-group" style={{ animationDelay: `${i * 70}ms` }}>
          <span className={`af-change-badge ${g.cls}`}>{g.name} {g.items.length}</span>
          {g.items.map((it) => <p key={it}>{it}</p>)}
        </div>
      ))}
    </div>
  )
}

function LogoMarquee() {
  const logos = ['Claude Code', 'Codex', 'Cursor', 'Vercel', 'GitHub', 'Figma', 'Notion', 'Linear']
  return (
    <div className="af-logos">
      <div className="af-logos-track">
        {[...logos, ...logos].map((l, i) => <span key={i}>{l}</span>)}
      </div>
    </div>
  )
}
function TestimonialWall() {
  const quotes = [
    { n: '阿哲', t: '复制 Prompt 过去，开关一次就弹对了。', s: 5 },
    { n: 'Mia', t: '参数写死之后，AI 再也不乱猜手感。', s: 5 },
    { n: '老陈', t: '护栏那句失败别假装成功，救了我两次。', s: 4 },
    { n: '小鹿', t: '组件能在线点，挑起来特别快。', s: 5 },
  ]
  return (
    <div className="af-quotes">
      {quotes.map((q, i) => (
        <div key={q.n} className="af-quote" style={{ animationDelay: `${i * 80}ms` }}>
          <div className="af-quote-stars">{'★'.repeat(q.s)}{'☆'.repeat(5 - q.s)}</div>
          <p>{q.t}</p>
          <strong>{q.n}</strong>
        </div>
      ))}
    </div>
  )
}
function NumberTicker() {
  const [val, setVal] = useState(197)
  const digits = String(val).padStart(3, '0').split('')
  return (
    <div className="af-ticker-wrap">
      <div className="af-ticker">
        {digits.map((dgt, i) => (
          <span key={i} className="af-ticker-digit">
            <span style={{ transform: `translateY(-${Number(dgt) * 10}%)` }}>
              {[0,1,2,3,4,5,6,7,8,9].map((n) => <i key={n}>{n}</i>)}
            </span>
          </span>
        ))}
        <em>个组件</em>
      </div>
      <button className="demo-replay" onClick={() => setVal((v) => v + 8)}>再加一批 +8</button>
    </div>
  )
}
function TextReveal() {
  const [run, setRun] = useState(0)
  const words = ['好看的', '组件，', '复制', 'Prompt', '就能用。']
  return (
    <div className="af-textreveal-wrap">
      <p className="af-textreveal" key={run}>
        {words.map((w, i) => (
          <span key={i} className={i === 3 ? 'hot' : ''} style={{ animationDelay: `${i * 90}ms` }}>{w}</span>
        ))}
      </p>
      <button className="demo-replay" onClick={() => setRun((r) => r + 1)}>重播</button>
    </div>
  )
}
function GridBg() {
  return (
    <div className="af-gridbg">
      <strong>内容浮在网格上</strong>
      <span>细线缓慢漂移，边缘渐隐</span>
    </div>
  )
}
function KbdDemo() {
  const [pressed, setPressed] = useState('')
  useEffect(() => {
    const down = (e: KeyboardEvent) => setPressed(e.key.toLowerCase())
    const up = () => setPressed('')
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
    }
  }, [])
  const keys = [
    { label: '⌘', key: 'meta' },
    { label: 'K', key: 'k' },
  ]
  return (
    <div className="af-kbd-wrap">
      <div className="af-kbd">
        {keys.map((k, i) => (
          <span key={k.label}>
            {i > 0 && <i>+</i>}
            <kbd className={pressed === k.key ? 'pressed' : ''}>{k.label}</kbd>
          </span>
        ))}
      </div>
      <span>真的按一下 ⌘ K 试试</span>
    </div>
  )
}
function NumberInput() {
  const [val, setVal] = useState(3)
  const [pop, setPop] = useState(0)
  const step = (d: number) => {
    setVal((v) => Math.max(0, Math.min(10, v + d)))
    setPop((p) => p + 1)
  }
  return (
    <div className="af-stepper">
      <button disabled={val === 0} onClick={() => step(-1)}>−</button>
      <strong key={pop}>{val}</strong>
      <button disabled={val === 10} onClick={() => step(1)}>+</button>
    </div>
  )
}
function MsgActions() {
  const [copied, setCopied] = useState(false)
  const [vote, setVote] = useState<'' | 'up' | 'down'>('')
  return (
    <div className="af-msg">
      <p>弹性开关的参数是：拉长 1.3 倍，轨道颜色 280ms 渐变，松手弹簧回弹。</p>
      <div className="af-msg-acts">
        <button onClick={() => { setCopied(true); setTimeout(() => setCopied(false), 1600) }}>
          {copied ? '✓' : '⧉'}
        </button>
        <button className={vote === 'up' ? 'on' : ''} onClick={() => setVote(vote === 'up' ? '' : 'up')}>👍</button>
        <button className={vote === 'down' ? 'on' : ''} onClick={() => setVote(vote === 'down' ? '' : 'down')}>👎</button>
        <button>↻</button>
      </div>
    </div>
  )
}


const BA_CASES = [
  {
    title: '首屏文案精简对比',
    before: '本产品是一款面向广大设计师与产品团队用户的一站式产品素材以及设计管理工具，涵盖素材管理、设计风格提炼、原型设计和需求文档编写等诸多功能模块，致力于为用户提供全方位的服务体验。',
    after: '一站式产品素材和设计管理工具：素材管理 → 设计风格提炼 → 原型和需求文档编写。',
  },
  {
    title: '按钮文案对比',
    before: '点击此处以提交您当前所填写的全部表单信息并完成后续流程',
    after: '提交',
  },
  {
    title: '空状态文案对比',
    before: '当前暂无任何相关数据记录，请您在完成相关操作之后再返回本页面进行查看。',
    after: '还没有数据，先创建一个吧。',
  },
]
function BeforeAfter() {
  const [idx, setIdx] = useState(0)
  const [after, setAfter] = useState(true)
  const c = BA_CASES[idx]
  const move = (dir: number) => setIdx((idx + dir + BA_CASES.length) % BA_CASES.length)
  return (
    <div className="ba-wrap">
      <button className="ba-arrow" onClick={() => move(-1)} aria-label="上一个案例">‹</button>
      <div className="ba-card">
        <div className="ba-head">
          <strong>{c.title}</strong>
          <div className="ba-seg">
            <button className={!after ? 'on' : ''} onClick={() => setAfter(false)}>优化前</button>
            <button className={after ? 'on' : ''} onClick={() => setAfter(true)}>优化后</button>
          </div>
        </div>
        <p className="ba-body" key={`${idx}-${after}`}>{after ? c.after : c.before}</p>
        <div className="ba-dots">
          {BA_CASES.map((_, i) => <i key={i} className={i === idx ? 'on' : ''} />)}
        </div>
      </div>
      <button className="ba-arrow" onClick={() => move(1)} aria-label="下一个案例">›</button>
    </div>
  )
}


function ChangelogCard() {
  const rows = [
    { date: '2026-12-15', ver: 'v1.0.4', title: '新增 8 套官网动态风格与实时更新', items: ['网页、小程序、APP 三端示例全面支持卡片微动效', '支持实时自动检测更新并在顶栏一键升级'] },
    { date: '2026-12-08', ver: 'v1.0.3', title: '组件库扩到 116 个', items: ['新增 AI / 落地页 / 数据三个分类', '首屏视差分层，卡片可 3D 倾斜'] },
  ]
  return (
    <div className="clc-wrap">
      {rows.map((r) => (
        <div className="clc-row" key={r.ver}>
          <span className="clc-date">{r.date}</span>
          <div>
            <div className="clc-head"><code>{r.ver}</code><strong>{r.title}</strong></div>
            <ul>{r.items.map((i) => <li key={i}>{i}</li>)}</ul>
          </div>
        </div>
      ))}
    </div>
  )
}
function Dock() {
  const [on, setOn] = useState(0)
  const items = ['改文字', '换风格', '导出 HTML']
  return (
    <div className="dock-stage">
      <div className="dock">
        {items.map((t, i) => (
          <button key={t} className={on === i ? 'on' : ''} onClick={() => setOn(i)}>{t}</button>
        ))}
        <i />
        <button className="dock-main">推到飞书</button>
      </div>
    </div>
  )
}
function ContextChips() {
  const [chips, setChips] = useState([
    { name: 'Linear 极光官网.md', color: '#5b8db8' },
    { name: '需求模板.md', color: '#7fae7a' },
    { name: '品牌色板.json', color: '#e85d1f' },
  ])
  const pool = ['竞品截图.png', '用户访谈.txt', '定价表.csv']
  const add = () => {
    const next = pool.find((n) => !chips.some((c) => c.name === n))
    if (next) setChips([...chips, { name: next, color: '#b85b7a' }])
  }
  return (
    <div className="cc-box">
      <div className="cc-row">
        {chips.map((c) => (
          <span className="cc-chip" key={c.name}>
            <i style={{ background: c.color }} />{c.name}
            <button onClick={() => setChips(chips.filter((x) => x.name !== c.name))} aria-label="移除">×</button>
          </span>
        ))}
        <button className="cc-add" onClick={add}>+ 添加上下文</button>
      </div>
      <p className="cc-ph">基于以上参考，帮我生成首页和定价区原型…</p>
    </div>
  )
}
function ThinkingFold() {
  const [open, setOpen] = useState(true)
  return (
    <div className="tf-card">
      <button className="tf-head" onClick={() => setOpen(!open)}>
        <i /><span>已完成深度思考 · 用时 3.4 秒</span><em>{open ? '收起' : '展开'}</em>
      </button>
      <div className={`tf-body${open ? ' open' : ''}`}>
        <ol>
          <li>读取当前风格卡 DESIGN.md 与原页面源码</li>
          <li>校验色值对比度（全部达到 WCAG AA 标准）</li>
          <li>按单文件 HTML 约束组装可点击交互原型</li>
        </ol>
      </div>
    </div>
  )
}
function FilterBar() {
  const [on, setOn] = useState(0)
  const [q, setQ] = useState('')
  const tabs = ['全部 24', '网页', '小程序', 'APP']
  return (
    <div className="fb-bar">
      <div className="fb-seg">
        {tabs.map((t, i) => (
          <button key={t} className={on === i ? 'on' : ''} onClick={() => setOn(i)}>{t}</button>
        ))}
      </div>
      <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="搜索…" />
      <button className="fb-new">新建</button>
    </div>
  )
}
function Bento() {
  return (
    <div className="bento">
      <div className="bento-big">
        <span>核心能力</span>
        <strong>本地唯一真相</strong>
        <p>风格卡、原型和文档全都是本地标准文件，任意 Agent 可直接读写。</p>
        <code>~/Documents/styles/ · prototypes/</code>
      </div>
      <div className="bento-col">
        <div className="bento-small">
          <strong className="bento-num">158 个</strong>
          <p>十个分类的组件，参数与 Prompt 齐全</p>
        </div>
        <div className="bento-small">
          <strong>所见即改字</strong>
          <p>点预览里的文字直接改并写回源码</p>
        </div>
      </div>
    </div>
  )
}


function PricingCards() {
  const plans = [
    { name: '个人', price: '免费', unit: '', feats: ['3 个项目', '基础风格卡', '社区支持'], cta: '开始使用', hot: false },
    { name: '专业', price: '¥39', unit: '/月', feats: ['无限项目', '全部风格卡', '优先支持'], cta: '免费试用 14 天', hot: true },
    { name: '团队', price: '¥99', unit: '/人', feats: ['共享风格库', '权限管理', '专属顾问'], cta: '联系销售', hot: false },
  ]
  return (
    <div className="pc-row">
      {plans.map((pl) => (
        <div className={`pc-card${pl.hot ? ' hot' : ''}`} key={pl.name}>
          {pl.hot && <span className="pc-badge">最受欢迎</span>}
          <span className="pc-name">{pl.name}</span>
          <div className="pc-price">{pl.price}<small>{pl.unit}</small></div>
          <ul>{pl.feats.map((f) => <li key={f}>{f}</li>)}</ul>
          <button className={pl.hot ? 'pc-cta hot' : 'pc-cta'}>{pl.cta}</button>
        </div>
      ))}
    </div>
  )
}
function KpiCards() {
  const kpis = [
    { name: '销售额', val: '¥86.2万', trend: '↑ 12.4% 环比', cls: 'up' },
    { name: '订单数', val: '3,902', trend: '↑ 5.1% 环比', cls: 'up' },
    { name: '转化率', val: '4.8%', trend: '↓ 0.6% 环比', cls: 'down' },
    { name: '客单价', val: '¥216', trend: '持平', cls: 'flat' },
  ]
  return (
    <div className="kpi-row">
      {kpis.map((k) => (
        <div className="kpi-card" key={k.name}>
          <span>{k.name}</span>
          <strong>{k.val}</strong>
          <em className={k.cls}>{k.trend}</em>
        </div>
      ))}
    </div>
  )
}
function UndoBar() {
  const [state, setState] = useState<'idle' | 'gone' | 'back'>('idle')
  return (
    <div className="undo-stage">
      {state !== 'gone' ? (
        <div className="undo-item">
          <span>会员中心原型</span>
          <button onClick={() => setState('gone')}>删除</button>
        </div>
      ) : (
        <div className="undo-bar">
          <i /><span>已移到废纸篓「会员中心原型」</span>
          <button onClick={() => setState('back')}>撤销</button>
        </div>
      )}
      {state === 'back' && <p className="undo-note">已恢复</p>}
    </div>
  )
}
function AgentSteps() {
  const [confirmed, setConfirmed] = useState(false)
  const steps = [
    { text: '读取 CRM 中本周的 126 条订单', st: 'done' },
    { text: '按区域汇总并生成 3 张图表', st: 'done' },
    { text: confirmed ? '撰写周报正文' : '撰写周报正文', st: confirmed ? 'done' : 'doing' },
    { text: '发送给销售团队 12 人', st: confirmed ? 'doing' : 'todo' },
  ]
  return (
    <div className="as-card">
      <strong>正在整理本周销售周报</strong>
      <ul>
        {steps.map((s) => (
          <li key={s.text} className={s.st}>
            <i>{s.st === 'done' ? '✓' : ''}</i>{s.text}
            {s.st === 'doing' && <em>进行中</em>}
          </li>
        ))}
      </ul>
      {!confirmed ? (
        <div className="as-confirm">
          <span>下一步会发送邮件给 12 人，是否继续？</span>
          <button className="as-ghost">先预览</button>
          <button className="as-main" onClick={() => setConfirmed(true)}>确认发送</button>
        </div>
      ) : (
        <div className="as-confirm done"><span>已确认，正在发送…</span></div>
      )}
    </div>
  )
}
function AiResult() {
  const [fb, setFb] = useState('')
  return (
    <div className="ar-card">
      <div className="ar-head"><i>AI</i><span>AI 助手 · 用时 3 秒</span></div>
      <p>根据上季度数据，复购率下降主要来自新客，30 天内二次购买的比例从 18% 降到 12%。建议优先优化首单后的召回节奏。</p>
      <div className="ar-refs">
        <button>[1] 季度经营报表</button>
        <button>[2] 用户分群数据</button>
      </div>
      <div className="ar-foot">
        <button>重新生成</button>
        <button>复制</button>
        <button className={fb === 'up' ? 'on' : ''} onClick={() => setFb('up')}>有用</button>
        <button className={fb === 'down' ? 'on' : ''} onClick={() => setFb('down')}>没用</button>
        <span>内容由 AI 生成，请核对关键数据</span>
      </div>
    </div>
  )
}
function AiInput() {
  const [text, setText] = useState('')
  const examples = ['生成登录注册流程', '做一个数据看板', '把这张截图变成页面']
  return (
    <div className="ai-wrap">
      <div className="ai-box">
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="描述你想要的页面，比如：一个会员中心，展示等级、积分和权益"
          rows={2}
        />
        <div className="ai-bar">
          <button className="ai-attach">+ 添加附件</button>
          <span className="ai-file">需求文档.pdf</span>
          <span className="ai-model">模型：标准</span>
          <button className="ai-send" aria-label="发送">↑</button>
        </div>
      </div>
      <div className="ai-examples">
        {examples.map((e) => (
          <button key={e} onClick={() => setText(e)}>{e}</button>
        ))}
      </div>
    </div>
  )
}


function UploadQueue() {
  const [pct, setPct] = useState(68)
  const [failed, setFailed] = useState(true)
  return (
    <div className="uq-wrap">
      <button className="uq-drop" onClick={() => setPct(Math.min(100, pct + 16))}>
        <span className="uq-icon">↑</span>
        <strong>拖入截图或 HTML 文件</strong>
        <small>也可以直接粘贴截图（点这里模拟上传）</small>
      </button>
      <div className="uq-row">
        <i className="uq-thumb" />
        <div className="uq-main">
          <div className="uq-line"><span>首页截图.png</span><em>{pct >= 100 ? '已完成' : `${pct}%`}</em></div>
          <div className="uq-bar"><i style={{ width: `${pct}%` }} /></div>
        </div>
      </div>
      <div className="uq-row">
        <i className="uq-thumb err" />
        <div className="uq-main">
          <div className="uq-line"><span>landing.html</span>
            {failed
              ? <button className="uq-retry" onClick={() => setFailed(false)}>重试</button>
              : <em className="ok">已完成</em>}
          </div>
          {failed && <p className="uq-err">上传失败，网络中断</p>}
        </div>
      </div>
    </div>
  )
}
function OrderConfirm() {
  const [paid, setPaid] = useState(false)
  return (
    <div className="oc-card">
      <div className="oc-item">
        <i className="oc-icon">Pro</i>
        <div><strong>Pro 买断版</strong><small>永久使用 · 后续版本免费更新</small></div>
        <span>¥99</span>
      </div>
      <div className="oc-line"><span>早鸟优惠</span><em>-¥50</em></div>
      <div className="oc-line total"><span>合计</span><strong>¥49</strong></div>
      <div className="oc-pay"><i />微信支付<button>更换</button></div>
      <button className="oc-btn" onClick={() => setPaid(true)}>{paid ? '支付成功 ✓' : '确认支付 ¥49'}</button>
    </div>
  )
}
function HeroCta() {
  return (
    <div className="hc-wrap">
      <h4>十分钟画出能点的原型</h4>
      <p>选一张风格卡，写一段需求，交给 Agent 就能生成高保真可交互页面。</p>
      <div className="hc-btns">
        <button className="hc-main">免费开始创建</button>
        <button className="hc-ghost">看 2 分钟演示</button>
      </div>
      <small>无需注册 · 本地运行 · 数据不上传</small>
    </div>
  )
}
function MiniPlayer() {
  const [playing, setPlaying] = useState(true)
  const [pct, setPct] = useState(38)
  return (
    <div className="mp-bar">
      <i className="mp-cover" />
      <div className="mp-meta"><strong>产品设计的一百个细节</strong><small>第 12 期 · 空格</small></div>
      <button onClick={() => { setPlaying(!playing); setPct(Math.min(100, pct + 6)) }} aria-label="暂停">{playing ? '❚❚' : '▶'}</button>
      <button aria-label="下一首">⏭</button>
      <div className="mp-progress"><i style={{ width: `${pct}%` }} /></div>
    </div>
  )
}
function Onboarding() {
  const pages = [
    { title: '挑一套风格', desc: '原型会照着它的配色、字体和组件来画。', hue: '#fdf0e7' },
    { title: '写一段需求', desc: '像说话一样描述页面，Agent 负责落地。', hue: '#eef4ee' },
    { title: '点着改细节', desc: '点预览里的文字直接改，写回源码。', hue: '#eef2f7' },
  ]
  const [idx, setIdx] = useState(0)
  const page = pages[idx]
  return (
    <div className="ob-phone">
      <button className="ob-skip" onClick={() => setIdx(2)}>跳过</button>
      <div className="ob-art" style={{ background: page.hue }} key={idx}>
        <i className="ob-card back" /><i className="ob-card front" />
      </div>
      <strong>{page.title}</strong>
      <p>{page.desc}</p>
      <div className="ba-dots">
        {pages.map((_, i) => <i key={i} className={i === idx ? 'on' : ''} />)}
      </div>
      <button className="ob-next" onClick={() => setIdx(Math.min(2, idx + 1))}>
        {idx === 2 ? '开始使用' : '下一步'}
      </button>
    </div>
  )
}
function SplitCompare() {
  const [pos, setPos] = useState(52)
  const ref = useRef<HTMLDivElement>(null)
  const move = (clientX: number) => {
    const r = ref.current?.getBoundingClientRect()
    if (!r) return
    setPos(Math.max(6, Math.min(94, ((clientX - r.left) / r.width) * 100)))
  }
  return (
    <div
      className="sc-wrap" ref={ref}
      onPointerDown={(e) => { (e.target as HTMLElement).setPointerCapture(e.pointerId); move(e.clientX) }}
      onPointerMove={(e) => { if (e.buttons) move(e.clientX) }}
    >
      <div className="sc-side light">
        <span className="sc-tag">改版前 · 浅色经典</span>
        <div className="sc-metric"><small>转化率</small><strong>11.2%</strong></div>
      </div>
      <div className="sc-side dark" style={{ clipPath: `inset(0 0 0 ${pos}%)` }}>
        <span className="sc-tag">改版后 · 暗夜聚焦</span>
        <div className="sc-metric"><small>平均停留</small><strong>4m 26s</strong></div>
      </div>
      <div className="sc-handle" style={{ left: `${pos}%` }}><i>‹›</i></div>
    </div>
  )
}
function Pipeline() {
  return (
    <div className="pl-card">
      <div className="pl-head">
        <strong>发布流水线 · <code>main@84f2c1</code></strong>
        <span>进行中 2/3</span>
      </div>
      <div className="pl-step done"><i>✓</i>编译与静态规范检查<em>1.4s</em></div>
      <div className="pl-step doing">
        <div className="pl-step-line"><i />同步静态资源至边缘节点<em>2.8s</em></div>
        <pre>{'→ Uploading 12 objects to R2\n→ Invalidating edge cache…'}</pre>
      </div>
      <div className="pl-step todo"><i />线上健康检查与通知<em>待执行</em></div>
    </div>
  )
}
function MegaMenu() {
  const [open, setOpen] = useState(true)
  const items = [
    { icon: '⬡', title: '风格提炼引擎', desc: '网页和截图一键转成 DESIGN.md' },
    { icon: '▣', title: '可点击原型画布', desc: '点预览里的字直接改并写回源码' },
    { icon: '▤', title: 'PRD 一键推飞书', desc: '对照原型和模板自动成稿' },
  ]
  return (
    <div className="mm-wrap">
      <div className="mm-nav">
        <strong><i className="mm-logo" />PromptUI</strong>
        <button className={open ? 'on' : ''} onClick={() => setOpen(!open)}>产品 {open ? '⌃' : '⌄'}</button>
        <button>风格库</button>
        <button>定价</button>
        <span className="mm-kbd">⌘K</span>
        <button className="mm-main">免费开始</button>
      </div>
      {open && (
        <div className="mm-panel">
          <div className="mm-list">
            {items.map((it) => (
              <button key={it.title}>
                <i>{it.icon}</i>
                <span><strong>{it.title}</strong><small>{it.desc}</small></span>
                <em>→</em>
              </button>
            ))}
          </div>
          <div className="mm-side">
            <span className="mm-new">NEW · v2.0</span>
            <div className="mm-thumb"><i /><i /></div>
            <strong>新增液态玻璃动效库</strong>
            <small>60fps 微交互即复制即用</small>
            <a>查看更新日志 →</a>
          </div>
        </div>
      )}
    </div>
  )
}

function DampedDial() {
  const [v, setV] = useState(42)
  return (
    <div className="mo-dial">
      <strong>{v}</strong>
      <div className="mo-ticks">
        {Array.from({ length: 21 }).map((_, i) => (
          <i key={i} className={i * 5 <= v ? 'on' : ''} style={{ height: i % 5 === 0 ? 26 : 15 }} />
        ))}
      </div>
      <input type="range" min={0} max={100} step={5} value={v} onChange={(e) => setV(+e.target.value)} />
    </div>
  )
}
function StrikeCheck() {
  const [done, setDone] = useState([true, false, false])
  const labels = ['整理需求文档', '生成首页原型', '推到飞书']
  return (
    <div className="mo-list">
      {labels.map((t, i) => (
        <button key={t} className={done[i] ? 'done' : ''} onClick={() => setDone(done.map((d, j) => (j === i ? !d : d)))}>
          <i>{done[i] ? '✓' : ''}</i><span>{t}</span>
        </button>
      ))}
    </div>
  )
}
function TicketPop() {
  const [open, setOpen] = useState(false)
  return (
    <div className="mo-ticket-wrap">
      <button className="demo-replay" onClick={() => setOpen(!open)}>{open ? '收起票券' : '领取优惠券'}</button>
      <div className={`mo-ticket${open ? ' open' : ''}`}>
        <div><strong>¥50</strong><small>满 199 可用</small></div>
        <i />
        <span>新人专享券<br /><small>有效期至 12 月 31 日</small></span>
      </div>
    </div>
  )
}
function PullRefresh() {
  const [state, setState] = useState(0)
  const run = () => { setState(1); setTimeout(() => setState(2), 1100); setTimeout(() => setState(0), 2400) }
  return (
    <div className="mo-pull">
      <div className={`mo-pull-head s${state}`}>{state === 1 ? '◌ 刷新中…' : state === 2 ? '✓ 已更新' : '↓ 下拉刷新（点我）'}</div>
      <button className="mo-pull-body" onClick={run}>
        <span>最新动态一</span><span>最新动态二</span><span>最新动态三</span>
      </button>
    </div>
  )
}
function DynamicIsland() {
  const [open, setOpen] = useState(false)
  return (
    <button className={`mo-island${open ? ' open' : ''}`} onClick={() => setOpen(!open)}>
      {open ? <><i className="mo-island-cover" /><span>产品设计的一百个细节</span><em>❚❚</em></> : <><i className="mo-dot" /><span>播放中</span></>}
    </button>
  )
}
function BlurText() {
  const [k, setK] = useState(0)
  const words = '好看的组件 复制就能用'.split(' ')
  return (
    <div className="mo-center">
      <h4 className="mo-blur" key={k}>
        {words.map((w, i) => <span key={i} style={{ animationDelay: `${i * 160}ms` }}>{w}</span>)}
      </h4>
      <button className="demo-replay" onClick={() => setK(k + 1)}>重播</button>
    </div>
  )
}
function CardStack() {
  const [idx, setIdx] = useState(0)
  const cards = ['风格卡 A', '风格卡 B', '风格卡 C']
  return (
    <div className="mo-stack" onClick={() => setIdx((idx + 1) % 3)}>
      {cards.map((c, i) => {
        const depth = (i - idx + 3) % 3
        return <div key={c} className="mo-stack-card" style={{ transform: `translateY(${depth * 10}px) scale(${1 - depth * 0.05})`, zIndex: 3 - depth, opacity: 1 - depth * 0.25 }}>{c}<small>点我换下一张</small></div>
      })}
    </div>
  )
}
function CardFan() {
  return (
    <div className="mo-fan">
      {['#f3e3d3', '#fdf0e7', '#eef4ee', '#eef2f7', '#f7f5f1'].map((c, i) => (
        <i key={i} style={{ background: c, ['--r' as string]: `${(i - 2) * 7}deg`, ['--x' as string]: `${(i - 2) * 34}px` }} />
      ))}
    </div>
  )
}
function Confetti() {
  const [k, setK] = useState(0)
  const pieces = Array.from({ length: 48 }).map((_, i) => ({
    x: (Math.sin(i * 12.9898) * 43758.5453 % 1) * 260,
    d: (i % 10) * 0.05,
    c: ['#e85d1f', '#f0a35e', '#4c9a52', '#5b8db8', '#d6455a'][i % 5],
    r: (i * 47) % 360,
  }))
  return (
    <div className="mo-center mo-confetti-wrap">
      {k > 0 && <div className="mo-confetti" key={k}>{pieces.map((p, i) => (
        <i key={i} style={{ background: p.c, ['--x' as string]: `${p.x}px`, animationDelay: `${p.d}s`, transform: `rotate(${p.r}deg)` }} />
      ))}</div>}
      <button className="hc-main" onClick={() => setK(k + 1)}>达成目标 🎉</button>
    </div>
  )
}
function DockWave() {
  const [hover, setHover] = useState(-1)
  const icons = ['⬡', '▣', '▤', '✎', '⚙', '♡']
  return (
    <div className="mo-dockwave" onMouseLeave={() => setHover(-1)}>
      {icons.map((ic, i) => {
        const dist = Math.abs(i - hover)
        const scale = hover < 0 ? 1 : dist === 0 ? 1.5 : dist === 1 ? 1.25 : dist === 2 ? 1.1 : 1
        return <button key={i} style={{ transform: `scale(${scale})` }} onMouseEnter={() => setHover(i)}>{ic}</button>
      })}
    </div>
  )
}
function GlowBorder() {
  return (
    <div className="mo-glow"><div><strong>AI 风格提炼</strong><p>网页和截图一键转成 DESIGN.md</p></div></div>
  )
}
function CopyMorph() {
  const [copied, setCopied] = useState(false)
  return (
    <button className="mo-copy" onClick={() => { setCopied(true); setTimeout(() => setCopied(false), 1600) }}>
      <span className={copied ? 'ok' : ''}>{copied ? '✓' : '⧉'}</span>{copied ? '已复制' : '复制 Prompt'}
    </button>
  )
}
function BenefitCheck() {
  const [k, setK] = useState(0)
  const items = ['无限项目', '全部风格卡', '优先支持', '团队共享']
  return (
    <div className="mo-benefit">
      <div key={k}>
        {items.map((t, i) => <p key={t} style={{ animationDelay: `${i * 160}ms` }}><i>✓</i>{t}</p>)}
      </div>
      <button className="demo-replay" onClick={() => setK(k + 1)}>重播</button>
    </div>
  )
}
function BellBadge() {
  const [n, setN] = useState(3)
  const [k, setK] = useState(0)
  return (
    <button className="mo-bell" onClick={() => { setN(n + 1); setK(k + 1) }}>
      <span key={k} className="mo-bell-icon">🔔</span>
      <i key={`b${k}`}>{n}</i>
      <small>点我来新通知</small>
    </button>
  )
}
function SwipeDelete() {
  const [open, setOpen] = useState(false)
  const [gone, setGone] = useState(false)
  if (gone) return <button className="demo-replay" onClick={() => { setGone(false); setOpen(false) }}>恢复列表项</button>
  return (
    <div className="mo-swipe">
      <button className={`mo-swipe-row${open ? ' open' : ''}`} onClick={() => setOpen(!open)}>
        会员中心原型<small>{open ? '点删除 →' : '点我左滑'}</small>
      </button>
      <button className="mo-swipe-del" onClick={() => setGone(true)}>删除</button>
    </div>
  )
}
function Segmented() {
  const [idx, setIdx] = useState(0)
  const opts = ['日', '周', '月']
  return (
    <div className="mo-seg">
      <i style={{ transform: `translateX(${idx * 100}%)` }} />
      {opts.map((o, i) => <button key={o} className={idx === i ? 'on' : ''} onClick={() => setIdx(i)}>{o}</button>)}
    </div>
  )
}
function ShineText() {
  return <h4 className="mo-shine">把<span>标准</span>写死给它执行</h4>
}
function PulseOnline() {
  const [on, setOn] = useState(true)
  return (
    <button className="mo-online" onClick={() => setOn(!on)}>
      <i className={on ? 'on' : ''} />{on ? '实时连接中 · 128 人在线' : '已离线（点我重连）'}
    </button>
  )
}
function VoiceOrb() {
  const [listening, setListening] = useState(true)
  return (
    <div className="mo-center">
      <button className={`mo-orb${listening ? ' on' : ''}`} onClick={() => setListening(!listening)} aria-label="语音" />
      <p className="mo-orb-label">{listening ? '正在聆听…说点什么' : '点光球开始说话'}</p>
    </div>
  )
}
function HoldConfirm() {
  const [holding, setHolding] = useState(false)
  const [done, setDone] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const start = () => { setHolding(true); timer.current = setTimeout(() => { setDone(true); setHolding(false) }, 900) }
  const end = () => { setHolding(false); if (timer.current) clearTimeout(timer.current) }
  return (
    <button
      className={`mo-hold${holding ? ' holding' : ''}${done ? ' done' : ''}`}
      onPointerDown={start} onPointerUp={end} onPointerLeave={end}
      onClick={() => { if (done) setDone(false) }}
    >
      <i />
      <span>{done ? '已确认 ✓（点我重置）' : '长按确认删除'}</span>
    </button>
  )
}
function ThemeToggle() {
  const [dark, setDark] = useState(false)
  return (
    <div className={`mo-theme${dark ? ' dark' : ''}`}>
      <div className="mo-theme-head">
        <strong>{dark ? '暗夜聚焦' : '浅色经典'}</strong>
        <button onClick={() => setDark(!dark)} aria-label="切换主题">{dark ? '☀' : '☾'}</button>
      </div>
      <p>切换时整卡颜色丝滑过渡，不闪白。</p>
      <div className="mo-theme-bar"><i style={{ width: dark ? '82%' : '46%' }} /></div>
    </div>
  )
}

function PortfolioHero() {
  return (
    <div className="tpl-hero">
      <span className="tpl-badge"><i />开放合作中</span>
      <h4>你好，我是 Tim</h4>
      <p>独立开发者 · 做 AI 工具与好看的界面。白天写代码，晚上陪两个儿子读绘本。</p>
      <div className="hc-btns">
        <button className="hc-main">看我的作品</button>
        <button className="hc-ghost">联系我</button>
      </div>
      <div className="tpl-social"><span>GitHub</span><span>X / Twitter</span><span>微信公众号</span></div>
    </div>
  )
}
function WorkGrid() {
  const works = [
    { t: 'Prompt UI 组件库', tag: '开源 · 166 个组件', c: 'linear-gradient(135deg,#f6e3d3,#f0a35e)' },
    { t: 'DadHustle 工作台', tag: '自托管 · 情报与资产', c: 'linear-gradient(135deg,#e8efe4,#9db98f)' },
    { t: 'TinyTrophies', tag: '家庭积分 · PWA', c: 'linear-gradient(135deg,#f3e8ef,#c49bb8)' },
    { t: 'ccTeacher', tag: '教师工作台', c: 'linear-gradient(135deg,#e6ecf3,#8fa8c4)' },
  ]
  return (
    <div className="tpl-grid">
      {works.map((w) => (
        <button key={w.t} className="tpl-work">
          <i style={{ background: w.c }} />
          <strong>{w.t}</strong>
          <small>{w.tag}</small>
        </button>
      ))}
    </div>
  )
}
function CaseCard() {
  return (
    <div className="tpl-case">
      <i className="tpl-case-img" />
      <div>
        <span className="tpl-case-tag">案例 · 组件库</span>
        <strong>让 AI 自己来挑组件</strong>
        <p>背景：AI 写的界面总有廉价味。做法：158 个组件带参数与 Prompt，再给 llms.txt 索引。</p>
        <div className="tpl-case-num"><strong>166</strong><span>个组件 · 11 个分类</span></div>
        <div className="tpl-tags"><span>React</span><span>TypeScript</span><span>llms.txt</span></div>
      </div>
    </div>
  )
}
function AboutSplit() {
  return (
    <div className="tpl-about">
      <i className="tpl-photo">Tim</i>
      <div>
        <strong>关于我</strong>
        <p>前 Golang 程序员，现居家做 <b>Web3 与 AI</b>。相信好看和好用可以同时成立，标准写死、反馈要快。</p>
        <div className="tpl-about-nums">
          <span><strong>10+</strong>年开发</span>
          <span><strong>30+</strong>个项目</span>
          <span><strong>2</strong>个儿子</span>
        </div>
      </div>
    </div>
  )
}
function SkillMatrix() {
  const groups = [
    { g: '语言', items: ['Go', 'TypeScript', 'Python'] },
    { g: '前端', items: ['React', 'Vite', '动效设计'] },
    { g: '工具', items: ['Claude Code', 'MCP', 'llms.txt'] },
  ]
  return (
    <div className="tpl-skills">
      {groups.map((row) => (
        <div key={row.g} className="tpl-skill-row">
          <span>{row.g}</span>
          <div>{row.items.map((i) => <button key={i}>{i}</button>)}</div>
        </div>
      ))}
    </div>
  )
}
function CareerTimeline() {
  const rows = [
    { y: '2024 — 现在', t: '独立开发 · AI 工具', d: '组件库、情报站、家庭积分系统，全部自托管上线', now: true },
    { y: '2019 — 2024', t: '后端工程师 · Golang', d: '高并发服务与内部工具平台' },
    { y: '2016 — 2019', t: '全栈开发', d: '从页面到部署一条龙' },
  ]
  return (
    <div className="tpl-timeline">
      {rows.map((r) => (
        <div key={r.y} className={r.now ? 'now' : ''}>
          <i />
          <span>{r.y}</span>
          <div><strong>{r.t}</strong><p>{r.d}</p></div>
        </div>
      ))}
    </div>
  )
}
function ContactCta() {
  const [copied, setCopied] = useState(false)
  return (
    <div className="tpl-contact">
      <h4>有想法？一起把它做出来。</h4>
      <button className="tpl-email" onClick={() => { setCopied(true); setTimeout(() => setCopied(false), 1600) }}>
        hello@timliu.xyz <span>{copied ? '✓ 已复制' : '复制'}</span>
      </button>
      <div className="tpl-social"><span>GitHub</span><span>X / Twitter</span><span>视频号</span></div>
    </div>
  )
}
function PortfolioFull() {
  const [sec, setSec] = useState(0)
  const secs = ['首屏', '作品', '关于', '经历', '联系']
  return (
    <div className="tpl-full">
      <div className="tpl-full-nav">
        <strong>Tim.</strong>
        {secs.map((s, i) => (
          <button key={s} className={sec === i ? 'on' : ''} onClick={() => setSec(i)}>{s}</button>
        ))}
      </div>
      <div className="tpl-full-body" key={sec}>
        {sec === 0 && <><h4>你好，我是 Tim</h4><p>独立开发者 · AI 工具与好看的界面</p><button className="hc-main">看我的作品</button></>}
        {sec === 1 && <div className="tpl-full-works"><i /><i /><i /></div>}
        {sec === 2 && <p className="tpl-full-text">前 Golang 程序员，现居家做 Web3 与 AI。好看 + 好用，标准写死给它执行。</p>}
        {sec === 3 && <p className="tpl-full-text">2024 — 现在 独立开发<br />2019 — 2024 后端工程师</p>}
        {sec === 4 && <><h4>一起把它做出来</h4><button className="hc-main">hello@timliu.xyz</button></>}
      </div>
    </div>
  )
}

function VirtualList() {
  const [start, setStart] = useState(0)
  const total = 10000
  const rowH = 44
  const viewH = 220
  const visible = Math.ceil(viewH / rowH) + 4
  return (
    <div className="vl-wrap">
      <div className="vl-head">共 {total.toLocaleString()} 条 · 只渲染 {visible} 行</div>
      <div
        className="vl-scroll"
        onScroll={(e) => setStart(Math.floor((e.target as HTMLDivElement).scrollTop / rowH))}
      >
        <div style={{ height: total * rowH, position: 'relative' }}>
          {Array.from({ length: visible }).map((_, i) => {
            const idx = start + i
            if (idx >= total) return null
            return (
              <div key={idx} className="vl-row" style={{ top: idx * rowH }}>
                <span>#{idx + 1}</span>订单记录 · 用户 {1000 + (idx % 900)}<em>¥{(idx * 37) % 900 + 49}</em>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
function Carousel() {
  const slides = [
    { t: '暖米白 · 烧橙', c: 'linear-gradient(135deg,#f6e3d3,#f0a35e)' },
    { t: '鼠尾草绿', c: 'linear-gradient(135deg,#e8efe4,#9db98f)' },
    { t: '雾蓝灰', c: 'linear-gradient(135deg,#e6ecf3,#8fa8c4)' },
    { t: '藕荷粉', c: 'linear-gradient(135deg,#f3e8ef,#c49bb8)' },
  ]
  const [idx, setIdx] = useState(0)
  useEffect(() => {
    const t = setInterval(() => setIdx((v) => (v + 1) % slides.length), 4000)
    return () => clearInterval(t)
  }, [])
  return (
    <div className="car-wrap">
      <div className="car-track" style={{ transform: `translateX(-${idx * 100}%)` }}>
        {slides.map((s) => (
          <div key={s.t} className="car-slide" style={{ background: s.c }}><strong>{s.t}</strong></div>
        ))}
      </div>
      <button className="car-arrow left" onClick={() => setIdx((idx + slides.length - 1) % slides.length)} aria-label="上一张">‹</button>
      <button className="car-arrow right" onClick={() => setIdx((idx + 1) % slides.length)} aria-label="下一张">›</button>
      <div className="ba-dots car-dots">
        {slides.map((_, i) => <i key={i} className={i === idx ? 'on' : ''} />)}
      </div>
    </div>
  )
}

function Accordion() {
  const [open, setOpen] = useState(0)
  const items = [['怎么复制 Prompt？', '点卡片右下角复制，粘给你的 AI 就行。'], ['参数能改吗？', '能，参数是起点，手感自己调。'], ['支持哪些 AI？', 'Claude Code、Cursor、Codex 都行。']]
  return <div className="acc">{items.map(([t, c], i) => (
    <div key={t} className={'acc-item' + (open === i ? ' on' : '')}>
      <button onClick={() => setOpen(open === i ? -1 : i)}>{t}<span>⌄</span></button>
      <div className="acc-body"><p>{c}</p></div>
    </div>))}</div>
}
function SliderDemo() {
  const [v, setV] = useState(62)
  return <div className="sld-wrap"><div className="sld-val" style={{ left: v + '%' }}>{v}</div>
    <input type="range" min={0} max={100} value={v} onChange={(e) => setV(+e.target.value)} className="sld"
      style={{ background: `linear-gradient(90deg,#e85d1f ${v}%,#eee7db ${v}%)` }} />
    <div className="sld-lab"><span>音量</span><span>{v}%</span></div></div>
}
function ProgressBar() {
  const [v, setV] = useState(0)
  useEffect(() => { const t = setInterval(() => setV((x) => (x >= 100 ? 0 : x + 4)), 160); return () => clearInterval(t) }, [])
  return <div className="pb-wrap"><div className="pb-lab"><span>上传中</span><b>{v}%</b></div>
    <div className="pb"><i style={{ width: v + '%', background: v >= 100 ? '#3d9970' : '#e85d1f' }} /></div></div>
}
function RadioCards() {
  const [v, setV] = useState(1)
  const opts = [['免费版', '¥0', '基础组件'], ['专业版', '¥29/月', '全部组件 + 模板'], ['团队版', '¥99/月', '多人协作']]
  return <div className="rc">{opts.map(([t, p, d], i) => (
    <button key={t} className={v === i ? 'on' : ''} onClick={() => setV(i)}>
      <span className="rc-dot" /><strong>{t}</strong><em>{p}</em><small>{d}</small></button>))}</div>
}
function PopoverDemo() {
  const [on, setOn] = useState(false)
  return <div className="pop-wrap"><button className="demo-btn" onClick={() => setOn(!on)}>分享 ▾</button>
    {on && <div className="pop"><i className="pop-arrow" /><strong>分享链接</strong>
      <p>prompt-ui-phi.vercel.app</p><button className="demo-btn small" onClick={() => setOn(false)}>复制链接</button></div>}</div>
}
function AlertDialogDemo() {
  const [on, setOn] = useState(false)
  return <div><button className="demo-btn danger" onClick={() => setOn(true)}>删除项目</button>
    {on && <div className="ad-mask" onClick={() => setOn(false)}><div className="ad" onClick={(e) => e.stopPropagation()}>
      <strong>确定删除？</strong><p>删除后无法恢复，168 个组件的配置会一起没。</p>
      <div><button className="demo-btn ghost" onClick={() => setOn(false)}>取消</button>
      <button className="demo-btn danger" onClick={() => setOn(false)}>删除</button></div></div></div>}</div>
}
function SortList() {
  const [items, setItems] = useState(['写周报', '复盘数据', '发推文', '整理组件库'])
  const drag = useRef(-1)
  return <div className="sl">{items.map((t, i) => (
    <div key={t} draggable className="sl-row"
      onDragStart={() => { drag.current = i }}
      onDragOver={(e) => { e.preventDefault(); if (drag.current !== i) { const n = [...items]; const [m] = n.splice(drag.current, 1); n.splice(i, 0, m); drag.current = i; setItems(n) } }}>
      <span>⠿</span>{t}</div>))}</div>
}
function DateRange() {
  const [a, setA] = useState(8); const [b, setB] = useState(14)
  const pick = (d: number) => { if (a && b) { setA(d); setB(0) } else if (d > a) setB(d); else { setB(a); setA(d) } }
  return <div className="dr"><div className="dr-head">2026 年 12 月</div><div className="dr-grid">
    {Array.from({ length: 31 }).map((_, i) => { const d = i + 1
      const cls = d === a || d === b ? 'edge' : b && d > a && d < b ? 'in' : ''
      return <button key={d} className={cls} onClick={() => pick(d)}>{d}</button> })}</div>
    <div className="dr-lab">{a ? `12月${a}日` : '选开始'} → {b ? `12月${b}日` : '选结束'}</div></div>
}
function SortableTable() {
  const rows = [['组件库', 168, 92], ['工作台', 57, 88], ['绘本号', 23, 76], ['晚晚号', 16, 81]]
  const [key, setKey] = useState(1); const [asc, setAsc] = useState(false)
  const sorted = [...rows].sort((x, y) => asc ? +x[key] - +y[key] : +y[key] - +x[key])
  const head = (label: string, k: number) => <th onClick={() => { if (key === k) setAsc(!asc); else { setKey(k); setAsc(false) } }}>{label}{key === k ? (asc ? ' ↑' : ' ↓') : ''}</th>
  return <table className="st"><thead><tr><th>项目</th>{head('数量', 1)}{head('评分', 2)}</tr></thead>
    <tbody>{sorted.map((r) => <tr key={r[0]}><td>{r[0]}</td><td>{r[1]}</td><td>{r[2]}</td></tr>)}</tbody></table>
}
function AreaChart() {
  const pts = [20, 35, 28, 48, 42, 65, 58, 80]
  const path = pts.map((y, i) => `${i * 52},${110 - y}`).join(' ')
  const [hov, setHov] = useState(-1)
  return <div className="ac"><svg viewBox="0 0 364 120" onMouseLeave={() => setHov(-1)}>
    <defs><linearGradient id="ag" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stopColor="#e85d1f" stopOpacity=".28" /><stop offset="1" stopColor="#e85d1f" stopOpacity="0" /></linearGradient></defs>
    <polygon points={`0,120 ${path} 364,120`} fill="url(#ag)" />
    <polyline points={path} fill="none" stroke="#e85d1f" strokeWidth="2.5" strokeLinejoin="round" />
    {pts.map((y, i) => <circle key={i} cx={i * 52} cy={110 - y} r={hov === i ? 6 : 3.5} fill="#fff" stroke="#e85d1f" strokeWidth="2"
      onMouseEnter={() => setHov(i)} />)}
    {hov >= 0 && <text x={hov * 52} y={92 - pts[hov]} textAnchor="middle" fontSize="14" fontWeight="700" fill="#1a1815">{pts[hov]}k</text>}
  </svg><div className="ac-lab">近 8 周访问量{hov >= 0 ? ` · 第 ${hov + 1} 周 ${pts[hov]}k` : ''}</div></div>
}
function PriceTick() {
  const [v, setV] = useState(128.4); const [dir, setDir] = useState(0)
  useEffect(() => { const t = setInterval(() => setV((x) => { const d = (Math.random() - 0.46) * 3; setDir(d > 0 ? 1 : -1); return Math.max(90, x + d) }), 1400); return () => clearInterval(t) }, [])
  return <div className="pt"><small>BTC / USDT</small>
    <strong className={dir > 0 ? 'up' : dir < 0 ? 'down' : ''} key={v.toFixed(2)}>{v.toFixed(2)}</strong>
    <span>{dir >= 0 ? '▲' : '▼'} 实时变动</span></div>
}
function SharedLayout() {
  const [open, setOpen] = useState(-1)
  const cards = [['磁吸按钮', '#f6e3d3'], ['液态玻璃', '#e8efe4'], ['灵动岛', '#e6ecf3']]
  return <div className="shl">{open < 0
    ? cards.map(([t, c], i) => <button key={t} style={{ background: c }} onClick={() => setOpen(i)}>{t}</button>)
    : <div className="shl-big" style={{ background: cards[open][1] }} onClick={() => setOpen(-1)}>
        <strong>{cards[open][0]}</strong><p>点任意处缩回列表</p></div>}</div>
}
function IconPicker() {
  const icons = ['⌂', '★', '♥', '⚙', '✉', '♪', '☁', '⚡', '✎', '🔍', '📷', '🎁']
  const [sel, setSel] = useState(1); const [q, setQ] = useState('')
  return <div className="ip"><input placeholder="搜索图标…" value={q} onChange={(e) => setQ(e.target.value)} />
    <div className="ip-grid">{icons.filter((_, i) => !q || String(i).includes(q)).map((ic, i) =>
      <button key={ic} className={sel === i ? 'on' : ''} onClick={() => setSel(i)}>{ic}</button>)}</div></div>
}
function PromiseToast() {
  const [st, setSt] = useState(0)
  const go = () => { setSt(1); setTimeout(() => setSt(2), 1400); setTimeout(() => setSt(0), 3400) }
  return <div className="pto-wrap"><button className="demo-btn" onClick={go}>提交保存</button>
    {st > 0 && <div className="pto">{st === 1 ? <><i className="pto-spin" />保存中…</> : <><i className="pto-ok">✓</i>已保存</>}</div>}</div>
}
function CmdGroups() {
  const [q, setQ] = useState('')
  const groups: [string, string[]][] = [['最近', ['打开组件库', '复制 Prompt']], ['操作', ['新建项目', '导出图片', '分享链接']]]
  return <div className="cg"><input placeholder="⌘K 搜索命令…" value={q} onChange={(e) => setQ(e.target.value)} />
    {groups.map(([g, items]) => { const f = items.filter((x) => x.includes(q)); return f.length ? (
      <div key={g}><div className="cg-g">{g}</div>{f.map((x) => <div key={x} className="cg-row">{x}<kbd>↵</kbd></div>)}</div>) : null })}
    {q && !groups.some(([, items]) => items.some((x) => x.includes(q))) && <div className="cg-empty">没找到，换个词试试</div>}</div>
}
function ToggleGroup() {
  const opts = ['列表', '网格', '看板']; const [v, setV] = useState(1)
  return <div className="tg"><i style={{ transform: `translateX(${v * 100}%)` }} />
    {opts.map((t, i) => <button key={t} className={v === i ? 'on' : ''} onClick={() => setV(i)}>{t}</button>)}</div>
}

function HpBar() {
  const [hp, setHp] = useState(82); const [ghost, setGhost] = useState(82)
  const hit = () => { const n = hp <= 18 ? 100 : hp - 17; setHp(n); setTimeout(() => setGhost(n), 350) }
  return <div className="hp-wrap" onClick={hit} title="点我挨打">
    <div className="hp-row"><span>术士 · Lv.10</span><b>{hp}/100</b></div>
    <div className={'hp-bar' + (hp < 25 ? ' low' : '')}><i className="hp-ghost" style={{ width: ghost + '%' }} /><i className="hp-fill" style={{ width: hp + '%' }} /></div>
    <div className="hp-bar mp"><i className="hp-fill" style={{ width: '64%' }} /></div>
    <small>点一下挨打，看白残影追赶</small></div>
}
function Cooldown() {
  const [left, setLeft] = useState(0)
  useEffect(() => { if (!left) return; const t = setInterval(() => setLeft((v) => Math.max(0, +(v - 0.1).toFixed(1))), 100); return () => clearInterval(t) }, [left > 0])
  const pct = left / 5 * 360
  return <button className="cd" onClick={() => !left && setLeft(5)}>
    <span className="cd-icon">炎</span>
    {left > 0 && <><i style={{ background: `conic-gradient(rgba(26,24,21,.72) ${pct}deg, transparent ${pct}deg)` }} /><b>{left.toFixed(1)}</b></>}
    <small>火球术</small></button>
}
function Backpack() {
  const items = [['剑', 1, '#5b8fd6'], ['药', 12, '#5da85d'], ['盾', 1, '#e85d1f'], ['', 0, ''], ['弓', 1, '#a39c90'], ['玉', 3, '#5b8fd6'], ['肉', 8, '#a39c90'], ['', 0, ''], ['卷', 2, '#5da85d'], ['金', 256, '#e8b13c'], ['', 0, ''], ['宠', 1, '#e85d1f']]
  const [sel, setSel] = useState(2)
  return <div className="bp">{items.map(([ic, n, c], i) => (
    <button key={i} className={'bp-cell' + (sel === i ? ' on' : '') + (!ic ? ' empty' : '')}
      style={ic ? { borderColor: c as string } : undefined} onClick={() => setSel(i)}>
      {ic as string}{+n > 1 && <em>{n}</em>}</button>))}</div>
}
function QualityFrame() {
  const qs = [['普通', '#c9c0ae', 1], ['优良', '#5da85d', 2], ['精致', '#5b8fd6', 2], ['神话', '#e85d1f', 3]]
  return <div className="qf">{qs.map(([t, c, w]) => (
    <div key={t as string} className={t === '神话' ? 'qf-myth' : ''} style={{ border: `${w}px solid ${c}` }}>
      <span>剑</span><small style={{ color: c as string }}>{t}</small></div>))}</div>
}
function DamageFloat() {
  const [nums, setNums] = useState<{ id: number; v: number; crit: boolean; x: number }[]>([])
  const hit = () => { const crit = Math.random() < 0.3; const id = Date.now() + Math.random()
    setNums((n) => [...n.slice(-11), { id, v: crit ? 1288 : 320 + Math.floor(Math.random() * 200), crit, x: 30 + Math.random() * 40 }])
    setTimeout(() => setNums((n) => n.filter((m) => m.id !== id)), 850) }
  return <div className="df" onClick={hit}><span className="df-mon">野猪王</span>
    {nums.map((n) => <b key={n.id} className={n.crit ? 'crit' : ''} style={{ left: n.x + '%' }}>{n.crit ? '暴击 ' : ''}{n.v}</b>)}
    <small>点野猪打它</small></div>
}
function QuestTracker() {
  const [n, setN] = useState(3)
  return <div className="qt" onClick={() => setN(n >= 10 ? 0 : n + 1)}>
    <strong>主线任务</strong>
    <p>清剿芒砀山野猪 <b className={n >= 10 ? 'done' : ''}>{n >= 10 ? '✓ 完成' : `${n}/10`}</b></p>
    <p className="qt-sub">支线：给张老师带封信</p><small>点一下推进度</small></div>
}
function Minimap() {
  const [deg, setDeg] = useState(35)
  return <div className="mm" onClick={() => setDeg(deg + 45)}>
    <i className="mm-npc" style={{ left: '24%', top: '30%' }} /><i className="mm-mon" style={{ left: '70%', top: '62%' }} />
    <i className="mm-quest" style={{ left: '78%', top: '22%' }}>!</i>
    <span className="mm-arrow" style={{ transform: `translate(-50%,-50%) rotate(${deg}deg)` }}>▲</span>
    <small>星宿村</small></div>
}
function GameDialog() {
  const lines = ['少侠，芒砀山的野猪又下山拱地了。', '你去清剿十头，老夫教你一招火球术。', '记住，村里不遇怪，野外才打。']
  const [li, setLi] = useState(0); const [chars, setChars] = useState(0)
  useEffect(() => { setChars(0); const t = setInterval(() => setChars((c) => { if (c >= lines[li].length) { clearInterval(t); return c } return c + 1 }), 28); return () => clearInterval(t) }, [li])
  const next = () => { if (chars < lines[li].length) setChars(lines[li].length); else setLi((li + 1) % lines.length) }
  return <div className="gd" onClick={next}><span className="gd-name">指导师</span>
    <p>{lines[li].slice(0, chars)}</p><i>▼</i></div>
}
function Gacha() {
  const cards = [['剑', false], ['药', false], ['龙', true], ['盾', false], ['玉', false]]
  const [open, setOpen] = useState(false)
  return <div className="gc-wrap"><div className="gc">{cards.map(([ic, rare], i) => (
    <div key={i} className={'gc-card' + (open ? ' open' : '') + (rare ? ' rare' : '')} style={{ transitionDelay: open ? i * 180 + 'ms' : '0ms' }}>
      <div className="gc-inner"><div className="gc-back">?</div><div className="gc-face">{ic}</div></div></div>))}</div>
    <button className="demo-btn small" onClick={() => setOpen(!open)}>{open ? '收起' : '十连抽'}</button></div>
}
function Podium() {
  const p = [['银', '小明', 88], ['冠', 'tim', 120], ['铜', '阿强', 70]]
  return <div className="pod">{p.map(([ic, name, h], i) => (
    <div key={name as string} className="pod-col"><span>{ic}</span><b>{name}</b>
      <i style={{ height: h as number, animationDelay: i * 120 + 'ms' }}>{[2, 1, 3][i]}</i></div>))}</div>
}
function ExpBar() {
  const [exp, setExp] = useState(40); const [lv, setLv] = useState(10); const [up, setUp] = useState(false)
  const gain = () => { const n = exp + 35; if (n >= 100) { setExp(n - 100); setLv(lv + 1); setUp(true); setTimeout(() => setUp(false), 950) } else setExp(n) }
  return <div className="exp-wrap" onClick={gain}>{up && <b className="exp-up">升级！Lv.{lv}</b>}
    <div className="hp-row"><span>Lv.{lv}</span><b>{exp}/100</b></div>
    <div className="hp-bar exp"><i className="hp-fill" style={{ width: exp + '%' }} /></div>
    <small>点一下得经验</small></div>
}
function Joystick() {
  const [pos, setPos] = useState({ x: 0, y: 0 })
  const ref = useRef<HTMLDivElement>(null)
  const move = (e: PointerEvent) => { const r = ref.current!.getBoundingClientRect()
    let x = e.clientX - (r.left + r.width / 2), y = e.clientY - (r.top + r.height / 2)
    const d = Math.hypot(x, y); if (d > 40) { x = x / d * 40; y = y / d * 40 } setPos({ x, y }) }
  return <div className="joy" ref={ref} onPointerDown={move} onPointerMove={(e) => e.buttons && move(e)}
    onPointerUp={() => setPos({ x: 0, y: 0 })} onPointerLeave={() => setPos({ x: 0, y: 0 })}>
    <i style={{ transform: `translate(calc(-50% + ${pos.x}px), calc(-50% + ${pos.y}px))` }} /></div>
}
function BossHp() {
  const [hp, setHp] = useState(76)
  return <div className="boss" onClick={() => setHp(hp <= 12 ? 100 : hp - 16)}>
    <strong>芒砀山野猪王</strong>
    <div className="boss-bar"><i style={{ width: hp + '%' }} />
      {[25, 50, 75].map((t) => <em key={t} style={{ left: t + '%' }} />)}</div>
    <small>{hp}% · 点一下打它</small></div>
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
  timetable: () => <Timetable />,
  leaderboard: () => <Leaderboard />,
  pinpad: () => <PinPad />,
  datepicker: () => <DatePickerDemo />,
  bigclock: () => <BigClock />,
  emptystate: () => <EmptyState />,
  datatable: () => <DataTable />,
  tasklist: () => <TaskList />,
  networth: () => <NetWorth />,
  cashflow: () => <Cashflow />,
  countdown: () => <Countdown />,
  riskgauge: () => <RiskGauge />,
  sidebarnav: () => <SidebarNav />,
  cmdk: () => <CmdK />,
  serverstatus: () => <ServerStatus />,
  kanban: () => <Kanban />,
  parallax: () => <ParallaxHero />,
  reveallines: () => <RevealLines />,
  pricingtable: () => <PricingToggle />,
  bigfooter: () => <BigFooter />,
  textmarquee: () => <TextMarquee />,
  statsrow: () => <StatsRow />,
  fillbutton: () => <FillButton />,
  imagezoom: () => <ImageZoom />,
  scrollstory: () => <ScrollStory />,
  flip: () => <FlipList />,
  stagger: () => <StaggerGrid />,
  lottie: () => <VectorPlayer />,
  canvasdrag: () => <CanvasDrag />,
  springfollow: () => <SpringFollow />,
  diagram: () => <DiagramDraw />,
  tilt3d: () => <TiltCard />,
  agenttrace: () => <AgentTrace />,
  avatarstack: () => <AvatarStack />,
  breadcrumb: () => <Breadcrumb />,
  codeblock: () => <CodeBlock />,
  colorpicker: () => <ColorPicker />,
  commentthread: () => <CommentThread />,
  decisioninbox: () => <DecisionInbox />,
  emaildraft: () => <EmailDraft />,
  filtermenu: () => <FilterMenu />,
  hovercard: () => <HoverCard />,
  notifstack: () => <NotifStack />,
  otp: () => <OtpInput />,
  pagination: () => <Pagination />,
  profilemenu: () => <ProfileMenu />,
  progresstracker: () => <ProgressTracker />,
  rating: () => <Rating />,
  reactionbar: () => <ReactionBar />,
  smartrec: () => <SmartRec />,
  taginput: () => <TagInput />,
  thinking: () => <ThinkingLoader />,
  timepicker: () => <TimePicker />,
  tipspanel: () => <TipsPanel />,
  tooltip: () => <TooltipDemo />,
  treeview: () => <TreeView />,
  changesummary: () => <ChangeSummary />,
  logomarquee: () => <LogoMarquee />,
  testimonial: () => <TestimonialWall />,
  ticker: () => <NumberTicker />,
  textreveal: () => <TextReveal />,
  gridbg: () => <GridBg />,
  kbd: () => <KbdDemo />,
  numberinput: () => <NumberInput />,
  msgactions: () => <MsgActions />,
  beforeafter: () => <BeforeAfter />,
  changelogcard: () => <ChangelogCard />,
  dock: () => <Dock />,
  contextchips: () => <ContextChips />,
  thinkingfold: () => <ThinkingFold />,
  filterbar: () => <FilterBar />,
  bento: () => <Bento />,
  pricingcards: () => <PricingCards />,
  kpicards: () => <KpiCards />,
  undobar: () => <UndoBar />,
  agentsteps: () => <AgentSteps />,
  airesult: () => <AiResult />,
  aiinput: () => <AiInput />,
  uploadqueue: () => <UploadQueue />,
  orderconfirm: () => <OrderConfirm />,
  herocta: () => <HeroCta />,
  miniplayer: () => <MiniPlayer />,
  onboarding: () => <Onboarding />,
  splitcompare: () => <SplitCompare />,
  pipeline: () => <Pipeline />,
  megamenu: () => <MegaMenu />,
  dampeddial: () => <DampedDial />,
  strikecheck: () => <StrikeCheck />,
  ticketpop: () => <TicketPop />,
  pullrefresh: () => <PullRefresh />,
  dynamicisland: () => <DynamicIsland />,
  blurtext: () => <BlurText />,
  cardstack: () => <CardStack />,
  cardfan: () => <CardFan />,
  confetti: () => <Confetti />,
  dockwave: () => <DockWave />,
  glowborder: () => <GlowBorder />,
  copymorph: () => <CopyMorph />,
  benefitcheck: () => <BenefitCheck />,
  bellbadge: () => <BellBadge />,
  swipedelete: () => <SwipeDelete />,
  segmented: () => <Segmented />,
  shinetext: () => <ShineText />,
  pulseonline: () => <PulseOnline />,
  voiceorb: () => <VoiceOrb />,
  holdconfirm: () => <HoldConfirm />,
  themetoggle: () => <ThemeToggle />,
  portfoliohero: () => <PortfolioHero />,
  workgrid: () => <WorkGrid />,
  casecard: () => <CaseCard />,
  aboutsplit: () => <AboutSplit />,
  skillmatrix: () => <SkillMatrix />,
  careertimeline: () => <CareerTimeline />,
  contactcta: () => <ContactCta />,
  portfoliofull: () => <PortfolioFull />,
  virtuallist: () => <VirtualList />,
  carousel: () => <Carousel />,
  accordion: () => <Accordion />,
  slider: () => <SliderDemo />,
  progressbar: () => <ProgressBar />,
  radiocards: () => <RadioCards />,
  popover: () => <PopoverDemo />,
  alertdialog: () => <AlertDialogDemo />,
  sortlist: () => <SortList />,
  daterange: () => <DateRange />,
  sortabletable: () => <SortableTable />,
  areachart: () => <AreaChart />,
  pricetick: () => <PriceTick />,
  sharedlayout: () => <SharedLayout />,
  iconpicker: () => <IconPicker />,
  promisetoast: () => <PromiseToast />,
  cmdgroups: () => <CmdGroups />,
  togglegroup: () => <ToggleGroup />,
  hpbar: () => <HpBar />,
  cooldown: () => <Cooldown />,
  backpack: () => <Backpack />,
  qualityframe: () => <QualityFrame />,
  damagefloat: () => <DamageFloat />,
  questtracker: () => <QuestTracker />,
  minimap: () => <Minimap />,
  gamedialog: () => <GameDialog />,
  gacha: () => <Gacha />,
  podium: () => <Podium />,
  expbar: () => <ExpBar />,
  joystick: () => <Joystick />,
  bosshp: () => <BossHp />,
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
