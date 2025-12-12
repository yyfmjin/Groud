# 快速启动指南

## 🚀 5分钟快速启动

### 第一步：安装依赖

```bash
# 进入项目目录
cd city-life-platform

# 安装根依赖
npm install
```

### 第二步：配置数据库

```bash
# 进入数据库目录
cd packages/database

# 安装依赖
npm install

# 创建环境变量文件
# Windows:
copy .env.example .env
# Mac/Linux:
cp .env.example .env

# 编辑 .env 文件，设置你的PostgreSQL连接:
# DATABASE_URL="postgresql://用户名:密码@localhost:5432/citylife"
```

然后运行数据库迁移：

```bash
# 生成Prisma客户端
npx prisma generate

# 推送数据库结构
npx prisma db push

# 填充初始数据
node seed.js
```

### 第三步：启动后端

```bash
# 进入后端目录
cd ../.. && cd apps/api

# 安装依赖
npm install

# 创建环境变量
copy .env.example .env  # Windows
# 或 cp .env.example .env  # Mac/Linux

# 编辑 .env，至少配置：
# DATABASE_URL (与上面相同)
# JWT_SECRET (随机字符串)
# REFRESH_TOKEN_SECRET (随机字符串)

# 启动开发服务器
npm run start:dev
```

后端将运行在 http://localhost:3000

### 第四步：启动用户端前端

打开新终端：

```bash
# 进入用户端目录
cd apps/user-app

# 安装依赖
npm install

# 创建环境变量
copy .env.example .env  # Windows
# 或 cp .env.example .env  # Mac/Linux

# 编辑 .env：
# NEXT_PUBLIC_API_URL=http://localhost:3000/api

# 启动开发服务器
npm run dev
```

用户端将运行在 http://localhost:3001

---

## 🎯 访问应用

打开浏览器访问：
- **用户端**: http://localhost:3001
- **API文档**: http://localhost:3000/api
- **数据库管理**: 运行 `cd packages/database && npx prisma studio`

---

## 📝 测试账号

运行 seed 后自动创建：

**普通用户**:
- 手机号: 13800138000
- 密码: 123456

**管理员**:
- 用户名: admin
- 密码: admin123
- 邮箱: admin@citylife.com

---

## 🐛 常见问题

### Q: 数据库连接失败
A: 确保PostgreSQL正在运行，并且DATABASE_URL配置正确

### Q: 端口被占用
A: 修改端口号：
- 后端: apps/api/.env 中的 PORT
- 前端: package.json 中的 dev 脚本

### Q: Prisma错误
A: 删除node_modules，重新npm install，然后npx prisma generate

---

## 💡 下一步

1. 查看 README.md 了解完整文档
2. 查看 walkthrough.md 了解项目详情
3. 开始开发新功能！
