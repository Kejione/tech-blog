# 我的技术博客

一个基于 Next.js 14 + Tailwind CSS 构建的现代化技术博客，部署在 Vercel。

## ✨ 特性

- 🚀 **Next.js 14 App Router** - 最新的 React 服务端组件
- 🎨 **Tailwind CSS** - 现代化 UI 设计
- 📝 **MDX 支持** - Markdown + React 组件
- 🔍 **实时搜索** - 文章标题、描述、标签搜索
- 🏷️ **分类筛选** - 按分类浏览文章
- 📱 **响应式设计** - 完美适配移动端
- ⚡ **Vercel 部署** - 一键上线，全球 CDN

## 🚀 快速开始

### 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 访问 http://localhost:3000
```

### 构建生产版本

```bash
npm run build
npm start
```

## 📁 项目结构

```
tech-blog/
├── src/
│   ├── app/              # Next.js App Router 页面
│   │   ├── page.tsx      # 首页
│   │   ├── blog/         # 博客页面
│   │   └── about/        # 关于页面
│   ├── components/       # React 组件
│   ├── lib/              # 工具函数
│   └── types/            # TypeScript 类型
├── content/
│   └── posts/            # MDX 文章
├── public/               # 静态资源
└── vercel.json           # Vercel 配置
```

## 📝 创建新文章

在 `content/posts/` 目录创建 `.mdx` 文件：

```mdx
---
title: "文章标题"
date: "2026-03-31"
description: "文章描述"
category: "分类名称"
tags: ["标签 1", "标签 2"]
---

# 文章内容

开始写作...
```

## 🌐 部署到 Vercel

### 方式一：Git 集成（推荐）

1. 将代码推送到 GitHub
2. 访问 [vercel.com](https://vercel.com)
3. 导入项目
4. 自动部署完成！

### 方式二：CLI 部署

```bash
# 安装 Vercel CLI
npm i -g vercel

# 登录
vercel login

# 部署
vercel
```

## 🎨 自定义

### 修改站点信息

编辑 `src/components/Header.tsx` 和 `src/app/about/page.tsx`

### 修改样式

编辑 `src/app/globals.css` 和各组件的 Tailwind 类名

### 添加功能

- 评论系统：集成 Giscus 或 Disqus
- 统计分析：添加 Vercel Analytics
- RSS 订阅：生成 RSS feed

## 📄 License

MIT
