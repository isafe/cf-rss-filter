# Cloudflare Worker RSS 智能过滤器

基于 Cloudflare Workers + D1 + Gemini Decision 2 的零依赖 RSS 过滤与聚合服务。

## 界面预览

### 订阅源管理

![订阅源管理](./screenshot/Snipaste_2026-12-20_17-30-42.png)

### 拦截记录总览

![拦截记录总览](./screenshot/Snipaste_2026-12-20_17-29-05.png)

## 核心特性

- **多标准兼容**：原生支持 RSS 1.0/2.0 (XML)、Atom 1.0、JSON Feed 1.0/1.1；单源订阅 (`/<slug>`) 100% 保留原始格式输出。
- **两阶段标题过滤**：本地关键词/正则快速硬屏蔽 -> Gemini Decision 2 批量语义打分（纯输入计费，输出免费）。
- **D1 打分持久化缓存**：同一文章在同一兴趣描述下仅打分一次，调整阈值零成本生效。
- **读写分离聚合 (`/all`)**：Cron Triggers 每 15 分钟分批拉取最久未更新的 5 个源写入 D1，`/all` 直接查库输出，规避 Worker 子请求与 CPU 限制。
- **自带网页后台 (`/admin`)**：Token 鉴权管理界面，支持增删改 RSS 源、查看同步时间、手动触发同步。

## 快速部署步骤

### 1. 安装依赖并登录 Cloudflare

```bash
npm install
npx wrangler login
```

### 2. 创建 D1 数据库并初始化表结构

```bash
npx wrangler d1 create rss-filter-db
```

将命令输出中的 `database_id` 填入 `wrangler.jsonc`，然后初始化表结构：

```bash
npm run db:init
```

### 3. 配置密钥 (Secrets)

```bash
npx wrangler secret put GEMINI_API_KEY
npx wrangler secret put ADMIN_TOKEN
```

### 4. 部署上线

```bash
npm run deploy
```

## 使用方式

- **管理后台**：访问 `https://<你的-worker-域名>/admin`，输入 `ADMIN_TOKEN` 添加和管理 RSS 源。
- **单源订阅（原样格式输出）**：`https://<你的-worker-域名>/<slug>`
- **全量聚合订阅（RSS 2.0）**：`https://<你的-worker-域名>/all`
- **可用源列表**：`https://<你的-worker-域名>/`
