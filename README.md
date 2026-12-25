# 📧 Email Rewriter · AI 英文邮件改写器

我的第一个独立开发项目（Day 1 原型，2026-12-24）

## 功能

- 英文邮件润色：三种语气（正式 / 简洁 / 友好）
- 中文 → 英文翻译改写（写英文邮件不用再手搓）
- 邮件场景模板（求职 / 道歉 / 催办 / 感谢，一键填充草稿）
- 一键复制结果

## 怎么运行

**方式一（本地双击）：**
1. 双击打开 `index.html`
2. 粘贴 DeepSeek API Key（`sk-` 开头，platform.deepseek.com）→ 点「保存 Key」
3. 粘贴英文或中文 → 选语言 / 场景 / 语气 → 点「改写」

**线上版（已部署）：**
https://email-rewriter-phi.vercel.app

## 技术栈

- 纯 HTML + CSS + JavaScript（零依赖）
- DeepSeek API（deepseek-chat 模型）
- Vercel 静态托管，push 到 main 自动部署

## 下一步计划（Day 2+）

- [x] 部署上线（Vercel）→ https://email-rewriter-phi.vercel.app
- [x] 支持中文 → 英文翻译改写
- [x] 支持邮件场景模板（求职 / 道歉 / 催办 / 感谢）

## 下一步计划（Day 3+）

- [ ] 历史记录（本地保存最近几次改写）
- [ ] 语气微调（正式度 / 长度滑块）
- [ ] 落地页 + 访问统计（Vercel Analytics）
- [ ] 推广：Product Hunt / X / Reddit

## ⚠️ 安全说明

当前架构：浏览器直连 DeepSeek API，Key 只保存在用户自己浏览器的 localStorage，服务器（Vercel 静态托管）不接触任何 Key。以后做商业化时再考虑服务端中转 + 账号体系。
