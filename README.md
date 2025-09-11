# Responsive Frontend

A modern React frontend project built with Vite and configured with all the requested features.

## Features

- ✅ **React** (without TypeScript)
- ✅ **Vite** for fast development and building
- ✅ **Tailwind CSS 3.x** for styling
- ✅ **Custom VW Plugin** for responsive design with viewport units
- ✅ **React Router** for navigation
- ✅ **Zustand** for state management
- ✅ **i18next** for internationalization (English/Chinese)
- ✅ **Yarn** package manager
- ✅ **.gitignore** file included

## Getting Started

### Prerequisites

- Node.js (version 16 or higher)
- Yarn package manager

### Installation

1. Navigate to the project directory:

   ```bash
   cd responsive-front-end
   ```

2. Install dependencies:

   ```bash
   yarn
   ```

3. Start the development server:

   ```bash
   yarn dev
   ```

4. Open your browser and visit `http://localhost:5173` (or the port shown in terminal)

5. Visit `/vw-test` to see the VW Plugin demo

### Available Scripts

- `yarn dev` - Start development server
- `yarn build` - Build for production
- `yarn preview` - Preview production build
- `yarn lint` - Run ESLint

## 🎯 自定义 VW 插件使用指南

本项目包含一个自定义的 Tailwind CSS 插件，用于实现基于视口宽度的响应式设计。

### 📋 快速开始

**推荐使用自定义前缀格式**（无警告，语义清晰）：

```jsx
// ✅ 推荐：自定义前缀格式
<div className="vw-w-[375] vw-h-[200] vw-p-[20] vw-m-[16]">
  <h1 className="text-[24vw] vw-mb-[12]">标题</h1>
  <p className="text-[16vw] vw-p-[8]">内容文本</p>
</div>
```

### 🎨 支持的属性类型

#### 尺寸属性

- `vw-w-[数字]` - 宽度 (width)
- `vw-h-[数字]` - 高度 (height)

#### 间距属性

- `vw-p-[数字]` - 内边距 (padding)
- `vw-m-[数字]` - 外边距 (margin)
- `vw-mt-[数字]` - 上外边距 (margin-top)
- `vw-mb-[数字]` - 下外边距 (margin-bottom)
- `vw-ml-[数字]` - 左外边距 (margin-left)
- `vw-mr-[数字]` - 右外边距 (margin-right)
- `vw-mx-[数字]` - 水平外边距 (margin-left & margin-right)
- `vw-my-[数字]` - 垂直外边距 (margin-top & margin-bottom)

#### 字体大小（使用传统格式）

- `text-[数字vw]` - 字体大小，如 `text-[24vw]`

### 📱 响应式断点系统

插件会根据屏幕尺寸自动调整基准宽度：

| 设备类型  | 屏幕宽度        | 基准宽度 | 示例效果              |
| --------- | --------------- | -------- | --------------------- |
| 📱 手机端 | < 1024px        | 390px    | `vw-w-[200]` ≈ 51.3vw |
| 📟 平板端 | 1024px - 1279px | 1024px   | `vw-w-[200]` ≈ 19.5vw |
| 💻 PC 端  | ≥ 1280px        | 1920px   | `vw-w-[200]` ≈ 10.4vw |

### 💡 使用原则

1. **数字直接对应设计稿像素值**

   ```jsx
   // 设计稿中元素宽度是 300px
   <div className="vw-w-[300]">...</div>
   ```

2. **优先使用自定义前缀格式**

   ```jsx
   // ✅ 推荐
   <div className="vw-w-[200] vw-h-[100]">

   // ⚠️ 可用但有警告
   <div className="w-[200vw] h-[100vw]">
   ```

3. **字体大小保持传统格式**
   ```jsx
   // ✅ 字体大小使用传统格式
   <h1 className="text-[24vw]">标题</h1>
   ```

### 🚀 实际应用示例

#### 移动端卡片组件

```jsx
function MobileCard({ title, content, image }) {
  return (
    <div className="vw-w-[350] vw-p-[20] vw-m-[16] bg-white rounded-lg shadow-md">
      <img
        src={image}
        className="vw-w-[310] vw-h-[200] object-cover rounded-lg vw-mb-[16]"
        alt={title}
      />
      <h2 className="text-[20vw] font-bold vw-mb-[8] text-gray-800">{title}</h2>
      <p className="text-[14vw] text-gray-600 leading-relaxed">{content}</p>
    </div>
  );
}
```

#### 响应式按钮组件

```jsx
function ResponsiveButton({ children, variant = "primary" }) {
  const baseClasses =
    "vw-px-[24] vw-py-[12] rounded-lg font-medium text-[16vw] transition-colors";
  const variantClasses = {
    primary: "bg-blue-500 text-white hover:bg-blue-600",
    secondary: "bg-gray-200 text-gray-800 hover:bg-gray-300",
  };

  return (
    <button className={`${baseClasses} ${variantClasses[variant]}`}>
      {children}
    </button>
  );
}
```

#### 表单输入组件

```jsx
function FormInput({ label, placeholder, type = "text" }) {
  return (
    <div className="vw-mb-[20]">
      <label className="block text-[14vw] font-medium text-gray-700 vw-mb-[8]">
        {label}
      </label>
      <input
        type={type}
        placeholder={placeholder}
        className="vw-w-[350] vw-p-[16] text-[16vw] border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
      />
    </div>
  );
}
```

### ⚠️ 注意事项

1. **避免过小的数值**

   ```jsx
   // ❌ 避免：过小的数值在大屏幕上可能不可见
   <div className="vw-w-[2] vw-h-[1]">

   // ✅ 推荐：使用合理的最小值
   <div className="vw-w-[8] vw-h-[4]">
   ```

2. **大数值的处理**

   ```jsx
   // ⚠️ 注意：超大数值可能在小屏幕上溢出
   <div className="vw-w-[2000]"> // 在手机上会超出屏幕

   // ✅ 推荐：结合 max-width 使用
   <div className="vw-w-[800] max-w-full">
   ```

3. **与普通 Tailwind 类混合使用**
   ```jsx
   // ✅ 完全支持混合使用
   <div className="vw-w-[300] vw-p-[20] bg-blue-500 rounded-lg shadow-md hover:shadow-lg transition-shadow">
     <h1 className="text-[24vw] text-white font-bold">混合使用示例</h1>
   </div>
   ```

### 🔧 技术原理

插件通过 CSS 变量和 calc() 函数实现响应式计算：

```css
/* 自动生成的 CSS */
.vw-w-\[200\] {
  width: calc(200 * 100vw / var(--base-width));
}

/* CSS 变量会根据断点自动切换 */
:root {
  --base-width: 390;
}
@media (min-width: 1024px) {
  :root {
    --base-width: 1024;
  }
}
@media (min-width: 1280px) {
  :root {
    --base-width: 1920;
  }
}
```

## Project Structure

```
src/
├── components/
│   ├── Home.jsx          # Home page component
│   ├── About.jsx         # About page component
│   └── Navigation.jsx    # Navigation component
├── i18n.js              # Internationalization configuration
├── store.js             # Zustand state management
├── App.jsx              # Main app component
├── main.jsx             # Entry point
└── index.css            # Tailwind CSS imports
tailwind-vw-plugin.js    # Custom VW plugin for responsive design
tailwind.config.js       # Tailwind configuration with VW plugin
```

## 🌟 项目特性

- **React 状态管理**: 使用 Zustand 实现计数器功能
- **路由导航**: Home 和 About 页面之间的导航
- **国际化支持**: 中英文语言切换功能
- **响应式设计**: 基于 Tailwind CSS 的移动优先设计
- **🎯 自定义 VW 插件**: 基于视口宽度的响应式单位系统

## 🛠️ 开发团队使用指南

### 开始开发前必读

1. **熟悉 VW 插件语法**: 优先使用 `vw-w-[数字]` 格式
2. **理解响应式断点**: 手机(390px) / 平板(1024px) / PC(1920px)
3. **数字对应设计稿**: 设计稿 200px = `vw-w-[200]`
4. **避免传统格式**: 尽量不使用 `w-[200vw]` (会有警告)

### 代码审查检查点

- ✅ 是否使用了自定义前缀格式 (`vw-*`)
- ✅ 数字是否对应设计稿像素值
- ✅ 是否避免了过小或过大的数值
- ✅ 是否正确混合使用了普通 Tailwind 类

### 常见问题解决

**Q: 为什么我的 `w-[200vw]` 有警告？**
A: 使用 `vw-w-[200]` 代替，这是推荐的无警告格式。

**Q: 如何确保在大屏幕上不会过大？**
A: 结合使用 `max-w-*` 类，如 `vw-w-[800] max-w-full`。

**Q: 可以和普通 Tailwind 类混用吗？**
A: 完全可以，如 `vw-w-[300] bg-blue-500 rounded-lg`。
