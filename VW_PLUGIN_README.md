# Tailwind VW Plugin 使用说明

## 概述

这个 Tailwind CSS 插件实现了基于视口宽度的响应式单位系统，让你可以直接在 Tailwind 类名中使用设计稿的像素值，插件会自动根据不同设备进行适配。

## 功能特性

### 1. 多设备基准宽度配置

- **手机端** (< 1024px): 基准宽度 390px
- **平板端** (1024px - 1279px): 基准宽度 1024px
- **PC 端** (≥ 1280px): 基准宽度 1920px

### 2. 动态 vw 计算

使用 CSS 变量和 calc 函数实现：`calc(数值 * 100vw / var(--base-width))`

### 3. 支持的 CSS 属性

插件为以下属性提供 vw 单位支持：

#### 尺寸相关

- `w-[120vw]` - 宽度
- `h-[80vw]` - 高度

#### 字体相关

- `text-[16vw]` - 字体大小
- `leading-[20vw]` - 行高
- `tracking-[2vw]` - 字间距（支持负值：`tracking-[-1vw]`）

#### 间距相关

- `p-[10vw]` - 内边距
- `px-[10vw]` - 水平内边距
- `py-[10vw]` - 垂直内边距
- `pt-[10vw]` - 上内边距
- `pr-[10vw]` - 右内边距
- `pb-[10vw]` - 下内边距
- `pl-[10vw]` - 左内边距
- `m-[10vw]` - 外边距（支持负值：`m-[-10vw]`）
- `mx-[10vw]` - 水平外边距
- `my-[10vw]` - 垂直外边距
- `mt-[10vw]` - 上外边距
- `mr-[10vw]` - 右外边距
- `mb-[10vw]` - 下外边距
- `ml-[10vw]` - 左外边距
- `gap-[8vw]` - 网格/弹性布局间距

#### 定位相关

- `top-[20vw]` - 顶部定位
- `right-[20vw]` - 右侧定位
- `bottom-[20vw]` - 底部定位
- `left-[20vw]` - 左侧定位

#### 其他

- `rounded-[8vw]` - 圆角

## 使用示例

### 基础用法

```html
<!-- 宽度为设计稿中 120px 对应的 vw 值 -->
<div class="w-[120vw] h-[80vw]">
  <!-- 字体大小为设计稿中 16px 对应的 vw 值 -->
  <p class="text-[16vw] leading-[24vw]">响应式文字</p>
</div>

<!-- 内边距为设计稿中 20px 对应的 vw 值 -->
<div class="p-[20vw] rounded-[8vw]">
  <h1 class="text-[24vw] tracking-[1vw]">标题</h1>
</div>
```

### 预定义类（用于测试）

插件还提供了一些预定义的类用于测试：

```html
<!-- 字体大小 -->
<p class="text-vw-12">12vw 文字</p>
<p class="text-vw-14">14vw 文字</p>
<p class="text-vw-16">16vw 文字</p>
<p class="text-vw-18">18vw 文字</p>
<p class="text-vw-24">24vw 文字</p>
<p class="text-vw-32">32vw 文字</p>

<!-- 尺寸 -->
<div class="w-vw-100 h-vw-50">100vw × 50vw</div>
<div class="w-vw-200 h-vw-100">200vw × 100vw</div>
```

### 响应式布局示例

```html
<div class="p-[20vw] bg-blue-50">
  <h1 class="text-[24vw] font-bold mb-[16vw]">响应式标题</h1>

  <div class="grid grid-cols-2 gap-[16vw]">
    <div class="bg-white p-[12vw] rounded-[6vw]">
      <p class="text-[14vw]">卡片内容</p>
    </div>
    <div class="bg-white p-[12vw] rounded-[6vw]">
      <p class="text-[14vw]">卡片内容</p>
    </div>
  </div>
</div>
```

### 定位示例

```html
<div class="relative h-[200vw] bg-gray-100">
  <div
    class="absolute top-[20vw] left-[20vw] w-[60vw] h-[60vw] bg-blue-500 rounded-[8vw]"
  >
    <span class="text-[12vw] text-white">绝对定位元素</span>
  </div>
</div>
```

## 工作原理

1. **CSS 变量设置**：插件根据媒体查询在不同断点设置 `--base-width` 变量
2. **动态计算**：将设计稿中的像素值转换为相对于当前设备基准宽度的 vw 值
3. **自动适配**：在不同设备上自动使用对应的基准宽度进行计算

## 优势

- **简化开发**：直接使用设计稿中的像素值，无需手动计算
- **真正响应式**：根据设备类型自动适配，不是简单的等比缩放
- **动态生成**：使用 `matchUtilities` 动态生成 CSS 类，支持任意数值
- **完整支持**：覆盖了常用的所有 CSS 属性
- **负值支持**：外边距和字间距支持负值

## 注意事项

1. vw 值应该对应设计稿中的像素值
2. 插件会自动处理不同设备的适配，无需额外配置
3. 支持小数值，如 `text-[14.5vw]`
4. 负值语法：`m-[-10vw]`、`tracking-[-1vw]`

## 测试页面

项目中提供了多个测试页面来验证插件功能：

- `/vw-test` - 完整功能演示
- `/simple-vw-test` - 简化版测试
- `/css-test` - CSS 变量状态检查
- `/inline-test` - 内联样式对比测试
- `/predefined-test` - 预定义类测试

## 故障排除

### 1. 样式没有生效

如果你发现 VW 类没有生效（比如 `text-[16vw]` 显示为默认的 16px），请检查：

1. **插件是否正确加载**：

   - 检查开发服务器控制台是否显示 "VW Plugin loaded!" 和相关日志
   - 确保 `tailwind.config.js` 中正确导入了插件

2. **CSS 变量是否设置**：

   - 在浏览器开发者工具中检查 `:root` 元素
   - 应该能看到 `--base-width` 变量根据屏幕尺寸变化

3. **尝试预定义类**：

   - 使用 `text-vw-16` 等预定义类测试
   - 如果预定义类有效但任意值类无效，说明 `matchUtilities` 配置有问题

4. **检查生成的 CSS**：

   - 在开发者工具中查看元素的计算样式
   - 应该能看到类似 `calc(16 * 100vw / var(--base-width))` 的值

5. **常见问题 - 只有预定义类有效**：

   - 这通常是因为 `matchUtilities` 缺少 `values: {}` 配置
   - 确保每个 `matchUtilities` 调用都包含 `values: {}` 参数
   - 重启开发服务器后重新测试

### 2. 响应式不工作

如果在不同设备上看不到响应式效果：

1. **检查媒体查询**：

   - 确保 CSS 变量在不同断点下有不同的值
   - 手机端: 390, 平板端: 1024, PC 端: 1920

2. **清除缓存**：
   - 重启开发服务器
   - 清除浏览器缓存

### 3. 构建后不工作

如果开发环境正常但构建后不工作：

1. **检查 Tailwind 配置**：

   - 确保 `content` 配置包含了所有使用 VW 类的文件
   - 确保插件在生产构建中也被包含

2. **检查 CSS 变量**：
   - 确保生产环境的 CSS 包含了 CSS 变量定义
