import { defineConfig } from "vitepress";

export default defineConfig({
  title: "David 的后端笔记",
  description: "后端工程师，关注分布式系统、数据库、可观测性与工程实践",
  lang: "zh-CN",
  base: "/",
  ignoreDeadLinks: true,
  markdown: {
    html: true,
  },
  head: [
    ["link", { rel: "icon", href: "/logo.svg" }],
    [
      "meta",
      { name: "viewport", content: "width=device-width, initial-scale=1.0" },
    ],
  ],
  themeConfig: {
    logo: "/logo.svg",
    nav: [
      { text: "首页", link: "/" },
      { text: "博客", link: "/blog/" },
      { text: "项目", link: "/projects/" },
      { text: "生活", link: "/life/" },
      { text: "关于", link: "/about/" },
      { text: "联系", link: "/contact/" },
    ],
    sidebar: {
      "/blog/": [
        {
          text: "后端工程",
          items: [
            {
              text: "Linux 环境下 Nginx 源码编译与配置指南",
              link: "/blog/linux-nginx-setup",
            },
            {
              text: "Node.js 微服务拆分与通信实践",
              link: "/blog/nodejs-microservices",
            },
            {
              text: "API 设计规范与版本治理",
              link: "/blog/typescript-best-practices",
            },
            {
              text: "数据库索引与查询优化实践",
              link: "/blog/vue3-vite-setup",
            },
            {
              text: "架构选择：单体、模块化与微服务",
              link: "/blog/frontend-frameworks",
            },
            {
              text: "屏蔽词系统",
              link: "/blog/blocked-words.md",
            },{
              text: "基于aop的权限校验",
              link: "/blog/aop-user-verify.md",
            }
          ],
        },
      ],
      "/projects/": [
        {
          text: "项目概览",
          items: [{ text: "后端项目清单", link: "/projects/" }],
        },
      ],
      "/life/": [
        {
          text: "生活点滴",
          items: [
            { text: "山间徒步之旅", link: "/life/travel-mountain" },
            { text: "《深度工作》读后感", link: "/life/book-thinking" },
            { text: "爵士乐的魅力", link: "/life/music-jazz" },
            { text: "新年料理尝试", link: "/life/cooking-adventure" },
            { text: "合肥博物馆参观记", link: "/life/hefei-museum" },
            { text: "陶喆演唱会现场体验", link: "/life/david-tao-concert" },
          ],
        },
      ],
    },
    socialLinks: [{ icon: "github", link: "https://github.com/yechen123321" }],
    footer: {
      message: `
        <div class="custom-footer">
          <div class="footer-section">
            <div class="footer-logo">
              <span class="logo-icon">BE</span>
              <span class="logo-text">David 的后端笔记</span>
            </div>
            <p class="footer-description">记录后端工程、架构设计与稳定性实践，欢迎交流与讨论。</p>
          </div>
          <div class="footer-section">
            <h4>快速链接</h4>
            <ul class="footer-links">
              <li><a href="/about/">关于我</a></li>
              <li><a href="/projects/">项目</a></li>
              <li><a href="/blog/">博客</a></li>
              <li><a href="/contact/">联系</a></li>
            </ul>
          </div>
          <div class="footer-section">
            <h4>更多</h4>
            <ul class="footer-links">
              <li><a href="#">隐私政策</a></li>
              <li><a href="#">使用条款</a></li>
              <li><a href="#">Cookie 政策</a></li>
            </ul>
          </div>
        </div>
        <div class="footer-bottom">
          <p>© 2025 David 的后端笔记. 保留所有权利.</p>
        </div>
      `,
      copyright: "",
    },
    search: {
      provider: "local",
    },
  },
});
