# Cloudflare Worker RSS 智能过滤器

基于 Cloudflare Workers + D1 + Gemini Decision 2 的零依赖 RSS 过滤与聚合服务。

## 界面预览

### 订阅源管理

![订阅源管理](./screenshot/Snipaste_2026-12-20_17-30-42.png)

### 拦截记录总览

![拦截记录总览](./screenshot/Snipaste_2026-12-20_17-42-53.png)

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

## AI 过滤机制与配置

### 过滤流程（两阶段）

1. **本地规则硬屏蔽（零 Token 消耗）**
   - 仅匹配文章标题，依次检查 `全局关键词 + 单源关键词`（忽略大小写子串匹配）和 `全局正则 + 单源正则`（忽略大小写）。
   - 命中即拦截，记录原因（`keyword` / `regex`）与匹配规则，不再调用 AI 接口。
2. **Gemini Decision 2 语义打分**
   - 未被本地规则拦截、且该源开启了 AI 过滤并配置了 `GEMINI_API_KEY` 时，调用 `https://generativelanguage.googleapis.com/v1beta/decisions`（模型 `gemini-decision-2`）。
   - 将兴趣描述作为共享 `input`，把本批候选标题打包为 `noul` 类型问题并发判断，返回每篇的相关性得分（`0.00`–`1.00`）。
   - 当 `score < threshold` 时拦截并记录原因 `ai` 与对应分值；若未配置 API Key 或接口异常，自动降级为保留通过本地规则的文章。

### 去重与缓存策略

- **URL 归一化去重**：生成主键与缓存键前会剥离 `http(s)://` 链接末尾的 `#hash` 片段（例如 V2EX 的 `#reply0`、`#reply1`），避免同一篇文章因评论数变化被重复打分或重复入库（页面展示仍保留原始跳转链接）。
- **打分持久化缓存**：`cache_key = sha256(兴趣描述 + "\n" + 归一化链接或标题)`，结果存入 D1 的 `item_scores` 表。同一篇文章在相同兴趣描述下只请求一次 AI，后续单独调整阈值零成本生效。
- **自动清理周期**：每次同步时以 5% 概率顺带清理过期数据：
  - `filtered_items`（过滤记录）：保留 **14 天**
  - `feed_items`（聚合保留文章）与 `item_scores`（打分缓存）：保留 **30 天**

### 设置方法

#### 1. 全局默认配置（代码级）

编辑 `src/index.js` 顶部的常量，修改后执行 `npm run deploy` 生效：

- `GLOBAL_BLOCK_KEYWORDS`：对所有订阅源生效的硬屏蔽关键词数组；
- `GLOBAL_BLOCK_REGEX`：对所有订阅源生效的硬屏蔽正则数组；
- `DEFAULT_INTEREST_PROFILE`：单源未填写专属兴趣描述时使用的全局默认描述（建议分「我感兴趣的内容」与「我不感兴趣的内容」两段描述）。

#### 2. 单源个性化配置（后台 `/admin`）

进入 `/admin` 点击「新增源」或源右侧编辑按钮，可按源独立设置：

- **屏蔽关键词**：每行一个，叠加全局关键词生效；
- **屏蔽正则**：每行一个（忽略大小写），叠加全局正则生效；
- **开启 Gemini AI 过滤**：关闭后仅执行本地关键词/正则规则；
- **AI 相关性阈值**（`0.00`–`1.00`，默认 `0.50`）：数值越高过滤越严格，可根据右侧「被过滤标题检视器」中的实际打分微调；
- **专属兴趣描述**：留空时继承 `DEFAULT_INTEREST_PROFILE`，填写后仅对该源生效。

*(保存配置后会自动清理对应单源与 `/all` 的边缘缓存；修改兴趣描述会使该源的新 `cache_key` 生效，触发重新打分。)*

#### 3. 配置 Gemini API Key

- **线上部署**：`npx wrangler secret put GEMINI_API_KEY`
- **本地开发**：参考 `.dev.vars.example`，在 `.dev.vars` 中写入 `GEMINI_API_KEY=<你的密钥>`

## 使用方式

- **管理后台**：访问 `https://<你的-worker-域名>/admin`，输入 `ADMIN_TOKEN` 添加和管理 RSS 源。
- **单源订阅（原样格式输出）**：`https://<你的-worker-域名>/<slug>`
- **全量聚合订阅（RSS 2.0）**：`https://<你的-worker-域名>/all`
- **可用源列表**：`https://<你的-worker-域名>/`
