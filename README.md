# 协作数字雨可视化系统

一个震撼的《骇客帝国》风格协作事件可视化系统，通过动态数字雨效果实时展示企业内部协作活动。

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Platform](https://img.shields.io/badge/platform-Web-lightgrey.svg)

## 项目简介

本系统以《骇客帝国》经典的数字雨效果为灵感，将企业协作事件可视化为动态下落的字符雨。每一滴"雨滴"代表一次协作事件，落地时展示详细信息，帮助团队实时监控组织协作动态。

## 技术栈

### 后端
- **Spring Boot 3.2.0** - Java Web 框架
- **Spring Data JPA** - 数据持久层
- **MySQL 8.0** - 关系型数据库
- **Java 17** - 编程语言
- **Maven** - 项目构建工具

### 前端
- **Next.js 14** - React 框架
- **React 18** - UI 库
- **TypeScript** - 类型安全
- **TailwindCSS** - CSS 框架
- **Canvas API** - 2D 绘图

## 功能特性

### 核心功能
- 🌧️ **震撼数字雨效果** - 《骇客帝国》风格的动态字符雨
- ⚡ **实时事件展示** - 实时加载和展示协作事件
- 🎨 **颜色编码** - 根据事件强度和类型动态着色
- 📊 **事件统计面板** - 展示最近事件和统计数据
- 🎬 **落地动画** - 事件落地时平滑展示详细信息
- 🎮 **交互控制** - 暂停/恢复动画，生成模拟数据
- 📱 **响应式设计** - 适配不同屏幕尺寸

### 事件类型与颜色
| 事件类型 | 颜色 | 说明 |
|---------|------|------|
| 审批 | 蓝色 | 审批流程相关事件 |
| 协作 | 绿色 | 团队协作活动 |
| 消息 | 紫色 | 即时消息通讯 |
| 会议 | 黄色 | 会议安排和记录 |
| 文档共享 | 粉色 | 文件和文档协作 |
| 任务分配 | 橙色 | 工作任务分发 |

### 视觉效果
- **动态字符雨** - 日文片假名 + 英文数字组合
- **强度渐变** - 根据事件强度调整颜色饱和度
- **平滑动画** - 使用 requestAnimationFrame 保证流畅度
- **毛玻璃 UI** - 现代化的毛玻璃效果面板
- **高性能渲染** - 限制最大雨滴数量，优化 Canvas 渲染

## 快速开始

### 前置要求

- **后端**: Java 17+, Maven 3.8+, MySQL 8.0+
- **前端**: Node.js 18+, npm 或 pnpm

### 1. 克隆项目

```bash
git clone https://github.com/woshihepengyu/collaboration-rain.git
cd collaboration-rain
```

### 2. 后端部署

#### 创建数据库

```sql
CREATE DATABASE collaboration_rain CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

#### 配置数据库连接

编辑 `backend/src/main/resources/application.yml`:

```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/collaboration_rain?useSSL=false&serverTimezone=UTC&allowPublicKeyRetrieval=true
    username: root
    password: your_password
```

#### 启动后端服务

```bash
cd backend

# 使用 Maven 启动
mvn spring-boot:run

# 或先打包再运行
mvn clean package
java -jar target/collaboration-rain-1.0.0.jar
```

后端服务将在 `http://localhost:8082` 启动

#### 生成模拟数据

```bash
curl -X POST http://localhost:8082/api/rain/events/generate-mock
```

### 3. 前端部署

```bash
cd frontend

# 安装依赖
npm install
# 或
pnpm install

# 启动开发服务器
npm run dev
# 或
pnpm dev
```

前端应用将在 `http://localhost:3000` 启动

#### 构建生产版本

```bash
npm run build
npm start
```

## 项目结构

```
collaboration-rain/
├── backend/                          # 后端服务
│   ├── src/main/java/com/oa/rain/
│   │   ├── CollaborationRainApplication.java  # 主启动类
│   │   ├── controller/              # 控制器
│   │   ├── service/                 # 服务层
│   │   ├── repository/              # 数据访问层
│   │   ├── entity/                  # 实体类
│   │   └── dto/                     # 数据传输对象
│   ├── src/main/resources/
│   │   └── application.yml         # 配置文件
│   └── pom.xml                      # Maven 配置
├── frontend/                         # 前端应用
│   ├── src/
│   │   ├── app/
│   │   │   ├── globals.css         # 全局样式
│   │   │   ├── layout.tsx          # 布局组件
│   │   │   └── page.tsx            # 主页面
│   │   └── components/
│   │       └── MatrixRain.tsx      # 数字雨组件
│   ├── package.json                 # 依赖配置
│   ├── tsconfig.json                # TypeScript 配置
│   ├── tailwind.config.ts           # TailwindCSS 配置
│   └── next.config.js               # Next.js 配置
└── README.md                        # 项目文档
```

## API 接口

### 获取所有事件
```
GET /api/rain/events
```

### 获取最近N小时的事件
```
GET /api/rain/events/recent/{hours}
```

### 根据类型获取事件
```
GET /api/rain/events/type/{type}
```

### 生成模拟事件
```
POST /api/rain/events/generate-mock
```

### 添加新事件
```
POST /api/rain/events
Content-Type: application/json

{
  "fromEmployeeId": 1,
  "fromEmployeeName": "张三",
  "toEmployeeId": 2,
  "toEmployeeName": "李四",
  "fromDepartment": "技术研发部",
  "toDepartment": "产品部",
  "eventType": "协作",
  "intensity": 75,
  "description": "发起协作邀请"
}
```

## 数据库表结构

### collaboration_events (协作事件表)
| 字段 | 类型 | 说明 |
|------|------|------|
| id | BIGINT | 主键 |
| fromEmployeeId | BIGINT | 发起人ID |
| fromEmployeeName | VARCHAR | 发起人姓名 |
| toEmployeeId | BIGINT | 接收人ID |
| toEmployeeName | VARCHAR | 接收人姓名 |
| fromDepartment | VARCHAR | 发起人部门 |
| toDepartment | VARCHAR | 接收人部门 |
| eventType | VARCHAR | 事件类型 |
| intensity | INT | 事件强度 (0-100) |
| description | VARCHAR | 事件描述 |
| eventTime | DATETIME | 事件时间 |

## 开发说明

### 后端开发
- 遵循 Google Java Style Guide
- 使用 Lombok 简化代码
- RESTful API 设计规范

```bash
# 运行测试
cd backend
mvn test

# 构建项目
mvn clean package
```

### 前端开发
- 使用 ESLint + Prettier 代码规范
- TypeScript 严格模式
- 组件化开发

```bash
# 运行测试
cd frontend
npm test

# 构建生产版本
npm run build
```

## 性能优化

### Canvas 动画优化
- 使用 `requestAnimationFrame` 保证 60fps 流畅度
- 批量渲染优化，减少绘制次数
- 限制最大雨滴数量（150个）避免性能问题
- 及时清理超时雨滴，防止内存泄漏

### 后端性能
- 数据库索引优化
- 分页查询大数据集
- 缓存常用数据

## 常见问题

### Q1: 后端连接数据库失败？
检查 MySQL 服务是否启动，用户名密码是否正确，端口是否开放。

### Q2: 前端无法连接后端 API？
确保后端服务已在 `http://localhost:8082` 启动，并检查前端 API 配置。

### Q3: 数字雨动画卡顿？
检查浏览器性能，减少雨滴数量，或使用更强大的设备。

### Q4: 端口冲突？
修改配置文件中的端口设置：
- 后端: `backend/src/main/resources/application.yml` 中的 `server.port`
- 前端: `frontend/package.json` 中的 `dev` 脚本

## 预览

项目提供震撼的视觉效果：
- 🌧️ 动态字符雨实时展示协作事件
- 🎨 根据事件类型和强度动态着色
- 📊 统计面板展示最近事件
- 🎬 落地动画展示详细信息

## 贡献

欢迎提交 Issue 和 Pull Request！

## 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

## 联系方式

如有问题或建议，欢迎通过以下方式联系：
- GitHub Issues: https://github.com/woshihepengyu/collaboration-rain/issues

## 致谢

灵感来源于《骇客帝国》经典的数字雨场景 🎬
