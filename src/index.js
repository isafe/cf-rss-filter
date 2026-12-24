import { ADMIN_HTML } from './admin-html.js';

// 1. 全局本地硬屏蔽（所有源生效，仅匹配标题，不消耗 API Token）
const GLOBAL_BLOCK_KEYWORDS = ['推广', '抽奖','华为', '鸿蒙', '余承东','问界','荣耀'];
const GLOBAL_BLOCK_REGEX = [/双十一|618大促/i];

// 2. 默认兴趣描述（单源未填写专属描述时使用，作为共享 input 传给 Gemini Decision）
const DEFAULT_INTEREST_PROFILE = `
我感兴趣的内容:
- 分享创造、AI、智能体、编程
- 网络安全、渗透测试

我不感兴趣的内容：
- 纯招聘、求职、相亲、情感八卦、水贴
- 促销广告、标题党软文
- 国产手机、国产汽车
`.trim();

const DECISIONS_ENDPOINT = 'https://generativelanguage.googleapis.com/v1beta/decisions';
const DECISION_MODEL = 'gemini-decision-2';
const DEFAULT_USER_AGENT =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0.0.0 Safari/537.36';
const DEFAULT_ACCEPT =
  'application/feed+json, application/json, application/rss+xml, application/atom+xml, application/xml, text/xml, */*';

// ======================== 基础工具函数 ========================

async function sha256Hex(text) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function escapeXml(str) {
  return String(str || '').replace(/[<>&'"]/g, (c) => ({
    '<': '&lt;',
    '>': '&gt;',
    '&': '&amp;',
    "'": '&apos;',
    '"': '&quot;',
  }[c]));
}

function wrapCdata(str) {
  return `<![CDATA[${String(str || '').replace(/]]>/g, ']]]]><![CDATA[>')}]]>`;
}

function jsonResp(data, status = 200) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
    },
  });
}

let filteredTableReady = false;
async function ensureFilteredTable(db) {
  if (filteredTableReady) return;
  await db.batch([
    db.prepare(`
      CREATE TABLE IF NOT EXISTS filtered_items (
        item_key TEXT PRIMARY KEY,
        feed_slug TEXT NOT NULL,
        title TEXT NOT NULL,
        link TEXT DEFAULT '',
        reason TEXT NOT NULL,
        matched_rule TEXT DEFAULT '',
        score REAL,
        filtered_at INTEGER NOT NULL
      )
    `),
    db.prepare('CREATE INDEX IF NOT EXISTS idx_filtered_items_slug_time ON filtered_items(feed_slug, filtered_at DESC)'),
  ]);
  filteredTableReady = true;
}

// ======================== XML 提取与解析 ========================

function extractXmlTitle(itemXml) {
  const match = itemXml.match(
    /<(?:[a-z0-9_-]+:)?title(?:\s[^>]*)?>([\s\S]*?)<\/(?:[a-z0-9_-]+:)?title>/i
  );
  if (!match) return '';

  return match[1]
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .trim();
}

function extractXmlLink(itemXml) {
  const atomLink = itemXml.match(/<link\b[^>]*\bhref=["']([^"']+)["'][^>]*>/i);
  if (atomLink && atomLink[1]) return atomLink[1].trim();

  const rssLink = itemXml.match(/<link(?:\s[^>]*)?>([\s\S]*?)<\/link>/i);
  if (rssLink && rssLink[1]) {
    return rssLink[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').trim();
  }
  return '';
}

function normalizeDedupKey(raw) {
  const s = String(raw || '').trim();
  if (!s) return '';
  if (/^https?:\/\//i.test(s)) {
    return s.split('#')[0];
  }
  return s;
}

function extractXmlItemId(itemXml, fallbackTitle) {
  const link = extractXmlLink(itemXml);
  if (link) return normalizeDedupKey(link);

  const tagMatch = itemXml.match(/<(?:guid|id)(?:\s[^>]*)?>([\s\S]*?)<\/(?:guid|id)>/i);
  if (tagMatch && tagMatch[1]) {
    return normalizeDedupKey(tagMatch[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1'));
  }

  return fallbackTitle;
}

function extractXmlDate(itemXml) {
  const match = itemXml.match(
    /<(?:pubDate|published|updated|dc:date)(?:\s[^>]*)?>([\s\S]*?)<\/(?:pubDate|published|updated|dc:date)>/i
  );
  if (!match) return 0;
  const raw = match[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').trim();
  const ts = Date.parse(raw);
  return Number.isNaN(ts) ? 0 : ts;
}

function extractXmlDescription(itemXml) {
  const match = itemXml.match(
    /<(?:content:encoded|description|summary|content)(?:\s[^>]*)?>([\s\S]*?)<\/(?:content:encoded|description|summary|content)>/i
  );
  if (!match) return '';
  return match[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').trim();
}

function parseFeedRow(row) {
  const safeParse = (str) => {
    try {
      return JSON.parse(str || '[]');
    } catch {
      return { kept: [], filtered: [] };
    }
  };

  const regexList = [];
  for (const pattern of safeParse(row.block_regex)) {
    try {
      regexList.push(new RegExp(pattern, 'i'));
    } catch {
      // 忽略非法正则
    }
  }

  return {
    url: row.url,
    blockKeywords: safeParse(row.block_keywords),
    blockRegex: regexList,
    aiFilter: row.ai_filter === 1,
    threshold: row.threshold ?? 0.5,
    interestProfile: row.interest_profile || null,
  };
}

// ======================== 本地过滤 + Gemini Decision + D1 缓存 ========================

function matchLocalBlock(title, feedConfig) {
  if (!title) return null;
  const lowerTitle = title.toLowerCase();

  const keywords = [...GLOBAL_BLOCK_KEYWORDS, ...(feedConfig.blockKeywords || [])];
  for (const kw of keywords) {
    if (kw && lowerTitle.includes(kw.toLowerCase())) {
      return { reason: 'keyword', matchedRule: kw };
    }
  }

  const regexList = [...GLOBAL_BLOCK_REGEX, ...(feedConfig.blockRegex || [])];
  for (const reg of regexList) {
    if (reg.test(title)) {
      return { reason: 'regex', matchedRule: reg.source };
    }
  }
  return null;
}

async function scoreTitlesWithGemini(titlesMap, interestProfile, apiKey) {
  const questions = {};
  for (const [id, title] of Object.entries(titlesMap)) {
    questions[id] = {
      type: 'noul',
      instructions: `根据共享输入中的用户兴趣描述，判断以下 RSS 文章标题是否符合用户兴趣并值得保留？\n标题：${title}`,
      criteria: {
        true_description: '标题主题符合用户感兴趣的方向，具有阅读价值。',
        false_description: '标题属于用户不感兴趣的内容、水贴、广告或与兴趣无关。',
      },
    };
  }

  const resp = await fetch(DECISIONS_ENDPOINT, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey,
    },
    body: JSON.stringify({
      model: DECISION_MODEL,
      input: interestProfile,
      questions,
    }),
  });

  if (!resp.ok) {
    throw new Error(`Gemini Decisions API ${resp.status}: ${await resp.text()}`);
  }
  const data = await resp.json();
  return data.answers || {};
}

async function getCachedScores(db, cacheKeys) {
  const scoreMap = new Map();
  const CHUNK_SIZE = 50;

  for (let i = 0; i < cacheKeys.length; i += CHUNK_SIZE) {
    const chunk = cacheKeys.slice(i, i + CHUNK_SIZE);
    const placeholders = chunk.map(() => '?').join(',');
    const { results } = await db
      .prepare(`SELECT cache_key, score FROM item_scores WHERE cache_key IN (${placeholders})`)
      .bind(...chunk)
      .all();

    for (const row of results) {
      scoreMap.set(row.cache_key, row.score);
    }
  }
  return scoreMap;
}

async function saveCachedScores(db, entries) {
  if (!entries.length) return;
  const now = Math.floor(Date.now() / 1000);
  const stmts = entries.map(({ cacheKey, score }) =>
    db
      .prepare('INSERT OR IGNORE INTO item_scores (cache_key, score, created_at) VALUES (?, ?, ?)')
      .bind(cacheKey, score, now)
  );

  // 5% 概率顺带清理 30 天前的打分缓存
  if (Math.random() < 0.05) {
    const expireBefore = now - 30 * 24 * 3600;
    stmts.push(db.prepare('DELETE FROM item_scores WHERE created_at < ?').bind(expireBefore));
  }

  const CHUNK = 50;
  for (let i = 0; i < stmts.length; i += CHUNK) {
    await db.batch(stmts.slice(i, i + CHUNK));
  }
}

async function evaluateItemsWithDetails(items, feedConfig, env, ctx) {
  const decisions = items.map((item) => {
    const blk = matchLocalBlock(item.title, feedConfig);
    if (blk) {
      return { keep: false, reason: blk.reason, matchedRule: blk.matchedRule, score: null };
    }
    return { keep: true, reason: null, matchedRule: '', score: null };
  });

  if (feedConfig.aiFilter && env.GEMINI_API_KEY) {
    const profile = feedConfig.interestProfile || DEFAULT_INTEREST_PROFILE;
    const threshold = feedConfig.threshold ?? 0.5;

    const candidates = [];
    for (let idx = 0; idx < items.length; idx++) {
      if (decisions[idx].keep && items[idx].title) {
        const cacheKey = await sha256Hex(`${profile}\n${normalizeDedupKey(items[idx].id || items[idx].link) || items[idx].title}`);
        candidates.push({ idx, title: items[idx].title, cacheKey });
      }
    }

    if (candidates.length > 0) {
      const cachedMap = await getCachedScores(
        env.DB,
        candidates.map((c) => c.cacheKey)
      );

      const uncached = [];
      for (const c of candidates) {
        if (cachedMap.has(c.cacheKey)) {
          const score = cachedMap.get(c.cacheKey);
          decisions[c.idx].score = score;
          if (score < threshold) {
            decisions[c.idx].keep = false;
            decisions[c.idx].reason = 'ai';
            decisions[c.idx].matchedRule = `threshold < ${threshold}`;
          }
        } else {
          uncached.push(c);
        }
      }

      if (uncached.length > 0) {
        const titlesToScore = {};
        uncached.forEach((c) => {
          titlesToScore[`q_${c.idx}`] = c.title;
        });

        try {
          const answers = await scoreTitlesWithGemini(titlesToScore, profile, env.GEMINI_API_KEY);
          const toSave = [];

          for (const c of uncached) {
            const ans = answers[`q_${c.idx}`];
            if (ans && typeof ans.noul === 'number') {
              toSave.push({ cacheKey: c.cacheKey, score: ans.noul });
              decisions[c.idx].score = ans.noul;
              if (ans.noul < threshold) {
                decisions[c.idx].keep = false;
                decisions[c.idx].reason = 'ai';
                decisions[c.idx].matchedRule = `threshold < ${threshold}`;
              }
            }
          }

          if (toSave.length > 0) {
            ctx.waitUntil(saveCachedScores(env.DB, toSave));
          }
        } catch (err) {
          console.error('Gemini Decision fallback:', err.message);
        }
      }
    }
  }

  return {
    keepFlags: decisions.map((d) => d.keep),
    decisions,
  };
}

async function getExistingKeys(db, table, keys) {
  if (table !== 'feed_items' && table !== 'filtered_items') {
    throw new Error(`Invalid table: ${table}`);
  }
  const existing = new Set();
  if (!keys.length) return existing;
  const uniqueKeys = [...new Set(keys)];
  const CHUNK_SIZE = 50;

  for (let i = 0; i < uniqueKeys.length; i += CHUNK_SIZE) {
    const chunk = uniqueKeys.slice(i, i + CHUNK_SIZE);
    const placeholders = chunk.map(() => '?').join(',');
    const { results } = await db
      .prepare(`SELECT item_key FROM ${table} WHERE item_key IN (${placeholders})`)
      .bind(...chunk)
      .all();
    for (const row of results) {
      existing.add(row.item_key);
    }
  }
  return existing;
}

async function saveFilteredRecords(db, feedSlug, items, decisions) {
  if (!items.length) return;
  await ensureFilteredTable(db);
  const nowSec = Math.floor(Date.now() / 1000);
  const candidates = [];

  for (let i = 0; i < items.length; i++) {
    const d = decisions[i];
    if (d.keep || !items[i].title) continue;
    const dedupKey = normalizeDedupKey(items[i].link || items[i].id) || items[i].title;
    const itemKey = await sha256Hex(`${feedSlug}\n${dedupKey}`);
    candidates.push({ itemKey, item: items[i], decision: d });
  }

  if (!candidates.length) return;

  const existingKeys = await getExistingKeys(
    db,
    'filtered_items',
    candidates.map((c) => c.itemKey)
  );

  const stmts = [];
  for (const { itemKey, item, decision } of candidates) {
    if (existingKeys.has(itemKey)) continue;
    existingKeys.add(itemKey);
    stmts.push(
      db.prepare(`
        INSERT OR IGNORE INTO filtered_items (item_key, feed_slug, title, link, reason, matched_rule, score, filtered_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      `).bind(
        itemKey,
        feedSlug,
        item.title,
        item.link || '',
        decision.reason || 'ai',
        decision.matchedRule || '',
        decision.score,
        nowSec
      )
    );
  }

  if (!stmts.length) return;
  const CHUNK = 50;
  for (let i = 0; i < stmts.length; i += CHUNK) {
    await db.batch(stmts.slice(i, i + CHUNK));
  }
}

// ======================== 单源原样格式过滤（RSS / Atom / JSON Feed） ========================

async function filterXmlFeed(xml, feedConfig, feedSlug, env, ctx) {
  const itemPattern = /<((?:[a-z0-9_-]+:)?(?:item|entry))(?:\s[^>]*)?>[\s\S]*?<\/\1>/gi;
  const rawItems = [];
  const items = [];

  const placeholderXml = xml.replace(itemPattern, (match) => {
    const idx = rawItems.length;
    const title = extractXmlTitle(match);
    const link = extractXmlLink(match);
    const id = extractXmlItemId(match, title);
    rawItems.push(match);
    items.push({ id, title, link });
    return `__RSS_ITEM_PLACEHOLDER_${idx}__`;
  });

  if (rawItems.length === 0) return xml;

  const { keepFlags, decisions } = await evaluateItemsWithDetails(items, feedConfig, env, ctx);
  ctx.waitUntil(saveFilteredRecords(env.DB, feedSlug, items, decisions));

  return placeholderXml.replace(/__RSS_ITEM_PLACEHOLDER_(\d+)__/g, (_, idx) => {
    const i = Number(idx);
    return keepFlags[i] ? rawItems[i] : '';
  });
}

async function filterJsonFeed(rawText, feedConfig, feedSlug, env, ctx) {
  let data;
  try {
    data = JSON.parse(rawText);
  } catch {
    return rawText;
  }

  if (!data || !Array.isArray(data.items) || data.items.length === 0) {
    return rawText;
  }

  const items = data.items.map((item) => {
    const title = String(item?.title || item?.summary || '').trim();
    const link = String(item?.url || item?.external_url || '').trim();
    const id = String(link || item?.id || title).trim();
    return { id, title, link };
  });

  const { keepFlags, decisions } = await evaluateItemsWithDetails(items, feedConfig, env, ctx);
  ctx.waitUntil(saveFilteredRecords(env.DB, feedSlug, items, decisions));
  data.items = data.items.filter((_, idx) => keepFlags[idx]);
  return JSON.stringify(data);
}

async function filterFeed(rawText, contentType, feedConfig, feedSlug, env, ctx) {
  const ct = (contentType || '').toLowerCase();
  const isJson = ct.includes('json') || rawText.trimStart().startsWith('{');

  if (isJson) {
    return {
      body: await filterJsonFeed(rawText, feedConfig, feedSlug, env, ctx),
      defaultContentType: 'application/feed+json; charset=utf-8',
    };
  }

  return {
    body: await filterXmlFeed(rawText, feedConfig, feedSlug, env, ctx),
    defaultContentType: 'application/xml; charset=utf-8',
  };
}

// ======================== Cron 分批同步与 /all 聚合渲染 ========================

async function fetchAndFilterNormalized(row, env, ctx) {
  const feedConfig = parseFeedRow(row);
  const resp = await fetch(feedConfig.url, {
    headers: {
      'User-Agent': DEFAULT_USER_AGENT,
      Accept: DEFAULT_ACCEPT,
    },
    signal: AbortSignal.timeout(8000),
    cf: { cacheTtl: 600, cacheEverything: true },
  });

  if (!resp.ok) return { kept: [], filtered: [] };

  const rawText = await resp.text();
  const ct = (resp.headers.get('Content-Type') || '').toLowerCase();
  const isJson = ct.includes('json') || rawText.trimStart().startsWith('{');

  let normalized = [];

  if (isJson) {
    try {
      const data = JSON.parse(rawText);
      if (Array.isArray(data?.items)) {
        normalized = data.items.map((item) => {
          const title = String(item?.title || item?.summary || '').trim();
          const link = String(item?.url || item?.external_url || '').trim();
          const id = String(item?.id || link || title).trim();
          const ts = Date.parse(item?.date_published || item?.date_modified || '') || 0;
          const description = String(item?.content_html || item?.content_text || item?.summary || '');
          return { id, title, link, timestamp: ts, description, source: row.slug };
        });
      }
    } catch {
      return { kept: [], filtered: [] };
    }
  } else {
    const itemPattern = /<((?:[a-z0-9_-]+:)?(?:item|entry))(?:\s[^>]*)?>[\s\S]*?<\/\1>/gi;
    let match;
    while ((match = itemPattern.exec(rawText)) !== null) {
      const itemXml = match[0];
      const title = extractXmlTitle(itemXml);
      const link = extractXmlLink(itemXml);
      const id = extractXmlItemId(itemXml, title);
      const timestamp = extractXmlDate(itemXml);
      const description = extractXmlDescription(itemXml);
      normalized.push({ id, title, link, timestamp, description, source: row.slug });
    }
  }

  if (!normalized.length) return { kept: [], filtered: [] };

  const { decisions } = await evaluateItemsWithDetails(normalized, feedConfig, env, ctx);
  const kept = [];
  const filtered = [];
  for (let i = 0; i < normalized.length; i++) {
    if (decisions[i].keep) {
      kept.push(normalized[i]);
    } else if (normalized[i].title) {
      filtered.push({ ...normalized[i], ...decisions[i] });
    }
  }
  return { kept, filtered };
}

async function syncRows(rows, env, ctx) {
  if (!rows.length) return { synced: 0, itemsSaved: 0, itemsFiltered: 0 };
  await ensureFilteredTable(env.DB);

  const nowSec = Math.floor(Date.now() / 1000);
  const nowMs = Date.now();
  const stmts = [];
  let itemsSaved = 0;
  let itemsFiltered = 0;

  const settled = await Promise.allSettled(
    rows.map((row) => fetchAndFilterNormalized(row, env, ctx))
  );

  const keptEntries = [];
  const filteredEntries = [];
  const allItemKeys = [];
  const allFilteredKeys = [];

  for (let i = 0; i < rows.length; i++) {
    const row = rows[i];
    stmts.push(
      env.DB.prepare('UPDATE feeds SET last_fetched_at = ? WHERE slug = ?').bind(nowSec, row.slug)
    );

    const res = settled[i];
    if (res.status !== 'fulfilled' || !res.value) continue;
    const { kept = [], filtered = [] } = res.value;

    for (const item of kept) {
      const dedupKey = normalizeDedupKey(item.link || item.id) || item.title;
      const itemKey = await sha256Hex(dedupKey);
      const filteredKey = await sha256Hex(`${row.slug}\n${dedupKey}`);
      keptEntries.push({ row, item, dedupKey, itemKey, filteredKey });
      allItemKeys.push(itemKey);
      allFilteredKeys.push(filteredKey);
      itemsSaved++;
    }

    for (const item of filtered) {
      const dedupKey = normalizeDedupKey(item.link || item.id) || item.title;
      const filteredKey = await sha256Hex(`${row.slug}\n${dedupKey}`);
      const itemKey = await sha256Hex(dedupKey);
      filteredEntries.push({ row, item, itemKey, filteredKey });
      allItemKeys.push(itemKey);
      allFilteredKeys.push(filteredKey);
      itemsFiltered++;
    }
  }

  // 预查询已存在的 key，仅对真正新增或状态变更的记录执行写入，避免重复覆盖消耗 D1 rows_written
  const [existingFeedKeys, existingFilteredKeys] = await Promise.all([
    getExistingKeys(env.DB, 'feed_items', allItemKeys),
    getExistingKeys(env.DB, 'filtered_items', allFilteredKeys),
  ]);

  for (const { row, item, dedupKey, itemKey, filteredKey } of keptEntries) {
    if (!existingFeedKeys.has(itemKey)) {
      existingFeedKeys.add(itemKey);
      const pubMs = item.timestamp || nowMs;
      stmts.push(
        env.DB.prepare(`
          INSERT OR IGNORE INTO feed_items (item_key, feed_slug, title, link, guid, description, published_at, created_at)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `).bind(
          itemKey,
          row.slug,
          item.title,
          item.link || '',
          item.id || dedupKey,
          item.description || '',
          pubMs,
          nowSec
        )
      );
    }
    if (existingFilteredKeys.has(filteredKey)) {
      existingFilteredKeys.delete(filteredKey);
      stmts.push(env.DB.prepare('DELETE FROM filtered_items WHERE item_key = ?').bind(filteredKey));
    }
  }

  for (const { row, item, itemKey, filteredKey } of filteredEntries) {
    if (!existingFilteredKeys.has(filteredKey)) {
      existingFilteredKeys.add(filteredKey);
      stmts.push(
        env.DB.prepare(`
          INSERT OR IGNORE INTO filtered_items (item_key, feed_slug, title, link, reason, matched_rule, score, filtered_at)
          VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `).bind(
          filteredKey,
          row.slug,
          item.title,
          item.link || '',
          item.reason || 'ai',
          item.matchedRule || '',
          item.score,
          nowSec
        )
      );
    }
    if (existingFeedKeys.has(itemKey)) {
      existingFeedKeys.delete(itemKey);
      stmts.push(
        env.DB.prepare('DELETE FROM feed_items WHERE item_key = ? AND feed_slug = ?').bind(itemKey, row.slug)
      );
    }
  }

  // 5% 概率顺带清理过期记录（保留文章 30 天，过滤记录 14 天），避免每次定时任务都扫描删除
  if (Math.random() < 0.05) {
    const feedExpireBefore = nowSec - 30 * 24 * 3600;
    const filteredExpireBefore = nowSec - 14 * 24 * 3600;
    stmts.push(
      env.DB.prepare('DELETE FROM feed_items WHERE created_at < ?').bind(feedExpireBefore),
      env.DB.prepare('DELETE FROM filtered_items WHERE filtered_at < ?').bind(filteredExpireBefore)
    );
  }

  const CHUNK = 50;
  for (let i = 0; i < stmts.length; i += CHUNK) {
    await env.DB.batch(stmts.slice(i, i + CHUNK));
  }

  return { synced: rows.length, itemsSaved, itemsFiltered };
}

async function syncBatchFeeds(env, ctx, batchSize = 5) {
  const { results: rows } = await env.DB.prepare(
    'SELECT * FROM feeds WHERE enabled = 1 ORDER BY last_fetched_at ASC LIMIT ?'
  )
    .bind(batchSize)
    .all();

  return syncRows(rows, env, ctx);
}

function buildAggregatedRss(items, origin) {
  const itemsXml = items
    .map((item) => {
      const pubDate = item.timestamp ? new Date(item.timestamp).toUTCString() : '';
      return `    <item>
      <title>${wrapCdata(`[${item.source}] ${item.title}`)}</title>
      ${item.link ? `<link>${escapeXml(item.link)}</link>` : ''}
      <guid isPermaLink="${/^https?:\/\//i.test(item.id) ? 'true' : 'false'}">${escapeXml(item.id)}</guid>
      ${pubDate ? `<pubDate>${pubDate}</pubDate>` : ''}
      <category>${escapeXml(item.source)}</category>
      <description>${wrapCdata(item.description)}</description>
    </item>`;
    })
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0">
  <channel>
    <title>Aggregated Filtered RSS</title>
    <link>${escapeXml(origin)}/all</link>
    <description>Filtered and merged RSS feed</description>
    <lastBuildDate>${new Date().toUTCString()}</lastBuildDate>
${itemsXml}
  </channel>
</rss>`;
}

// ======================== 鉴权与管理 API ========================

function isAuthorized(request, env) {
  if (!env.ADMIN_TOKEN) return false;
  const auth = request.headers.get('Authorization') || '';
  return auth === `Bearer ${env.ADMIN_TOKEN}`;
}

async function handleApi(request, env, ctx, url) {
  if (!isAuthorized(request, env)) {
    return jsonResp({ error: 'Unauthorized' }, 401);
  }

  const path = url.pathname.replace(/\/+$/, '');
  const cache = caches.default;

  if (path === '/api/feeds' && request.method === 'GET') {
    await ensureFilteredTable(env.DB);
    const { results } = await env.DB.prepare(`
      SELECT f.*,
        COALESCE(fc.cnt, 0) AS filtered_count,
        COALESCE(kc.cnt, 0) AS kept_count
      FROM feeds f
      LEFT JOIN (SELECT feed_slug, COUNT(*) AS cnt FROM filtered_items GROUP BY feed_slug) fc ON f.slug = fc.feed_slug
      LEFT JOIN (SELECT feed_slug, COUNT(*) AS cnt FROM feed_items GROUP BY feed_slug) kc ON f.slug = kc.feed_slug
      ORDER BY f.slug
    `).all();
    return jsonResp({ feeds: results });
  }

  if (path === '/api/feeds' && request.method === 'POST') {
    const body = await request.json();
    const slug = (body.slug || '').trim().toLowerCase();
    const feedUrl = (body.url || '').trim();

    if (!slug || !/^[a-z0-9_-]+$/.test(slug) || ['admin', 'api', 'all'].includes(slug)) {
      return jsonResp({ error: 'slug 仅支持字母、数字、-_，且不能为 admin/api/all' }, 400);
    }
    if (!feedUrl || !/^https?:\/\//i.test(feedUrl)) {
      return jsonResp({ error: 'url 必须以 http:// 或 https:// 开头' }, 400);
    }

    const keywordsJson = JSON.stringify(Array.isArray(body.block_keywords) ? body.block_keywords : []);
    const regexJson = JSON.stringify(Array.isArray(body.block_regex) ? body.block_regex : []);
    const aiFilter = body.ai_filter ? 1 : 0;
    const threshold = Math.min(1, Math.max(0, Number(body.threshold ?? 0.5)));
    const interestProfile = (body.interest_profile || '').trim() || null;
    const enabled = body.enabled === false ? 0 : 1;

    await env.DB.prepare(`
      INSERT INTO feeds (slug, url, block_keywords, block_regex, ai_filter, threshold, interest_profile, enabled)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?)
      ON CONFLICT(slug) DO UPDATE SET
        url = excluded.url,
        block_keywords = excluded.block_keywords,
        block_regex = excluded.block_regex,
        ai_filter = excluded.ai_filter,
        threshold = excluded.threshold,
        interest_profile = excluded.interest_profile,
        enabled = excluded.enabled
    `)
      .bind(slug, feedUrl, keywordsJson, regexJson, aiFilter, threshold, interestProfile, enabled)
      .run();

    await Promise.all([
      cache.delete(new Request(`${url.origin}/${slug}`, { method: 'GET' })),
      cache.delete(new Request(`${url.origin}/all`, { method: 'GET' })),
    ]);
    return jsonResp({ ok: true, slug });
  }

  const filteredMatch = path.match(/^\/api\/feeds\/([^/]+)\/filtered$/);
  if (filteredMatch && request.method === 'GET') {
    await ensureFilteredTable(env.DB);
    const slug = decodeURIComponent(filteredMatch[1]);
    const reason = (url.searchParams.get('reason') || '').trim();
    const q = (url.searchParams.get('q') || '').trim();
    const page = Math.max(1, Number(url.searchParams.get('page') || 1) || 1);
    const pageSize = Math.min(
      100,
      Math.max(1, Number(url.searchParams.get('pageSize') || url.searchParams.get('limit') || 10) || 10)
    );
    const offset = (page - 1) * pageSize;

    const { results: countRows } = await env.DB.prepare(`
      SELECT reason, COUNT(*) AS cnt
      FROM filtered_items
      WHERE feed_slug = ?
      GROUP BY reason
    `).bind(slug).all();

    const counts = { all: 0, ai: 0, keyword: 0, regex: 0 };
    for (const r of countRows) {
      counts[r.reason] = r.cnt;
      counts.all += r.cnt;
    }

    let whereSql = 'WHERE feed_slug = ?';
    const filterBinds = [slug];
    if (reason && ['ai', 'keyword', 'regex'].includes(reason)) {
      whereSql += ' AND reason = ?';
      filterBinds.push(reason);
    }
    if (q) {
      whereSql += ' AND title LIKE ?';
      filterBinds.push(`%${q}%`);
    }

    const totalRow = await env.DB.prepare(`SELECT COUNT(*) AS cnt FROM filtered_items ${whereSql}`)
      .bind(...filterBinds)
      .first();
    const total = Number(totalRow?.cnt || 0);

    const { results: items } = await env.DB.prepare(
      `SELECT title, link, reason, matched_rule, score, filtered_at FROM filtered_items ${whereSql} ORDER BY filtered_at DESC LIMIT ? OFFSET ?`
    )
      .bind(...filterBinds, pageSize, offset)
      .all();

    return jsonResp({ slug, counts, total, page, pageSize, items });
  }

  if (filteredMatch && request.method === 'DELETE') {
    await ensureFilteredTable(env.DB);
    const slug = decodeURIComponent(filteredMatch[1]);
    await env.DB.prepare('DELETE FROM filtered_items WHERE feed_slug = ?').bind(slug).run();
    return jsonResp({ ok: true, slug });
  }

  const toggleMatch = path.match(/^\/api\/feeds\/([^/]+)\/toggle$/);
  if (toggleMatch && request.method === 'POST') {
    const slug = decodeURIComponent(toggleMatch[1]);
    const body = await request.json();
    const enabled = body.enabled ? 1 : 0;
    await env.DB.prepare('UPDATE feeds SET enabled = ? WHERE slug = ?').bind(enabled, slug).run();
    await Promise.all([
      cache.delete(new Request(`${url.origin}/${slug}`, { method: 'GET' })),
      cache.delete(new Request(`${url.origin}/all`, { method: 'GET' })),
    ]);
    return jsonResp({ ok: true, slug, enabled });
  }

  const syncSingleMatch = path.match(/^\/api\/feeds\/([^/]+)\/sync$/);
  if (syncSingleMatch && request.method === 'POST') {
    const slug = decodeURIComponent(syncSingleMatch[1]);
    const row = await env.DB.prepare('SELECT * FROM feeds WHERE slug = ?').bind(slug).first();
    if (!row) return jsonResp({ error: 'Feed not found' }, 404);

    const res = await syncRows([row], env, ctx);
    await Promise.all([
      cache.delete(new Request(`${url.origin}/${slug}`, { method: 'GET' })),
      cache.delete(new Request(`${url.origin}/all`, { method: 'GET' })),
    ]);
    return jsonResp({ ok: true, slug, keptCount: res.itemsSaved, filteredCount: res.itemsFiltered });
  }

  if (path === '/api/filtered' && request.method === 'GET') {
    await ensureFilteredTable(env.DB);
    const slug = (url.searchParams.get('slug') || '').trim();
    const reason = (url.searchParams.get('reason') || '').trim();
    const q = (url.searchParams.get('q') || '').trim();
    const sortDir = url.searchParams.get('sort') === 'asc' ? 'ASC' : 'DESC';
    const page = Math.max(1, Number(url.searchParams.get('page') || 1) || 1);
    const pageSize = Math.min(
      100,
      Math.max(1, Number(url.searchParams.get('pageSize') || url.searchParams.get('limit') || 15) || 15)
    );
    const offset = (page - 1) * pageSize;

    let whereSql = 'WHERE 1=1';
    const filterBinds = [];
    if (slug) {
      whereSql += ' AND feed_slug = ?';
      filterBinds.push(slug);
    }
    if (reason && ['ai', 'keyword', 'regex'].includes(reason)) {
      whereSql += ' AND reason = ?';
      filterBinds.push(reason);
    }
    if (q) {
      whereSql += ' AND title LIKE ?';
      filterBinds.push(`%${q}%`);
    }

    const totalRow = await env.DB.prepare(`SELECT COUNT(*) AS cnt FROM filtered_items ${whereSql}`)
      .bind(...filterBinds)
      .first();
    const total = Number(totalRow?.cnt || 0);

    const { results: items } = await env.DB.prepare(
      `SELECT feed_slug, title, link, reason, matched_rule, score, filtered_at FROM filtered_items ${whereSql} ORDER BY filtered_at ${sortDir} LIMIT ? OFFSET ?`
    )
      .bind(...filterBinds, pageSize, offset)
      .all();

    return jsonResp({ total, page, pageSize, items });
  }

  if (path.startsWith('/api/feeds/') && request.method === 'DELETE') {
    await ensureFilteredTable(env.DB);
    const slug = decodeURIComponent(path.slice('/api/feeds/'.length));
    await env.DB.batch([
      env.DB.prepare('DELETE FROM feeds WHERE slug = ?').bind(slug),
      env.DB.prepare('DELETE FROM feed_items WHERE feed_slug = ?').bind(slug),
      env.DB.prepare('DELETE FROM filtered_items WHERE feed_slug = ?').bind(slug),
    ]);
    await Promise.all([
      cache.delete(new Request(`${url.origin}/${slug}`, { method: 'GET' })),
      cache.delete(new Request(`${url.origin}/all`, { method: 'GET' })),
    ]);
    return jsonResp({ ok: true, slug });
  }

  if (path === '/api/sync' && request.method === 'POST') {
    const res = await syncBatchFeeds(env, ctx, 5);
    await cache.delete(new Request(`${url.origin}/all`, { method: 'GET' }));
    return jsonResp({ ok: true, ...res });
  }

  return jsonResp({ error: 'Not Found' }, 404);
}

// ======================== Worker 入口 ========================

export default {
  async scheduled(event, env, ctx) {
    ctx.waitUntil(
      syncBatchFeeds(env, ctx, 5).then((res) => {
        console.log(`Cron sync done: ${res.synced} feeds, ${res.itemsSaved} items`);
      })
    );
  },

  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, '') || '/';

    // 1. 管理页面
    if (path === '/admin') {
      return new Response(ADMIN_HTML, {
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'no-store, no-cache, must-revalidate, max-age=0',
        },
      });
    }

    // 2. 管理 API
    if (path.startsWith('/api/')) {
      return handleApi(request, env, ctx, url);
    }

    // 3. 聚合路由（直接查 D1 输出）
    if (path === '/all') {
      const cache = caches.default;
      const cacheKey = new Request(url.toString(), { method: 'GET' });
      const cachedResp = await cache.match(cacheKey);
      if (cachedResp) return cachedResp;

      const { results } = await env.DB.prepare(`
        SELECT i.feed_slug AS source, i.title, i.link, i.guid AS id, i.description, i.published_at AS timestamp
        FROM feed_items i
        INNER JOIN feeds f ON i.feed_slug = f.slug
        WHERE f.enabled = 1
        ORDER BY i.published_at DESC
        LIMIT 100
      `).all();

      const rssXml = buildAggregatedRss(results, url.origin);
      const response = new Response(rssXml, {
        status: 200,
        headers: {
          'Content-Type': 'application/rss+xml; charset=utf-8',
          'Cache-Control': 'public, max-age=300',
        },
      });

      ctx.waitUntil(cache.put(cacheKey, response.clone()));
      return response;
    }

    const feedKey = path.slice(1);

    // 4. 根路径列出可用源
    if (!feedKey) {
      const { results } = await env.DB.prepare(
        'SELECT slug FROM feeds WHERE enabled = 1 ORDER BY slug'
      ).all();
      const lines = [`${url.origin}/all`, ...results.map((r) => `${url.origin}/${r.slug}`)];
      return new Response(`Available Feeds:\n${lines.join('\n')}`, {
        headers: { 'Content-Type': 'text/plain; charset=utf-8' },
      });
    }

    // 5. 单源原样透传过滤（带 15 分钟边缘缓存）
    const cache = caches.default;
    const cacheKey = new Request(url.toString(), { method: 'GET' });
    const cachedResp = await cache.match(cacheKey);
    if (cachedResp) return cachedResp;

    const row = await env.DB.prepare('SELECT * FROM feeds WHERE slug = ? AND enabled = 1')
      .bind(feedKey)
      .first();

    if (!row) {
      return new Response('Feed not found', { status: 404 });
    }

    const feedConfig = parseFeedRow(row);

    try {
      const upstreamResp = await fetch(feedConfig.url, {
        headers: {
          'User-Agent': DEFAULT_USER_AGENT,
          Accept: DEFAULT_ACCEPT,
        },
        cf: { cacheTtl: 600, cacheEverything: true },
      });

      if (!upstreamResp.ok) {
        return new Response(`Upstream error: ${upstreamResp.status}`, { status: 502 });
      }

      const rawText = await upstreamResp.text();
      const upstreamContentType = upstreamResp.headers.get('Content-Type');
      const { body, defaultContentType } = await filterFeed(
        rawText,
        upstreamContentType,
        feedConfig,
        row.slug,
        env,
        ctx
      );

      const response = new Response(body, {
        status: 200,
        headers: {
          'Content-Type': upstreamContentType || defaultContentType,
          'Cache-Control': 'public, max-age=900',
        },
      });

      ctx.waitUntil(cache.put(cacheKey, response.clone()));
      return response;
    } catch (err) {
      return new Response(`Fetch failed: ${err.message}`, { status: 500 });
    }
  },
};
