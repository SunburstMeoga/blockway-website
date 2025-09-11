const plugin = require('tailwindcss/plugin')

// 设计稿基准宽度配置 - 注意：这些值在CSS变量中不能包含单位
const baseWidths = {
  mobile: 390,  // 手机端基准宽度
  pad: 1024,    // pad端基准宽度
  pc: 1920      // pc端基准宽度
}

// vw函数 - 使用CSS calc和变量来动态计算
// w-[120vw] 表示 calc(120 * 100vw / var(--base-width))
function vw(px) {
  return `calc(${px} * 100vw / var(--base-width))`
}



// 自定义 vw 插件
const vwPlugin = plugin(function({ addBase, addUtilities, matchUtilities }) {
  console.log('VW Plugin loaded!')

  // 添加CSS变量定义
  addBase({
    ':root': {
      '--base-width': `${baseWidths.mobile}`
    },
    '@media (min-width: 1024px)': {
      ':root': {
        '--base-width': `${baseWidths.pad}`
      }
    },
    '@media (min-width: 1280px)': {
      ':root': {
        '--base-width': `${baseWidths.pc}`
      }
    }
  })

  console.log('CSS variables added')

  // 使用 matchUtilities 来支持任意 vw 值的动态生成
  // 处理宽度 vw-w-[数字] - 使用自定义前缀避免与内置任意值冲突
  matchUtilities({
    'vw-w': (value) => {
      const pxValue = parseFloat(value)
      if (!isNaN(pxValue)) {
        return {
          width: vw(pxValue)
        }
      }
      return {}
    },
  }, {
    values: {},
    type: 'any'
  })

  // 保留原始的 w-[数字vw] 格式支持
  matchUtilities({
    'w': (value) => {
      const match = value.match(/^(-?\d+(?:\.\d+)?)vw$/)
      if (match) {
        const pxValue = parseFloat(match[1])
        return {
          width: vw(pxValue)
        }
      }
      return {}
    },
  }, {
    values: {},
    type: 'any'
  })

  // 处理高度 vw-h-[数字] 和 h-[数字vw]
  matchUtilities({
    'vw-h': (value) => {
      const pxValue = parseFloat(value)
      if (!isNaN(pxValue)) {
        return {
          height: vw(pxValue)
        }
      }
      return {}
    },
  }, {
    values: {},
    type: 'any'
  })

  matchUtilities({
    'h': (value) => {
      const match = value.match(/^(-?\d+(?:\.\d+)?)vw$/)
      if (match) {
        const pxValue = parseFloat(match[1])
        return {
          height: vw(pxValue)
        }
      }
      return {}
    },
  }, {
    values: {},
    type: 'any'
  })

  // 处理字体大小 text-[数字vw] - 使用 matchUtilities 动态生成
  // 注意：由于 Tailwind 内置的 text- 前缀优先级更高，我们需要使用 addUtilities 来覆盖
  // 我们将在后面使用 addUtilities 来强制覆盖内置的 text-[vw] 类

  // 处理行高 leading-[数字vw]
  matchUtilities({
    'leading': (value) => {
      const match = value.match(/^(-?\d+(?:\.\d+)?)vw$/)
      if (match) {
        const pxValue = parseFloat(match[1])
        return {
          'line-height': vw(pxValue)
        }
      }
      return {}
    },
  }, {
    values: {},
    type: 'any'
  })

  // 处理内边距相关 - 自定义前缀版本
  matchUtilities({
    'vw-p': (value) => {
      const pxValue = parseFloat(value)
      if (!isNaN(pxValue)) {
        return { padding: vw(pxValue) }
      }
      return {}
    },
    'vw-m': (value) => {
      const pxValue = parseFloat(value)
      if (!isNaN(pxValue)) {
        return { margin: vw(pxValue) }
      }
      return {}
    },
  }, {
    values: {},
    type: 'any'
  })

  // 处理内边距相关 - 原始格式
  matchUtilities({
    'p': (value) => {
      const match = value.match(/^(-?\d+(?:\.\d+)?)vw$/)
      if (match) {
        const pxValue = parseFloat(match[1])
        return { padding: vw(pxValue) }
      }
      return {}
    },
    'px': (value) => {
      const match = value.match(/^(-?\d+(?:\.\d+)?)vw$/)
      if (match) {
        const pxValue = parseFloat(match[1])
        return {
          'padding-left': vw(pxValue),
          'padding-right': vw(pxValue)
        }
      }
      return {}
    },
    'py': (value) => {
      const match = value.match(/^(-?\d+(?:\.\d+)?)vw$/)
      if (match) {
        const pxValue = parseFloat(match[1])
        return {
          'padding-top': vw(pxValue),
          'padding-bottom': vw(pxValue)
        }
      }
      return {}
    },
    'pt': (value) => {
      const match = value.match(/^(-?\d+(?:\.\d+)?)vw$/)
      if (match) {
        const pxValue = parseFloat(match[1])
        return { 'padding-top': vw(pxValue) }
      }
      return {}
    },
    'pr': (value) => {
      const match = value.match(/^(-?\d+(?:\.\d+)?)vw$/)
      if (match) {
        const pxValue = parseFloat(match[1])
        return { 'padding-right': vw(pxValue) }
      }
      return {}
    },
    'pb': (value) => {
      const match = value.match(/^(-?\d+(?:\.\d+)?)vw$/)
      if (match) {
        const pxValue = parseFloat(match[1])
        return { 'padding-bottom': vw(pxValue) }
      }
      return {}
    },
    'pl': (value) => {
      const match = value.match(/^(-?\d+(?:\.\d+)?)vw$/)
      if (match) {
        const pxValue = parseFloat(match[1])
        return { 'padding-left': vw(pxValue) }
      }
      return {}
    },
  }, {
    values: {},
    type: 'any'
  })

  // 处理外边距相关
  matchUtilities({
    'm': (value) => {
      const match = value.match(/^(-?\d+(?:\.\d+)?)vw$/)
      if (match) {
        const pxValue = parseFloat(match[1])
        return { margin: vw(pxValue) }
      }
      return {}
    },
    'mx': (value) => {
      const match = value.match(/^(-?\d+(?:\.\d+)?)vw$/)
      if (match) {
        const pxValue = parseFloat(match[1])
        return {
          'margin-left': vw(pxValue),
          'margin-right': vw(pxValue)
        }
      }
      return {}
    },
    'my': (value) => {
      const match = value.match(/^(-?\d+(?:\.\d+)?)vw$/)
      if (match) {
        const pxValue = parseFloat(match[1])
        return {
          'margin-top': vw(pxValue),
          'margin-bottom': vw(pxValue)
        }
      }
      return {}
    },
    'mt': (value) => {
      const match = value.match(/^(-?\d+(?:\.\d+)?)vw$/)
      if (match) {
        const pxValue = parseFloat(match[1])
        return { 'margin-top': vw(pxValue) }
      }
      return {}
    },
    'mr': (value) => {
      const match = value.match(/^(-?\d+(?:\.\d+)?)vw$/)
      if (match) {
        const pxValue = parseFloat(match[1])
        return { 'margin-right': vw(pxValue) }
      }
      return {}
    },
    'mb': (value) => {
      const match = value.match(/^(-?\d+(?:\.\d+)?)vw$/)
      if (match) {
        const pxValue = parseFloat(match[1])
        return { 'margin-bottom': vw(pxValue) }
      }
      return {}
    },
    'ml': (value) => {
      const match = value.match(/^(-?\d+(?:\.\d+)?)vw$/)
      if (match) {
        const pxValue = parseFloat(match[1])
        return { 'margin-left': vw(pxValue) }
      }
      return {}
    },
  }, {
    values: {},
    type: 'any'
  })

  // 处理其他常用属性
  matchUtilities({
    'gap': (value) => {
      const match = value.match(/^(-?\d+(?:\.\d+)?)vw$/)
      if (match) {
        const pxValue = parseFloat(match[1])
        return { gap: vw(pxValue) }
      }
      return {}
    },
    'rounded': (value) => {
      const match = value.match(/^(-?\d+(?:\.\d+)?)vw$/)
      if (match) {
        const pxValue = parseFloat(match[1])
        return { 'border-radius': vw(pxValue) }
      }
      return {}
    },
    'top': (value) => {
      const match = value.match(/^(-?\d+(?:\.\d+)?)vw$/)
      if (match) {
        const pxValue = parseFloat(match[1])
        return { top: vw(pxValue) }
      }
      return {}
    },
    'right': (value) => {
      const match = value.match(/^(-?\d+(?:\.\d+)?)vw$/)
      if (match) {
        const pxValue = parseFloat(match[1])
        return { right: vw(pxValue) }
      }
      return {}
    },
    'bottom': (value) => {
      const match = value.match(/^(-?\d+(?:\.\d+)?)vw$/)
      if (match) {
        const pxValue = parseFloat(match[1])
        return { bottom: vw(pxValue) }
      }
      return {}
    },
    'left': (value) => {
      const match = value.match(/^(-?\d+(?:\.\d+)?)vw$/)
      if (match) {
        const pxValue = parseFloat(match[1])
        return { left: vw(pxValue) }
      }
      return {}
    },
  }, {
    values: {},
    type: 'any'
  })

  // 处理字间距 tracking-[数字vw] - 使用 matchUtilities 动态生成
  matchUtilities({
    'tracking': (value) => {
      const match = value.match(/^(-?\d+(?:\.\d+)?)vw$/)
      if (match) {
        const pxValue = parseFloat(match[1])
        return { 'letter-spacing': vw(pxValue) }
      }
      return {}
    },
  }, {
    values: {},
    type: 'any'
  })

  // 添加一些预定义的测试类来验证插件是否工作
  addUtilities({
    '.text-vw-12': {
      'font-size': 'calc(12 * 100vw / var(--base-width)) !important'
    },
    '.text-vw-14': {
      'font-size': 'calc(14 * 100vw / var(--base-width)) !important'
    },
    '.text-vw-16': {
      'font-size': 'calc(16 * 100vw / var(--base-width)) !important'
    },
    '.text-vw-18': {
      'font-size': 'calc(18 * 100vw / var(--base-width)) !important'
    },
    '.text-vw-24': {
      'font-size': 'calc(24 * 100vw / var(--base-width)) !important'
    },
    '.text-vw-32': {
      'font-size': 'calc(32 * 100vw / var(--base-width)) !important'
    },
    '.w-vw-100': {
      'width': 'calc(100 * 100vw / var(--base-width))'
    },
    '.w-vw-200': {
      'width': 'calc(200 * 100vw / var(--base-width))'
    },
    '.h-vw-50': {
      'height': 'calc(50 * 100vw / var(--base-width))'
    },
    '.h-vw-100': {
      'height': 'calc(100 * 100vw / var(--base-width))'
    }
  })

  // 强制覆盖 Tailwind 内置的 text-[数字vw] 类
  // 我们需要在所有其他处理完成后添加这些覆盖规则
  const textVwOverrides = {}

  // 从现有的 JSX 文件中提取所有使用的 text-[数字vw] 值
  const commonTextVwValues = [12, 14, 16, 18, 20, 24, 32]

  commonTextVwValues.forEach(value => {
    // 使用正确的 CSS 转义语法
    textVwOverrides[`.text-\\[${value}vw\\]`] = {
      'font-size': `${vw(value)} !important`
    }
  })

  addUtilities(textVwOverrides)

  console.log('🎯 VW Plugin loaded successfully!')
  console.log('✅ 推荐使用: vw-w-[数字], vw-h-[数字], vw-p-[数字], vw-m-[数字]')
  console.log('📱 响应式断点: 手机(390px) / 平板(1024px) / PC(1920px)')
  console.log('💡 数字直接对应设计稿像素值')
})

module.exports = vwPlugin
module.exports.baseWidths = baseWidths
module.exports.vw = vw
