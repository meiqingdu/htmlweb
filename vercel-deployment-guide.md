# HTML2WEB Vercel 部署指南

## 🚀 Vercel 部署说明

由于项目使用 Socket.IO，而 Vercel 的 Serverless Functions 对 WebSocket 支持有限，我们需要做一些调整：

### ⚠️ 重要注意事项

1. **Socket.IO 限制**：Vercel 对 WebSocket 连接有时间限制（最多 128MB 内存，10秒超时）
2. **数据库选择**：推荐使用 Vercel 支持的数据库服务
3. **替代方案**：可以考虑使用 Vercel 的实时功能或第三方实时服务

## 📋 部署前准备工作

### 1. 代码调整

需要创建一个适合 Vercel 的版本，移除或替换 Socket.IO 相关功能：

```javascript
// src/lib/socket.ts - Vercel 兼容版本
export const setupSocket = (io: any) => {
  // 简化 Socket.IO 功能或移除
  console.log('Socket.IO setup for Vercel');
};

// 或者完全移除 Socket.IO 依赖
```

### 2. 环境变量设置

在 Vercel 控制台设置以下环境变量：

```env
# 数据库配置（推荐 Vercel Postgres 或 PlanetScale）
DATABASE_URL=your-database-connection-string

# JWT 密钥（生产环境务必更换为强密码）
JWT_SECRET=your-super-secure-jwt-secret-key

# Vercel 环境标识
VERCEL_ENV=production
NODE_ENV=production
```

### 3. 数据库选择建议

**推荐数据库（Vercel 友好）**：
- Vercel Postgres
- PlanetScale (MySQL)
- Supabase (PostgreSQL)
- Railway (PostgreSQL)

**不推荐**：
- 需要持久连接的传统数据库
- 本地 SQLite（无法在 Serverless 环境运行）

## 🛠️ 部署步骤

### 步骤1：GitHub 连接

1. 将代码推送到 GitHub 仓库
2. 确保 `vercel.json` 和 `next.config.ts` 配置正确

### 步骤2：Vercel 项目创建

1. 访问 [Vercel Dashboard](https://vercel.com/dashboard)
2. 点击 "New Project"
3. 选择 "Import Git Repository"
4. 选择你的 HTML2WEB 仓库

### 步骤3：构建设置

在 Vercel 项目设置中配置：

```
Framework Preset: Next.js
Build Command: npm run build
Output Directory: .next (默认)
Install Command: npm install
Node.js Version: 18.x
```

### 步骤4：环境变量配置

在 Vercel 项目的 Settings > Environment Variables 中添加：

```env
DATABASE_URL=your-production-database-url
JWT_SECRET=your-production-jwt-secret
NODE_ENV=production
```

### 步骤5：部署

1. 点击 "Deploy"
2. 等待构建完成
3. 访问生成的域名

## 🔧 Socket.IO 替代方案

### 方案1：移除 Socket.IO 功能

如果不需要实时协作功能，可以：

1. 移除 Socket.IO 相关代码
2. 使用传统的 API 调用
3. 简化服务器配置

### 方案2：使用第三方实时服务

- **Ably**: 专业的实时消息服务
- **Pusher**: WebSocket 即服务
- **Supabase Realtime**: 内置实时功能
- **Firebase Realtime Database**: Google 的实时数据库

### 方案3：Vercel Edge Functions + Server-Sent Events

使用更轻量级的实时通信方式：

```typescript
// app/api/stream/route.ts
export async function GET() {
  const stream = new ReadableStream({
    start(controller) {
      const encoder = new TextEncoder();
      const interval = setInterval(() => {
        const data = JSON.stringify({ time: new Date().toISOString() });
        controller.enqueue(encoder.encode(`data: ${data}\n\n`));
      }, 1000);

      return () => clearInterval(interval);
    },
  });

  return new Response(stream, {
    headers: {
      'Content-Type': 'text/event-stream',
      'Cache-Control': 'no-cache',
      'Connection': 'keep-alive',
    },
  });
}
```

## 🏆 推荐部署配置

### 最简部署（移除 Socket.IO）

如果你的应用不需要实时协作功能：

```bash
# 1. 移除 Socket.IO 相关代码
rm src/lib/socket.js
rm src/lib/socket.ts

# 2. 修改 server.js（简化）
const next = require('next');
const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const server = createServer((req, res) => {
    handle(req, res);
  });
  
  server.listen(3000, () => {
    console.log('> Ready on http://localhost:3000');
  });
});
```

### 企业级部署（使用第三方实时服务）

如果需要实时功能，建议使用 Supabase：

1. 使用 Supabase 作为数据库 + 实时功能
2. 配置 Supabase 客户端
3. 替换 Socket.IO 为 Supabase Realtime

## 🔍 故障排除

### 常见问题

1. **构建失败**
   - 检查环境变量设置
   - 确保 Node.js 版本兼容
   - 查看构建日志

2. **数据库连接失败**
   - 验证 DATABASE_URL 格式
   - 确保数据库服务可用
   - 检查网络连接

3. **Socket.IO 功能异常**
   - 这是预期行为，需要调整代码
   - 参考替代方案进行修改

### 调试命令

```bash
# 本地测试 Vercel 构建
vercel build

# 本地运行预览
vercel dev

# 检查环境变量
vercel env ls
```

## 📞 技术支持

如果在部署过程中遇到问题，请检查：

1. [Vercel 官方文档](https://vercel.com/docs)
2. [Next.js 部署指南](https://nextjs.org/docs/deployment)
3. 项目 GitHub Issues

部署成功后，你将获得一个类似 `https://your-app.vercel.app` 的免费 HTTPS 域名！