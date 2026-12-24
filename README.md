# 📧 Email Rewriter · AI 英文邮件改写器

我的第一个独立开发项目（Day 1 原型，2026-12-24）

## 功能

输入一段英文 → 选择语气（正式 / 简洁 / 友好）→ AI 改写为商务英文

## 怎么运行

**方式一（最简单）：**
1. 双击打开 `index.html`
2. 粘贴 DeepSeek API Key（`sk-` 开头，platform.deepseek.com）→ 点「保存 Key」
3. 粘贴英文 → 点「改写」

**方式二（如果方式一报 CORS 错误）：**
1. 在本文件夹打开终端，运行 `node server.js`
2. 浏览器打开 http://localhost:3000

## 技术栈

- 纯 HTML + CSS + JavaScript（零依赖）
- DeepSeek API（deepseek-chat 模型）

## 下一步计划（Day 2+）

- [ ] 部署上线（Vercel）
- [ ] 支持中文 → 英文翻译改写
- [ ] 支持邮件场景模板（求职 / 道歉 / 催办 / 感谢 …）

## ⚠️ 安全提醒

API Key 现在只存在自己电脑的浏览器里。以后要部署到公网时，必须把 API 调用移到服务端（serverless 函数），不要把 Key 写在前端代码里公开。
