# 全国同城生活服务平台

<div align="center">

🏙️ **一个完整的本地生活服务平台**

[![Next.js](https://img.shields.io/badge/Next.js-14-black)](https://nextjs.org/)
[![NestJS](https://img.shields.io/badge/NestJS-10-red)](https://nestjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-15-blue)](https://www.postgresql.org/)
[![Prisma](https://img.shields.io/badge/Prisma-5-blueviolet)](https://www.prisma.io/)
[![TailwindCSS](https://img.shields.io/badge/TailwindCSS-3-38bdf8)](https://tailwindcss.com/)

</div>

## ✨ 项目简介

这是一个功能完整的全国同城生活服务平台，提供家政、跑腿、外卖、维修等本地生活服务。项目采用现代化技术栈，包含用户端、商家端、管理后台三个前端应用和完整的后端API服务。

### 🎯 核心功能

- 🏘️ **城市级数据体系** - 支持省/市/区县/乡镇/村五级地理数据
- 🛍️ **服务预订系统** - 家政、跑腿、外卖、维修等多品类服务
- 🗺️ **地图集成** - 公共设施、商家位置、景点展示
- 📝 **内容系统** - 本地攻略、用户分享、内容审核
- 🎯 **任务系统** - 每日任务、成长任务、积分奖励
- 💰 **裂变系统** - 邀请奖励、分享统计
- 👥 **用户贡献** - 数据提交、审核流程
- 📊 **数据统计** - 物价指数、消费水平分析

## 🏗️ 项目架构

```
city-life-platform/
├── apps/
│   ├── api/              # NestJS 后端服务
│   ├── user-app/         # 用户端 Next.js
│   ├── merchant-app/     # 商家端 Next.js
│   └── admin-app/        # 管理后台 Next.js
├── packages/
│   ├── database/         # Prisma数据库
│   ├── ui/               # 共享UI组件
│   └── types/            # TypeScript类型
└── README.md
```

## 🛠️ 技术栈

### 前端
- **框架**: Next.js 14 (App Router)
- **UI库**: React 18
- **样式**: TailwindCSS 3
- **状态管理**: React Context + SWR
- **地图**: 高德地图 JS API

### 后端
- **框架**: NestJS 10
- **数据库**: PostgreSQL 15+
- **ORM**: Prisma 5
- **认证**: JWT + Refresh Token
- **验证**: class-validator
- **密码**: BCrypt

### 基础设施
- **文件存储**: Supabase Storage
- **部署**: Vercel (前端) + Railway (后端)

## 📦 快速开始

### 前置要求

- Node.js 18+
- PostgreSQL 15+
- npm 或 yarn

### 1. 安装依赖

```bash
# 克隆项目
git clone <repository-url>
cd city-life-platform

# 安装根依赖
npm install

# 安装所有子项目依赖
npm run install:all
```

### 2. 配置数据库

```bash
# 进入数据库包目录
cd packages/database

# 复制环境变量模板
cp .env.example .env

# 编辑 .env 文件，填入你的数据库连接信息
# DATABASE_URL="postgresql://username:password@localhost:5432/citylife"

# 生成 Prisma Client
npm run db:generate

# 推送数据库结构
npm run db:push

# 填充初始数据
npm run db:seed
```

### 3. 配置后端 API

```bash
cd apps/api

# 复制环境变量
cp .env.example .env

# 编辑 .env，配置：
# - DATABASE_URL
# - JWT_SECRET
# - REFRESH_TOKEN_SECRET
# - AMAP_KEY (高德地图)
# - SUPABASE_URL 和 SUPABASE_KEY
```

### 4. 启动开发服务器

```bash
# 后端 API (端口 3000)
npm run dev:api

# 用户端 (端口 3001)
npm run dev:user

# 商家端 (端口 3002)
npm run dev:merchant

# 管理后台 (端口 3003)
npm run dev:admin
```

现在你可以访问：
- 用户端: http://localhost:3001
- API文档: http://localhost:3000/api
- 数据库管理: `npm run db:studio`

## 📋 数据库设计

项目包含 20+ 数据表，主要模块：

### 用户系统
- `User` - 用户表
- `Admin` - 管理员表

### 商家系统
- `Merchant` - 商家表
- `ServiceCategory` - 服务分类
- `ServiceItem` - 具体服务
- `Order` - 订单表
- `Payment` - 支付记录

### 地理位置
- `City` - 城市表
- `District` - 区县表
- `Township` - 乡镇表
- `Village` - 村级信息
- `Location` - 地点（厕所、商店等）
- `EventFair` - 集市活动
- `CityProfile` - 城市概况

### 内容系统
- `Content` - 攻略文章
- `Contribution` - 用户贡献
- `AuditLog` - 审核日志

### 任务奖励
- `Task` - 任务表
- `Reward` - 奖励表
- `UserTaskRecord` - 任务记录
- `UserRewardRecord` - 奖励记录
- `ShareRecord` - 分享记录

完整 Schema 请查看: `packages/database/prisma/schema.prisma`

## 🔌 API 端点

### 认证相关
- `POST /api/auth/register` - 用户注册
- `POST /api/auth/login` - 登录
- `POST /api/auth/refresh` - 刷新Token
- `POST /api/auth/verify-phone` - 手机验证

### 用户相关
- `GET /api/users/profile` - 个人信息
- `PUT /api/users/profile` - 更新信息
- `GET /api/users/tasks` - 我的任务
- `GET /api/users/orders` - 我的订单

### 服务相关
- `GET /api/services/categories` - 服务分类
- `GET /api/services` - 服务列表
- `GET /api/services/:id` - 服务详情

### 订单相关
- `POST /api/orders` - 创建订单
- `PUT /api/orders/:id/cancel` - 取消订单

###城市相关
- `GET /api/cities` - 城市列表
- `GET /api/cities/:id` - 城市详情
- `GET /api/cities/:id/profile` - 城市概况
- `GET /api/cities/:id/events` - 城市活动

### 地图相关
- `GET /api/locations/nearby` - 附近地点
- `GET /api/locations/city/:cityId` - 城市地点

### 任务相关
- `GET /api/tasks` - 任务列表
- `GET /api/tasks/daily` - 每日任务
- `POST /api/tasks/complete` - 完成任务

### 内容相关
- `GET /api/content` - 攻略列表
- `GET /api/content/:id` - 攻略详情
- `POST /api/content/contributions` - 提交贡献

详细 API 文档请启动后端服务后查看 Swagger 文档。

## 🎨 前端特色

### 用户端页面
- ✅ 城市选择首页
- ✅ 城市详情页（物价、热门地点、活动）
- ⏳ 服务分类和详情
- ⏳ 地图页面
- ⏳ 攻略内容页面
- ✅ 任务中心
- ⏳ 奖励中心
- ⏳ 用户个人中心
- ⏳ 登录注册

### 设计特点
- 🎨 现代化渐变色设计
- ✨ 流畅的动画效果
- 📱 完全响应式布局
- 🌙 支持暗色模式
- 💎 玻璃态效果 (Glassmorphism)
- 🎭 自定义滚动条
- ⚡ 优化的性能

## 📱 商家端 (计划中)
- 商家入驻
- 服务管理
- 订单管理
- 收入统计
- 店铺设置

## 🔧 管理后台 (计划中)
- 用户管理
- 商家审核
- 服务管理
- 内容审核
- 数据统计
- 权限管理

## 🚀 部署

### 前端部署 (Vercel)

```bash
# 部署用户端
cd apps/user-app
vercel --prod

# 部署商家端
cd apps/merchant-app
vercel --prod

# 部署管理后台
cd apps/admin-app
vercel --prod
```

### 后端部署 (Railway)

```bash
cd apps/api
railway up
```

### 数据库迁移

```bash
cd packages/database
npx prisma migrate deploy
```

## 🤝 贡献指南

欢迎贡献代码！请遵循以下步骤：

1. Fork 本仓库
2. 创建特性分支 (`git checkout -b feature/AmazingFeature`)
3. 提交更改 (`git commit -m 'Add some AmazingFeature'`)
4. 推送到分支 (`git push origin feature/AmazingFeature`)
5. 开启 Pull Request

## 📄 许可证

MIT License

## 👨‍💻 作者

由 AI 自动生成的完整项目模板

## 🙏 致谢

- Next.js 团队
- NestJS 团队
- Prisma 团队
- TailwindCSS 团队

---

<div align="center">

**[⬆ 回到顶部](#全国同城生活服务平台)**

Made with ❤️ by AI

</div>
