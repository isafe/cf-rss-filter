-- 1. RSS 源配置表
CREATE TABLE IF NOT EXISTS feeds (
  slug TEXT PRIMARY KEY,
  url TEXT NOT NULL,
  block_keywords TEXT DEFAULT '[]',
  block_regex TEXT DEFAULT '[]',
  ai_filter INTEGER DEFAULT 1,
  threshold REAL DEFAULT 0.5,
  interest_profile TEXT,
  enabled INTEGER DEFAULT 1,
  last_fetched_at INTEGER DEFAULT 0
);

-- 2. Gemini Decision 文章打分持久化缓存表
CREATE TABLE IF NOT EXISTS item_scores (
  cache_key TEXT PRIMARY KEY,
  score REAL NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_item_scores_created_at ON item_scores(created_at);

-- 3. 过滤后的文章聚合表（供 /all 路由直接读取）
CREATE TABLE IF NOT EXISTS feed_items (
  item_key TEXT PRIMARY KEY,
  feed_slug TEXT NOT NULL,
  title TEXT NOT NULL,
  link TEXT DEFAULT '',
  guid TEXT NOT NULL,
  description TEXT DEFAULT '',
  published_at INTEGER NOT NULL,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_feed_items_pub ON feed_items(published_at DESC);
CREATE INDEX IF NOT EXISTS idx_feed_items_slug ON feed_items(feed_slug);

-- 4. 被过滤掉的文章标题记录表（供管理后台按源查看）
CREATE TABLE IF NOT EXISTS filtered_items (
  item_key TEXT PRIMARY KEY,
  feed_slug TEXT NOT NULL,
  title TEXT NOT NULL,
  link TEXT DEFAULT '',
  reason TEXT NOT NULL,
  matched_rule TEXT DEFAULT '',
  score REAL,
  filtered_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_filtered_items_slug_time ON filtered_items(feed_slug, filtered_at DESC);
