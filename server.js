// =====================================================
// 方案二：本地代理（备选）
// 如果双击 index.html 直接运行时点"改写"报 CORS 错误，
// 就用这个文件：在本文件夹打开终端，运行  node server.js
// 然后浏览器访问 http://localhost:3000
// （关闭终端即停止服务）
// =====================================================

const http = require('http');
const https = require('https');
const fs = require('fs');
const path = require('path');

const PORT = 3000;

const server = http.createServer((req, res) => {
  // 代理请求：把前端发来的内容转给 DeepSeek API（浏览器跨域限制由本地代理解决）
  if (req.method === 'POST' && req.url === '/api/rewrite') {
    let body = '';
    req.on('data', (chunk) => (body += chunk));
    req.on('end', () => {
      let parsed;
      try { parsed = JSON.parse(body); }
      catch (e) {
        res.writeHead(400, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: '请求格式错误' }));
        return;
      }

      const { apiKey, messages } = parsed;
      const payload = JSON.stringify({
        model: 'deepseek-chat',
        messages: messages,
        temperature: 0.7,
        stream: false
      });

      const upstream = https.request('https://api.deepseek.com/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${apiKey}`,
          'Content-Length': Buffer.byteLength(payload)
        }
      }, (upRes) => {
        res.writeHead(upRes.statusCode, { 'Content-Type': 'application/json' });
        upRes.pipe(res);
      });

      upstream.on('error', (e) => {
        res.writeHead(502, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ error: '代理请求失败：' + e.message }));
      });

      upstream.write(payload);
      upstream.end();
    });
    return;
  }

  // 其余请求：返回 index.html 页面
  fs.readFile(path.join(__dirname, 'index.html'), (err, html) => {
    if (err) { res.writeHead(500); res.end('index.html not found'); return; }
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(html);
  });
});

server.listen(PORT, () => {
  console.log(`✅ 服务已启动：浏览器打开 http://localhost:${PORT}`);
  console.log('（按 Ctrl+C 停止服务）');
});
