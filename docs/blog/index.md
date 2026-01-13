# 博客文章

欢迎来到我的后端工程笔记！这里记录分布式系统、数据库、API 设计、可观测性与工程实践中的经验总结。

## 最新文章
<div class="article-grid">

<div class="article-card">
  <div class="article-meta">
    <span class="article-tag">Linux</span>
    <span>📅 2024-01-20</span>
    <span>👀 3.1k</span>
  </div>
  <h3><a href="./linux-nginx-setup">Linux 环境下 Nginx 源码编译与配置指南</a></h3>
  <p>从依赖安装、编译参数到服务启动与配置优化，梳理一套可复用的 Nginx 部署流程。</p>
  <div class="article-tags">
    <span>Linux</span>
    <span>Nginx</span>
    <span>服务器</span>
  </div>
</div>

<div class="article-card">
  <div class="article-meta">
    <span class="article-tag">Microservices</span>
    <span>📅 2024-01-18</span>
    <span>👀 2.6k</span>
  </div>
  <h3><a href="./nodejs-microservices">Node.js 微服务拆分与通信实践</a></h3>
  <p>服务边界、通信协议、链路追踪与容错机制，适合中小团队的微服务落地路线。</p>
  <div class="article-tags">
    <span>Node.js</span>
    <span>微服务</span>
    <span>服务治理</span>
  </div>
</div>

<div class="article-card">
  <div class="article-meta">
    <span class="article-tag">API</span>
    <span>📅 2024-01-12</span>
    <span>👀 2.1k</span>
  </div>
  <h3><a href="./typescript-best-practices">API 设计规范与版本治理</a></h3>
  <p>统一响应格式、错误码、分页与幂等策略，打造可维护、可演进的 API 体系。</p>
  <div class="article-tags">
    <span>API</span>
    <span>版本治理</span>
    <span>鉴权</span>
  </div>
</div>

<div class="article-card">
  <div class="article-meta">
    <span class="article-tag">Database</span>
    <span>📅 2024-01-10</span>
    <span>👀 1.8k</span>
  </div>
  <h3><a href="./vue3-vite-setup">数据库索引与查询优化实践</a></h3>
  <p>从索引设计、复合索引顺序到 EXPLAIN 分析，提升查询性能与稳定性。</p>
  <div class="article-tags">
    <span>MySQL</span>
    <span>PostgreSQL</span>
    <span>性能优化</span>
  </div>
</div>

<div class="article-card">
  <div class="article-meta">
    <span class="article-tag">Architecture</span>
    <span>📅 2024-01-08</span>
    <span>👀 1.6k</span>
  </div>
  <h3><a href="./frontend-frameworks">架构选择：单体、模块化与微服务</a></h3>
  <p>结合团队规模与业务复杂度，比较三种后端架构的优缺点与演进路径。</p>
  <div class="article-tags">
    <span>架构设计</span>
    <span>单体</span>
    <span>微服务</span>
  </div>
</div>

</div>

## 文章分类

- **架构设计** (4篇)
  - 单体/模块化 (2篇)
  - 微服务与治理 (2篇)
- **数据与存储** (3篇)
  - MySQL/PostgreSQL (2篇)
  - Redis (1篇)
- **工程实践** (3篇)
  - 可观测性 (1篇)
  - 性能优化 (1篇)
  - DevOps (1篇)
- **Linux 与运维** (2篇)

<style scoped>
.article-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 24px;
  margin: 2rem 0;
}

.article-card {
  background: white;
  border-radius: 16px;
  padding: 24px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  border-left: 4px solid #4285f4;
  height: fit-content;
}

.article-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 32px rgba(66, 133, 244, 0.15);
}

.article-meta {
  display: flex;
  align-items: center;
  gap: 16px;
  margin-bottom: 12px;
  font-size: 14px;
  color: #666;
  flex-wrap: wrap;
}

.article-tag {
  background: linear-gradient(135deg, #4285f4 0%, #34a853 100%);
  color: white;
  padding: 4px 12px;
  border-radius: 12px;
  font-size: 12px;
  font-weight: 500;
}

.article-card h3 {
  margin: 0 0 12px 0;
  font-size: 1.25rem;
  font-weight: 600;
}

.article-card h3 a {
  color: #333;
  text-decoration: none;
  transition: color 0.3s ease;
}

.article-card h3 a:hover {
  color: #4285f4;
}

.article-card p {
  color: #666;
  line-height: 1.6;
  margin-bottom: 16px;
}

.article-tags {
  display: flex;
  gap: 8px;
  flex-wrap: wrap;
}

.article-tags span {
  background: rgba(66, 133, 244, 0.1);
  color: #4285f4;
  padding: 4px 8px;
  border-radius: 8px;
  font-size: 12px;
}

@media (max-width: 768px) {
  .article-grid {
    grid-template-columns: 1fr;
  }

  .article-meta {
    font-size: 12px;
  }
}
</style>
