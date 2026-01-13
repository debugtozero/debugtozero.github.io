---
layout: home

hero:
  name: "你好，我是David"
  text: "后端工程师"
  tagline: "专注于分布式系统、数据库与高可用架构，记录服务端工程实践与思考"
  image:
    src: /hero-image.svg
    alt: David
  actions:
    - theme: brand
      text: 开始阅读
      link: /blog/
    - theme: alt
      text: 关于我
      link: /about/

features:
  - icon: 🧩
    title: 架构设计
    details: 单体到微服务的演进、领域建模与服务治理，强调可扩展与可维护
  - icon: ⚙️
    title: API 设计
    details: REST/gRPC 规范、版本治理与鉴权策略，打造一致的接口体验
  - icon: 🗄️
    title: 数据库与缓存
    details: MySQL/PostgreSQL 索引优化、Redis 缓存策略与一致性实践
  - icon: 📈
    title: 性能与稳定性
    details: 压测、限流、熔断、降级与容量规划，关注 SLO 与稳定交付
  - icon: 🔍
    title: 可观测性
    details: 日志、指标、链路追踪与告警体系，快速定位故障
  - icon: ☁️
    title: 云原生与 DevOps
    details: Docker、Kubernetes、CI/CD 自动化与灰度发布

---

<style>
.VPHome {
  background: linear-gradient(135deg, #f5f7fa 0%, #c3cfe2 100%);
}
</style>

## 最新文章
<div class="article-list">

<div class="article-card">
  <div class="article-meta">
    <span class="article-tag">Linux</span>
    <span>📅 2024-01-20</span>
    <span>👀 3.1k</span>
  </div>
  <h3><a href="/blog/linux-nginx-setup">Linux 环境下 Nginx 源码编译与配置指南</a></h3>
  <p>从依赖安装、编译参数到服务启动与配置优化，梳理一套可复用的 Nginx 部署流程。</p>
  <div class="article-tags">
    <span>Linux</span>
    <span>Nginx</span>
    <span>服务器</span>
    <span>运维</span>
  </div>
</div>

<div class="article-card">
  <div class="article-meta">
    <span class="article-tag">Microservices</span>
    <span>📅 2024-01-18</span>
    <span>👀 2.6k</span>
  </div>
  <h3><a href="/blog/nodejs-microservices">Node.js 微服务拆分与通信实践</a></h3>
  <p>从服务边界划分、契约设计到链路追踪与容错，分享一套适合中小团队的微服务落地方案。</p>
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
  <h3><a href="/blog/typescript-best-practices">API 设计规范与版本治理</a></h3>
  <p>统一响应格式、错误码、分页与幂等策略，打造可维护、可演进的 API 体系。</p>
  <div class="article-tags">
    <span>API</span>
    <span>版本治理</span>
    <span>鉴权</span>
  </div>
</div>

</div>

<style scoped>
.article-list {
  margin-top: 2rem;
}

.article-card {
  background: white;
  border-radius: 16px;
  padding: 24px;
  margin-bottom: 24px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  border-left: 4px solid #4285f4;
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
</style>
