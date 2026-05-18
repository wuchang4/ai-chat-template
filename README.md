# AI Chat Template 💬

基于 Next.js 15 + TypeScript + Tailwind CSS 构建的现代化 AI 聊天界面模板。

## 特性

- ✨ 流式输出（SSE）
- 🎨 暗色/亮色模式自动切换
- 📝 Markdown 渲染 + 代码高亮
- 🔧 支持任意 OpenAI 兼容 API（可配置接口地址和模型）
- 🔑 API Key 本地存储（不经过服务器）
- 📱 响应式设计

## 快速开始

```bash
npm install
npm run dev
```

浏览器打开 http://localhost:3000

## 配置

在界面右上角「设置」面板中填入：

| 配置项 | 说明 | 示例 |
|--------|------|------|
| API Key | OpenAI 兼容 API 密钥 | sk-xxx |
| 接口地址 | API 基础地址 | https://api.openai.com/v1 |
| 模型 | 模型名称 | gpt-4o-mini |

API Key 仅存储在浏览器 localStorage，传输时通过请求头传递到服务端代理转发，**不会持久化在你的服务器上**。

## 部署

一键部署到 Vercel：

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/YOUR_USERNAME/ai-chat-template)

或自行构建：

```bash
npm run build
node .next/standalone/server.js
```

## 技术栈

- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS
- react-markdown + remark-gfm

## License

MIT
