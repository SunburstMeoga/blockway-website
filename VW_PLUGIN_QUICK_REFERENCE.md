# 🎯 VW 插件快速参考

## 基本语法

```jsx
// ✅ 推荐格式（无警告）
<div className="vw-w-[300] vw-h-[200] vw-p-[20] vw-m-[16]">
  <h1 className="text-[24vw]">标题</h1>
</div>
```

## 支持的属性

| 属性类型 | 语法 | 示例 |
|---------|------|------|
| 宽度 | `vw-w-[数字]` | `vw-w-[300]` |
| 高度 | `vw-h-[数字]` | `vw-h-[200]` |
| 内边距 | `vw-p-[数字]` | `vw-p-[20]` |
| 外边距 | `vw-m-[数字]` | `vw-m-[16]` |
| 上外边距 | `vw-mt-[数字]` | `vw-mt-[12]` |
| 下外边距 | `vw-mb-[数字]` | `vw-mb-[12]` |
| 左外边距 | `vw-ml-[数字]` | `vw-ml-[8]` |
| 右外边距 | `vw-mr-[数字]` | `vw-mr-[8]` |
| 水平外边距 | `vw-mx-[数字]` | `vw-mx-[16]` |
| 垂直外边距 | `vw-my-[数字]` | `vw-my-[12]` |
| 字体大小 | `text-[数字vw]` | `text-[24vw]` |

## 响应式断点

| 设备 | 屏幕宽度 | 基准宽度 | 效果 |
|------|---------|---------|------|
| 📱 手机 | < 1024px | 390px | 较大 |
| 📟 平板 | 1024-1279px | 1024px | 中等 |
| 💻 PC | ≥ 1280px | 1920px | 较小 |

## 核心原则

1. **数字 = 设计稿像素值**
2. **优先使用自定义前缀**
3. **可与普通 Tailwind 类混用**
4. **避免过小或过大数值**

## 常用组合

```jsx
// 卡片
<div className="vw-w-[350] vw-p-[20] bg-white rounded-lg shadow-md">

// 按钮
<button className="vw-px-[24] vw-py-[12] text-[16vw] bg-blue-500 text-white rounded-lg">

// 输入框
<input className="vw-w-[300] vw-p-[16] text-[16vw] border rounded-lg">
```
