# 个人网页项目

一个现代化的个人网页，使用 React + TypeScript + Tailwind CSS 构建。

## 项目特性

- 🎨 现代化 UI 设计，支持响应式布局
- 📱 移动设备友好
- ⚡ 快速加载，优化的性能
- 🎯 专注于用户体验
- 🚀 基于 React 19 和 TypeScript

## 技术栈

- **前端框架**: React 19
- **编程语言**: TypeScript
- **样式框架**: Tailwind CSS
- **动画库**: Framer Motion
- **路由管理**: React Router
- **表单处理**: React Hook Form + Zod
- **构建工具**: Create React App

## 页面结构

1. **首页** - 个人介绍、技能展示、最近项目
2. **关于我** - 详细背景、技能专长、工作经历
3. **简历** - 工作经历、教育背景、项目经验、证书
4. **联系我** - 交互式表单、联系信息、社交媒体

## 快速开始

### 安装依赖

```bash
npm install
```

### 启动开发服务器

```bash
npm start
```

在浏览器中打开 [http://localhost:3000](http://localhost:3000) 查看应用。

### 构建生产版本

```bash
npm run build
```

构建后的文件将位于 `build` 文件夹中。

## 部署

### 部署到 GitHub Pages

```bash
# 安装 gh-pages
npm install gh-pages --save-dev

# 部署
npm run deploy
```

### 其他部署平台

项目支持部署到：
- Netlify
- Vercel
- Heroku
- 任何静态网站托管服务

## 开发指南

### 项目结构

```
src/
├── components/          # 公共组件
│   ├── Header.tsx      # 导航头部
│   └── Footer.tsx      # 页脚
├── pages/              # 页面组件
│   ├── HomePage.tsx    # 首页
│   ├── AboutPage.tsx   # 关于我
│   ├── ResumePage.tsx  # 简历页
│   └── ContactPage.tsx # 联系页
├── App.tsx            # 主应用组件
└── index.css          # 全局样式
```

### 添加新页面

1. 在 `src/pages` 创建新组件
2. 在 `App.tsx` 中添加路由
3. 更新导航菜单

### 自定义样式

- 修改 `tailwind.config.js` 调整主题
- 使用 Tailwind 类名进行样式设计
- 在 `index.css` 中添加全局样式

## 贡献

欢迎提交 Issue 和 Pull Request！

## 许可证

MIT License

---

**注意**: 这是一个演示项目，请根据实际需求进行修改。
