# 开发文档

## 阶段规划

### 第一阶段：静态展示

目标：先做一个可以上线的个人网站。

页面范围：

- 首页
- 关于我
- 作品列表
- 作品详情
- 博客列表
- 博客详情
- 视频列表占位
- 学习路线
- 资源分享
- 联系我

数据来源：

- Markdown：博客、项目复盘、学习记录
- JSON：站点配置、导航、技能、社交链接
- 静态图片：头像、项目截图、视频封面

### 第二阶段：后台管理

目标：减少手动改文件的成本。

功能范围：

- 管理员登录
- 新增、编辑、删除博客
- 草稿和发布状态
- 作品管理
- 视频链接管理
- 标签和分类管理

### 第三阶段：用户互动

目标：让网站从展示型变成互动型。

功能范围：

- 评论
- 点赞
- 标签筛选
- 全站搜索
- 分享
- 收藏

### 第四阶段：媒体与分析

目标：支持视频内容和运营数据。

功能范围：

- YouTube / Bilibili 视频嵌入
- RSS
- SEO
- 访问统计
- 热门文章和热门项目

### 第五阶段：AI 增强

目标：把网站变成 AI 编程学习作品本身。

功能范围：

- 站内 AI 问答
- AI 搜索站内内容
- 自动生成文章摘要
- 智能推荐相关文章
- 学习路线建议

## 推荐技术栈

### 轻量内容站

- Astro
- Markdown / MDX
- Tailwind CSS
- 静态部署到 Vercel / Netlify / Cloudflare Pages

适合第一阶段快速上线。

### 全栈长期项目

- Next.js
- TypeScript
- Tailwind CSS
- Prisma
- PostgreSQL
- NextAuth / Auth.js
- Vercel

适合后续后台、用户系统、评论、AI 搜索。

### Vue 学习路线

- Nuxt
- TypeScript
- Tailwind CSS
- Prisma
- PostgreSQL

适合重点练习 Vue 生态。

## 路由设计

```text
/                 首页
/portfolio        作品列表
/portfolio/[slug] 作品详情
/blog             博客列表
/blog/[slug]      博客详情
/videos           视频列表
/videos/[slug]    视频详情
/roadmap          学习路线
/resources        资源分享
/about            关于我
/contact          联系我
/admin            后台入口，第二阶段开发
```

## 首页结构

1. Hero：自我介绍、主按钮
2. 最近更新：最新博客、最新视频、最新项目
3. 精选作品：展示最重要的 3 到 6 个项目
4. 技能：编程语言、框架、AI Coding、工具
5. 学习路线：用时间线展示成长过程
6. 联系入口：GitHub、邮箱、视频平台

## 内容模型

### Project

```json
{
  "title": "信息安全管理系统",
  "slug": "security-management-system",
  "summary": "用于练习权限管理、日志、数据统计的后台系统。",
  "status": "in-progress",
  "techStack": ["Vue", "Spring Boot", "MySQL"],
  "cover": "/assets/projects/security-management-system/cover.png",
  "githubUrl": "",
  "demoUrl": "",
  "videoUrl": "",
  "createdAt": "2026-07-07",
  "updatedAt": "2026-07-07"
}
```

### BlogPost

```json
{
  "title": "Day 1：开始学习 AI Coding",
  "slug": "day-001-ai-coding",
  "category": "学习记录",
  "tags": ["AI Coding", "学习记录"],
  "summary": "记录第一天学习 AI 编程的目标和收获。",
  "publishedAt": "2026-07-07",
  "readingTime": 3
}
```

### Video

```json
{
  "title": "AI 编程入门：第 1 集",
  "slug": "ai-coding-episode-001",
  "series": "AI 编程入门",
  "platform": "Bilibili",
  "url": "",
  "cover": "/assets/videos/ai-coding-episode-001.png",
  "publishedAt": ""
}
```

## 后台管理模块

第二阶段再做，不进入 MVP 第一版。

- 登录
- 博客管理
- 作品管理
- 视频管理
- 评论管理
- 资源管理
- 数据统计

## 验收标准

第一阶段完成时，网站需要做到：

- 手机和电脑都能正常浏览
- 首页能让访客 10 秒内知道网站定位
- 至少有 1 个项目详情页
- 至少有 1 篇博客
- 导航完整
- 关于我和联系方式可用
- 页面内容可以通过 Markdown / JSON 维护

