// vercel.server.js - Vercel 兼容的服务器配置
const { createServer } = require('http');
const next = require('next');

const dev = process.env.NODE_ENV !== 'production';
const app = next({ dev });
const handle = app.getRequestHandler();

// 简化的服务器配置（移除 Socket.IO 以支持 Vercel）
async function createVercelServer() {
  try {
    await app.prepare();
    
    // 创建简单的 HTTP 服务器
    const server = createServer((req, res) => {
      // 处理所有请求
      handle(req, res);
    });

    // 启动服务器
    const port = process.env.PORT || 3000;
    server.listen(port, (err) => {
      if (err) throw err;
      console.log(`> Ready on http://localhost:${port}`);
    });

  } catch (err) {
    console.error('Server startup error:', err);
    process.exit(1);
  }
}

// 启动服务器
createVercelServer();