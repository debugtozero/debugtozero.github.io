---
title: API 设计规范与版本治理
date: 2024-01-12
tags: [API, REST, 版本治理, 鉴权]
description: 统一资源命名、响应结构、错误码与版本策略，打造可维护的接口体系。
---

# API 设计规范与版本治理
<div class="article-header">
  <div class="article-meta">
    <span class="article-tag">API</span>
    <span>📅 2024-01-12</span>
    <span>👀 2.7k</span>
    <span>⏱️ 12 分钟阅读</span>
  </div>
</div>

一个稳定的 API 体系，核心是“可预期”。统一命名、清晰版本策略、可定位的错误码，能显著降低协作成本。

## 资源命名与动词使用

- 资源使用复数名词，例如 `/users`、`/orders`
- 动作通过 HTTP 方法表达，例如 `POST /orders`
- 复杂动作可以使用子资源或动作名，例如 `/orders/{id}/cancel`

## 版本策略

- **推荐**：在路径中显式版本，例如 `/v1/users`
- **备选**：Header 版本，例如 `Accept: application/vnd.app.v1+json`
- **原则**：向后不兼容才升级主版本

## 统一响应格式

```json
{
  "code": "OK",
  "message": "success",
  "data": {
    "id": 1024,
    "name": "alice"
  },
  "requestId": "req_8f02f3"
}
```

```json
{
  "code": "USER_NOT_FOUND",
  "message": "user not found",
  "data": null,
  "requestId": "req_8f02f3"
}
```

## 错误码设计

- 业务错误使用业务码，例如 `ORDER_STOCK_LACK`
- 系统错误统一为 `SYSTEM_ERROR`
- 结合 `requestId` 便于排查日志

## 分页、过滤与排序

```
GET /orders?status=paid&limit=20&cursor=eyJpZCI6MTIzfQ
```

- 推荐使用 `cursor` 进行分页，避免深度分页性能问题
- 过滤参数明确字段含义，避免过多自由文本

## 幂等与重试

- 对创建类接口提供 `Idempotency-Key`
- 结合请求去重表或幂等状态机
- 重试策略需考虑超时与重复提交

## 鉴权与限流

- 用户态接口采用 OAuth2/JWT
- 关键操作增加二次校验
- 限流规则可按用户、IP、业务维度组合

## 设计检查清单

- 资源命名是否一致
- 是否有明确的错误码与日志关联
- 是否支持幂等与安全控制
- 是否为未来演进预留版本空间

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
