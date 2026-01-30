# 协作数字雨 - 前端

OA 协作数字雨可视化系统的前端应用。

## 技术栈

- Next.js 14
- React 18
- TypeScript
- TailwindCSS
- Canvas API

## 功能特性

- 震撼的《骇客帝国》风格数字雨效果
- 实时展示协作事件
- 事件落地动画
- 按强度颜色编码
- 最近事件展示面板
- 响应式设计

## 视觉效果

- 黑色背景配合绿色字符雨
- 根据事件强度调整颜色（绿色 → 蓝色 → 紫色 → 橙色 → 红色）
- 平滑的下落动画
- 事件落地时显示详细信息
- 毛玻璃效果的UI面板

## 快速开始

### 前置要求

- Node.js 18+
- npm 或 pnpm

### 1. 安装依赖

```bash
cd collaboration-rain-frontend

npm install
# 或
pnpm install
```

### 2. 启动开发服务器

```bash
npm run dev
# 或
pnpm dev
```

访问: http://localhost:3000

### 3. 构建生产版本

```bash
npm run build
npm start
```

## 项目结构

```
collaboration-rain-frontend/
├── src/
│   ├── app/
│   │   ├── globals.css      # 全局样式
│   │   ├── layout.tsx       # 布局组件
│   │   └── page.tsx         # 主页面
│   └── components/
│       └── MatrixRain.tsx   # 数字雨组件
├── public/                  # 静态资源
├── package.json             # 依赖配置
├── tsconfig.json            # TypeScript 配置
├── tailwind.config.ts       # TailwindCSS 配置
└── next.config.js           # Next.js 配置
```

## 功能说明

### 事件类型
- 审批 (蓝色)
- 协作 (绿色)
- 消息 (紫色)
- 会议 (黄色)
- 文档共享 (粉色)
- 任务分配 (橙色)

### 交互功能
- 实时数字雨动画
- 事件落地展示
- 生成模拟数据
- 暂停/恢复动画
- 统计面板展示

### 视觉特点
- 字符使用日文片假名 + 英文数字
- 颜色根据事件强度变化
- 毛玻璃效果UI
- 响应式布局

## API 配置

后端 API 地址默认为: `http://localhost:8082/api/rain`

如需修改，请编辑 `src/app/page.tsx` 中的 API 地址。

## 开发说明

### 代码风格
- 使用 ESLint + Prettier
- TypeScript 严格模式
- 组件化开发

### Canvas 动画优化
- 使用 requestAnimationFrame
- 批量渲染优化
- 内存管理（限制最大雨滴数）

## 性能优化

- 限制最大雨滴数量（150个）
- 使用 requestAnimationFrame 保证流畅度
- 清理超时雨滴避免内存泄漏
- 优化的 Canvas 渲染

## 许可证

MIT
