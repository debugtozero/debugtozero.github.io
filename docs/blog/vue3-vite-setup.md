---
title: 数据库索引与查询优化实践
date: 2024-01-10
tags: [数据库, MySQL, PostgreSQL, 性能优化]
description: 结合常见慢查询场景，介绍索引设计、EXPLAIN 分析与优化策略。
---

# 数据库索引与查询优化实践
<div class="article-header">
  <div class="article-meta">
    <span class="article-tag">Database</span>
    <span>📅 2024-01-10</span>
    <span>👀 1.9k</span>
    <span>⏱️ 11 分钟阅读</span>
  </div>
</div>

数据库优化的核心是“减少扫描、减少回表、减少不必要的 IO”。本文从索引设计和查询习惯出发，整理一套实用清单。

## 什么时候需要索引

- 过滤条件稳定、选择性高的字段
- 连接条件、排序字段、分组字段
- 高频查询与核心业务表

## 索引类型与使用建议

- **B-Tree**：通用索引，适合范围查询
- **覆盖索引**：减少回表，提高读取效率
- **复合索引**：遵循最左前缀原则

## 复合索引顺序

```sql
CREATE INDEX idx_order_user_status
ON orders(user_id, status, created_at);
```

- 将过滤度最高的字段放前面
- 与查询的 `WHERE` 条件顺序保持一致

## EXPLAIN 读法

重点关注：
- `type` 是否为 `range` / `ref`
- `rows` 是否过大
- 是否出现 `Using filesort` / `Using temporary`

## 常见优化策略

1. 避免 `SELECT *`，只取必要字段
2. 深度分页使用游标分页（seek pagination）
3. 合理拆分大表，降低单表写入压力
4. 结合缓存减少热数据访问

## 游标分页示例

```sql
SELECT id, user_id, status, created_at
FROM orders
WHERE created_at < '2024-01-01'
ORDER BY created_at DESC
LIMIT 20;
```

## 总结

索引不是越多越好。保持索引与查询一致、定期分析慢查询、在业务变化时同步调整索引，才能持续保持性能稳定。

<style scoped>
.article-header {
  margin-bottom: 2rem;
  padding-bottom: 1rem;
  border-bottom: 2px solid #f0f0f0;
}

.article-meta {
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 14px;
  color: #666;
  flex-wrap: wrap;
}

.article-tag {
  background: linear-gradient(135deg, #4285f4 0%, #34a853 100%);
  color: white;
  padding: 6px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

code {
  background: rgba(66, 133, 244, 0.1);
  padding: 2px 6px;
  border-radius: 4px;
  font-size: 0.9em;
}

pre {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 1rem;
  overflow-x: auto;
  border-left: 4px solid #4285f4;
}

pre code {
  background: transparent;
  padding: 0;
}
</style>
