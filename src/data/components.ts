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
  { id: 'card', name: '卡片', en: 'Cards', blurb: '支付成功、数字滚动、光标聚光、图表描线' },
  { id: 'nav', name: '导航', en: 'Navigation', soon: true, blurb: '胶囊导航、滑动指示器、毛玻璃顶栏' },
  { id: 'form', name: '表单', en: 'Forms', soon: true, blurb: '浮动标签、聚焦光环、错误抖动' },
  { id: 'modal', name: '弹窗', en: 'Modals', blurb: '弹簧弹窗、Toast 滑入' },
  { id: 'loading', name: '加载', en: 'Loading', blurb: '骨架屏、进度环' },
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
  {
    id: 'payment',
    cat: 'card',
    name: '支付成功',
    en: 'Payment Success',
    scene: '对勾在圆圈里一笔描出来，周围撒一圈小点。支付、提交成功页的定番。',
    params: '圆圈描边 **450ms**，对勾延迟 **150ms** 后 **300ms** 描出，小点 **10 个**向外散开淡出，只播一次。',
    prompt:
      '做一个支付成功动画：绿色圆圈先描边画出来约 450ms，对勾延迟 150ms 后用描边动画一笔写出约 300ms，周围 10 个小点向外散开淡出。金额和「支付成功」文字随后淡入，只播一次不要循环；失败状态不要播这个动画。',
    tags: ['支付', '成功页'],
    accent: '#2f9e5f',
  },
  {
    id: 'counter',
    cat: 'card',
    name: '数字滚动',
    en: 'Number Counter',
    scene: '余额、数据从 0 滚到目标值，先快后慢收尾。仪表盘、钱包、数据卡片。',
    params: '时长约 **1400ms**，easeOutExpo 先快后慢，千分位和两位小数全程保持，数字等宽不抖动。',
    prompt:
      '做一个数字滚动计数：数字从 0 滚到{{目标金额}}，约 1400ms、先快后慢收尾（easeOutExpo），全程保留千分位分隔和两位小数，数字用等宽字体不要左右抖。只在进入视口或数据变化时滚一次，不要循环。',
    tags: ['仪表盘', '钱包'],
    accent: '#1a1815',
  },
  {
    id: 'spotlight',
    cat: 'card',
    name: '光标聚光卡片',
    en: 'Spotlight Card',
    scene: '鼠标移到哪，光就跟到哪，卡片像被手电照着。深色卡片、功能展示区。',
    params: '聚光半径约 **220px**，光晕跟随鼠标实时更新、离开淡出 **300ms**，文字始终在光晕之上可读。',
    prompt:
      '做一个光标聚光卡片：深色卡片上有一团柔光跟随鼠标移动，半径约 220px，鼠标离开后 300ms 淡出。光晕不要盖住文字，触屏设备上显示为静态微光或直接隐藏，不要报错。',
    tags: ['深色卡片', '光标交互'],
    accent: '#e85d1f',
  },
  {
    id: 'chart',
    cat: 'card',
    name: '图表描线',
    en: 'Chart Draw',
    scene: '折线一笔画出来，面积随后淡入。数据卡片、趋势图入场。',
    params: '折线描边约 **1200ms** ease-out，面积填充延迟 **400ms** 淡入，终点圆点最后弹出。',
    prompt:
      '做一个折线图入场动画：折线用描边动画一笔画出来约 1200ms，线下方面积填充延迟 400ms 淡入，最后一个数据点的圆点在结尾弹出。数据变化时重新描线，不要让坐标轴跟着动。',
    tags: ['数据', '趋势图'],
    accent: '#e85d1f',
  },
  {
    id: 'modal',
    cat: 'modal',
    name: '弹簧弹窗',
    en: 'Spring Modal',
    scene: '弹窗带一点过冲弹出来，背景同步模糊变暗。确认框、详情弹窗。',
    params: '入场缩放 **0.92 → 1.02 → 1**，约 **380ms** 弹簧曲线；背景模糊 **8px** 并压暗，**250ms** 淡入。',
    prompt:
      '做一个弹簧弹窗：打开时弹窗从缩放 0.92 弹到 1.02 再回到 1，约 380ms 带弹簧过冲；背景同步模糊 8px 并压暗、250ms 淡入。关闭时反向收起，点击背景和按 Esc 都能关，弹窗内容不要跟着缩放变形。',
    tags: ['确认框', '详情'],
    accent: '#1a1815',
  },
  {
    id: 'toast',
    cat: 'modal',
    name: 'Toast 滑入',
    en: 'Toast Slide',
    scene: '提示从底部滑上来，停一会儿自己滑走，带进度条告诉你还剩多久。',
    params: '滑入约 **420ms** 弹簧曲线，停留 **2600ms**，底部进度条同步缩短，滑出 **300ms**。',
    prompt:
      '做一个 Toast 提示：从屏幕底部滑入约 420ms 带一点弹簧感，停留 2600ms 后自动滑出，底部有一条进度条同步缩短表示剩余时间。连续触发时不要叠一排，新的替换旧的；重要错误不要用会自动消失的 Toast。',
    tags: ['提示', '反馈'],
    accent: '#1a1815',
  },
  {
    id: 'skeleton',
    cat: 'loading',
    name: '骨架屏',
    en: 'Skeleton Shimmer',
    scene: '内容没到之前先占位，一道微光扫过去。列表、卡片加载。',
    params: '微光扫过一轮约 **1600ms** 循环，骨架形状和真实内容同尺寸，内容到达后 **250ms** 淡入替换。',
    prompt:
      '做一个骨架屏：用和真实内容同尺寸的灰色占位块排版，一道微光每 1600ms 扫过一次。内容加载完成后 250ms 淡入替换，替换前后布局高度不要跳动；加载超过几秒要给出失败重试，不要无限扫光。',
    tags: ['列表', '占位'],
    accent: '#a39c90',
  },
  {
    id: 'ring',
    cat: 'loading',
    name: '进度环',
    en: 'Progress Ring',
    scene: '圆环顺时针长到目标百分比，中间数字同步滚动。目标完成度、上传进度。',
    params: '圆环描边约 **1200ms** ease-out 到目标值，中间百分比同步计数，端点圆头。',
    prompt:
      '做一个进度环：圆环顺时针描边长到{{目标百分比}}，约 1200ms 先快后慢，中间百分比数字同步滚动，圆环端点用圆头。没有真实进度时不要假装百分比，用不确定态转圈代替。',
    tags: ['完成度', '上传'],
    accent: '#2f9e5f',
  },
]
