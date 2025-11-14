# HTML2WEB Vercel 部署检查清单

## ✅ 部署前检查

### 📝 代码准备
- [ ] 移除或简化 Socket.IO 依赖
- [ ] 选择合适的数据库（Vercel Postgres/PlanetScale/Supabase）
- [ ] 更新环境变量配置
- [ ] 测试本地构建

### 🔧 环境配置
- [ ] 优化 `next.config.ts`（已完成）
- [ ] 配置 `vercel.json`（已完成）
- [ ] 设置生产环境变量
- [ ] 更新 `.gitignore`（确保敏感文件不被提交）

### 🗄️ 数据库选择
选择以下任一 Vercel 友好数据库：
- [ ] **Vercel Postgres**（推荐，原生集成）
- [ ] **PlanetScale**（MySQL，无服务器）
- [ ] **Supabase**（PostgreSQL，内置实时功能）
- [ ] **Railway**（PostgreSQL，简单的部署）

## 🚀 部署步骤

### 1. GitHub 准备
```bash
# 1. 初始化 Git（如果还没有）
git init

# 2. 添加所有文件
git add .

# 3. 提交代码
git commit -m "Prepare for Vercel deployment"

# 4. 添加远程仓库
git remote add origin https://github.com/your-username/html2web.git

# 5. 推送代码
git push -u origin main
```

### 2. Vercel 项目创建
- [ ] 访问 [vercel.com](https://vercel.com)
- [ ] 使用 GitHub 账号登录
- [ ] 点击 "New Project"
- [ ] 选择 HTML2WEB 仓库
- [ ] 配置构建设置

### 3. Vercel 构建设置
```
Framework Preset: Next.js
Build Command: npm run build
Output Directory: .next
Install Command: npm install
Node.js Version: 18.x
```

### 4. 环境变量配置
在 Vercel 项目 Settings > Environment Variables 中添加：

```env
# 数据库连接
DATABASE_URL=postgresql://username:password@host:5432/dbname

# JWT 安全密钥
JWT_SECRET=your-super-secure-jwt-secret-key-2024

# 节点环境
NODE_ENV=production

# 应用 URL（生产域名）
NEXT_PUBLIC_APP_URL=https://your-app.vercel.app
```

### 5. 数据库初始化
```bash
# 本地开发环境下运行
npm run db:setup

# 或者在生产环境中运行（需要添加脚本）
npx prisma db push
npx prisma generate
```

## 🎯 部署方案选择

### 方案A：完全移除 Socket.IO（推荐）
**适用场景**：单机使用，不需要实时协作

**优势**：
- 部署简单，无兼容性问题
- 构建速度快
- 运行稳定

**操作**：
1. 使用 `vercel.server.js` 替代 `server.js`
2. 移除 Socket.IO 相关代码
3. 简化前端组件

### 方案B：使用 Supabase 实时功能
**适用场景**：需要实时协作功能

**优势**：
- 保持实时协作功能
- Supabase 与 Vercel 集成良好
- 无需自建 WebSocket 服务

**操作**：
1. 注册 Supabase 账号
2. 迁移数据库到 Supabase
3. 替换 Socket.IO 为 Supabase Realtime

### 方案C：使用第三方实时服务
**适用场景**：需要高级实时功能

**可用服务**：
- Ably
- Pusher
- Firebase Realtime Database

## 🔍 部署后测试

### 功能测试清单
- [ ] 应用正常启动
- [ ] 数据库连接正常
- [ ] 用户注册/登录功能
- [ ] 文件创建/编辑/删除
- [ ] HTML/Markdown 预览
- [ ] 分享链接生成
- [ ] 管理员后台访问

### 性能测试
- [ ] 页面加载速度
- [ ] API 响应时间
- [ ] 数据库查询效率
- [ ] 静态资源缓存

## 🚨 常见问题解决

### 构建失败
```bash
# 检查本地构建
npm run build

# 清理缓存
rm -rf .next node_modules
npm install
npm run build
```

### 环境变量问题
```bash
# 检查环境变量
vercel env ls

# 本地测试环境变量
vercel dev
```

### 数据库连接失败
- 验证 DATABASE_URL 格式
- 检查数据库服务状态
- 确认网络连接权限

## 📊 监控和维护

### Vercel 分析
- 使用 Vercel Analytics 监控性能
- 设置错误追踪
- 定期检查构建日志

### 数据库维护
- 定期备份数据
- 监控连接数
- 优化查询性能

### 安全检查
- 定期更新依赖包
- 检查安全漏洞
- 更新 JWT 密钥

## 🆘 紧急回滚

如果部署出现问题：

1. **Vercel Dashboard**：点击 "Deployments" > 选择上一个成功部署
2. **回滚**：点击 "..." > "Promote to Production"
3. **调试**：使用 `vercel logs` 查看错误日志

---

**部署完成后，你将获得一个免费的 HTTPS 域名和自动 CDN！** 🎉