---
title: 网站介绍
---
# Nuxt4 SaaS + Blog Starter 🚀

基于 **Nuxt 4** 的全栈应用模板，现代化 UI 组件库、状态管理、图片优化、SEO 工具等，开箱即用，适合快速开发 **SaaS 产品** 或 **个人博客**。

## ✨ 特性

- ⚡️ **Nuxt 4** – 基于 Vue 3 + Vite + Nitro 的高性能全栈框架
- 🎨 **@nuxt/ui** – 基于 Tailwind CSS 的优美组件库（v4 版本）
- 📦 **状态管理** – Pinia + 持久化，配合 @vueuse/nuxt 提供组合式工具集
- 🖼️ **图像优化** – @nuxt/image 自动格式转换、懒加载、响应式图片
- 🔍 **SEO 友好** – @nuxtjs/robots 动态生成 robots.txt
- ✍️ **博客支持** – 可扩展 Markdown 内容（集成 @nuxt/content）或 API 驱动
- 💼 **SaaS 基础** – 用户订阅示例、API 路由权限控制、付费计划演示
- 📊 **分析工具** – vue-gtag-next 支持 Google Analytics 4

## 📦 技术栈

| 依赖 | 版本 | 说明 |
|------|------|------|
| nuxt | ^4.4.6 | 核心框架 |
| @nuxt/ui | ^4.8.0 | UI 组件库（Tailwind v4） |
| @nuxt/fonts | 0.14.0 | 字体自动优化 |
| @nuxt/image | 2.0.0 | 图片优化模块 |
| @pinia/nuxt | 0.11.3 | Pinia 集成 |
| @vueuse/nuxt | 14.3.0 | VueUse 组合式工具 |
| @nuxtjs/robots | 6.0.9 | robots.txt 管理 |
| pinia | ^3.0.4 | 状态管理 |
| vue-gtag-next | ^1.14.0 | Google Analytics |

## 🚀 快速开始

### 1. 克隆项目并安装依赖

```bash
git clone <your-repo-url>
cd nuxt4-saas
pnpm install   # 或 npm install / yarn install
pnpm dev
```
## 依赖
```bash
npx nuxi module add ui
npx nuxi module add fonts
npx nuxi module add pinia
npx nuxi module add vueuse
npx nuxi module add image
npx nuxi module add robots
npx nuxi module add content
```