export type CategoryId = 'button' | 'card' | 'nav' | 'form' | 'modal' | 'loading'

export interface Category {
  id: CategoryId
  name: string
  en: string
  soon?: boolean
  blurb: string
}

export const CATEGORIES: Category[] = [
  { id: 'button', name: '按钮', en: 'Buttons', blurb: '第一批已上线，10 个都能直接点' },
  { id: 'card', name: '卡片', en: 'Cards', soon: true, blurb: '悬停倾斜、光泽扫过、堆叠展开' },
  { id: 'nav', name: '导航', en: 'Navigation', soon: true, blurb: '胶囊导航、滑动指示器、毛玻璃顶栏' },
  { id: 'form', name: '表单', en: 'Forms', soon: true, blurb: '浮动标签、聚焦光环、错误抖动' },
  { id: 'modal', name: '弹窗', en: 'Modals', soon: true, blurb: '弹簧入场、背景模糊、拖拽关闭' },
  { id: 'loading', name: '加载', en: 'Loading', soon: true, blurb: '骨架屏、进度条、呼吸占位' },
]

export interface ComponentItem {
  id: string
  cat: CategoryId
  name: string
  en: string
  scene: string
  /** **xx** 会被渲染成高亮参数 */
  params: string
  prompt: string
  tags: string[]
  accent: string
}

export const ITEMS: ComponentItem[] = [
  {
    id: 'magnetic',
    cat: 'button',
    name: '磁吸按钮',
    en: 'Magnetic Button',
    scene: '鼠标靠近时按钮被轻轻吸过去，离开弹回。适合落地页、作品集的主 CTA，桌面端专用。',
    params: '响应半径 **110px**，偏移强度 **0.32**（跟随鼠标距离的 32%），离开时弹簧回位约 **450ms** 带一点过冲。',
    prompt:
      '做一个磁吸按钮{{按钮文案}}：鼠标进入按钮周围 110px 时，按钮朝鼠标方向偏移，偏移量为距离的 0.32 倍；鼠标离开后弹簧弹回原位，约 450ms、带轻微过冲。偏移要有上限，不要带动周围元素，触屏设备上禁用这个效果。',
    tags: ['落地页', '桌面端', 'CTA'],
    accent: '#a3e635',
  },
  {
    id: 'switch',
    cat: 'button',
    name: '弹性开关',
    en: 'Elastic Switch',
    scene: '开关滑块滑动时被拉长，松手弹回圆形。设置页、开关类控件都适用。',
    params: '滑块按下时横向拉长到约 **1.3 倍**，轨道颜色 **280ms** 渐变到主题色，松手弹簧收尾。',
    prompt:
      '做一个弹性开关：点击时滑块滑向另一侧，按住期间横向拉长到约 1.3 倍，松手弹回圆形并带弹簧感；轨道颜色 280ms 渐变到{{主题色}}。把关到开的完整过程展示出来，最后再展示关闭状态。',
    tags: ['设置页', '控件'],
    accent: '#34d399',
  },
  {
    id: 'ripple',
    cat: 'button',
    name: '跟手波纹',
    en: 'Ripple Button',
    scene: '波纹从手指或鼠标落点扩散，不是死板地从中心放大。移动端主按钮最常用。',
    params: '按下缩放 **0.94** 并下移 **3px**，波纹从落点扩散约 **450ms** 淡出，裁剪在圆角内。',
    prompt:
      '给按钮{{按钮文案}}加跟手波纹：按下时缩放 0.94、下移 3px，波纹从按压落点扩散、约 450ms 淡出，波纹裁剪在按钮圆角内不要溢出。文字始终清晰可读，周围布局不要跟着动。',
    tags: ['移动端', '主按钮'],
    accent: '#f59e0b',
  },
  {
    id: 'checkbox',
    cat: 'button',
    name: '复选框动画',
    en: 'Animated Checkbox',
    scene: '勾选时对勾一笔描出来，文字同步划掉。待办、清单类界面。',
    params: '方框放大到 **1.08 倍** 并填充主题色，对勾描边约 **300ms**，文字变灰加删除线。',
    prompt:
      '做一个复选框动画：点击后方框放大到 1.08 倍并填充{{主题色}}，对勾用描边动画一笔写出来，约 300ms；旁边文字同步变灰、加删除线。顺序是先给反馈、再进入完成态，不要同时乱成一团。',
    tags: ['待办', '清单'],
    accent: '#fb7185',
  },
  {
    id: 'rebound',
    cat: 'button',
    name: '按压回弹',
    en: 'Press Rebound',
    scene: '最基础也最万能：按下去陷进去，松手弹回来带一点过冲。任何主按钮都能加。',
    params: '按下缩放 **0.93**、阴影减弱，松手弹簧回弹约 **500ms**，过冲别超过 **1.03 倍**。',
    prompt:
      '给按钮{{按钮文案}}加按压回弹：按下缩放 0.93、阴影减弱，松手弹簧弹回，约 500ms、带一点过冲但别超过 1.03 倍。展示默认、按下、松开三个状态，周围布局保持稳定。',
    tags: ['万能', '主按钮'],
    accent: '#f472b6',
  },
  {
    id: 'like',
    cat: 'button',
    name: '点赞反馈',
    en: 'Like Burst',
    scene: '爱心跳一下、撒几个小点、数字滚动加一。社交、内容类产品。',
    params: '爱心放大到 **1.35 倍** 回弹，**8 个**小点向外散开，计数加一，只触发一次。',
    prompt:
      '做一个点赞反馈：点击后爱心变{{主题色}}并放大到 1.35 倍回弹，8 个小点向外散开淡出，旁边数字加一。只触发一次，不要让爱心一直跳；粒子不要盖住其他信息。',
    tags: ['社交', '内容'],
    accent: '#fb7185',
  },
  {
    id: 'arrow',
    cat: 'button',
    name: '箭头推进',
    en: 'Arrow Nudge',
    scene: '悬停时箭头往前挪一小步，暗示点我往下走。了解更多、查看详情类链接按钮。',
    params: '箭头右移 **7px**，**220ms ease-out**，文字位置不动，箭头别贴到按钮边缘。',
    prompt:
      '给按钮「了解更多」加箭头推进：鼠标悬停时箭头右移 7px，220ms ease-out，文字位置保持不动，箭头不要贴到按钮右边缘。把默认和悬停两个状态都展示出来。',
    tags: ['链接按钮', '悬停'],
    accent: '#fbbf24',
  },
  {
    id: 'loading-btn',
    cat: 'button',
    name: '加载进度',
    en: 'Loading Button',
    scene: '点了之后按钮自己转圈，好了变对勾。提交、上传类按钮，防重复点击。',
    params: '转圈加「处理中」文案，按钮宽度锁死不跳动；没有真实进度就不显示百分比，完成后切成功态。',
    prompt:
      '做一个加载按钮：点击后显示转圈动画和「处理中」，按钮宽度和图标位置保持稳定不要跳动。没有真实进度数据就不许显示百分比、更不许模拟假进度；任务完成后切到成功状态，失败恢复原样并给出错误提示。',
    tags: ['提交', '防重复点击'],
    accent: '#2dd4bf',
  },
  {
    id: 'success',
    cat: 'button',
    name: '成功确认',
    en: 'Success Confirm',
    scene: '保存成功后按钮原地变绿打勾，不弹窗打扰。表单、设置保存。',
    params: '只在真实成功后触发，背景 **200ms** 过渡到绿色，尺寸位置不变，不撒粒子不放大。',
    prompt:
      '做一个成功确认按钮：「保存更改」点击并真实保存成功后，按钮背景 200ms 过渡到绿色、文案变「已保存」，尺寸和位置保持不变，不要放大、不要撒粒子。保存失败时保留原按钮并显示错误，不要假装成功。',
    tags: ['表单', '保存'],
    accent: '#4ade80',
  },
  {
    id: 'glass',
    cat: 'button',
    name: '玻璃光泽',
    en: 'Glass Shine',
    scene: '半透明玻璃按钮，悬停一道光扫过，按下陷下去。适合深色背景、活动页、AI 产品。',
    params: '按下缩放 **0.94** 下移 **4px**，光泽带 **600ms** 斜扫过按钮，文字始终居中可读。',
    prompt:
      '做一个玻璃光泽按钮{{按钮文案}}：半透明毛玻璃质感，鼠标悬停时一道柔光斜着扫过按钮，约 600ms；按下缩放 0.94、下移 4px，松手弹回。光泽不要盖住文字，文字始终居中清晰。',
    tags: ['深色背景', 'AI 产品'],
    accent: '#e5e5e5',
  },
]
