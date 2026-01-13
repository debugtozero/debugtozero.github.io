# 联系我
<div class="contact-hero">
  <div class="contact-content">
    <h1>让我们讨论后端问题</h1>
    <p>无论是架构设计、性能优化还是技术交流，我都很乐意与你沟通。</p>
  </div>
  <div class="contact-illustration">
    <div class="contact-icon">💬</div>
  </div>
</div>

## 联系方式

<div class="contact-methods">

<div class="contact-card primary">
  <div class="contact-icon-wrapper">
    <div class="contact-method-icon">📧</div>
  </div>
  <div class="contact-info">
    <h3>邮箱</h3>
    <p>最快的联系方式，通常 24 小时内回复。</p>
    <a href="mailto:18057812356@163.com" class="contact-link">18057812356@163.com</a>
  </div>
</div>

<div class="contact-card">
  <div class="contact-icon-wrapper">
    <div class="contact-method-icon">🐙</div>
  </div>
  <div class="contact-info">
    <h3>GitHub</h3>
    <p>开源项目与工程实践交流。</p>
    <a href="https://github.com/debugtozero" target="_blank" class="contact-link">github.com/debugtozero</a>
  </div>
</div>
</div>

## 在线留言

<div class="contact-form-section">
  <div class="form-intro">
    <h3>发送消息</h3>
    <p>请尽量提供背景、技术栈与期望结果，便于快速定位问题。</p>
  </div>
  <div class="form-hint">
    <span>响应时间：工作日 24 小时内</span>
    <span>建议：附上复现步骤或日志摘要</span>
  </div>
  <div class="form-status" id="form-status" role="status" aria-live="polite"></div>

  <form class="contact-form" action="#" method="POST" autocomplete="on">
    <div class="form-row">
      <div class="form-group">
        <label for="name">姓名 <span class="required">*</span></label>
        <input type="text" id="name" name="name" required maxlength="30" autocomplete="name" placeholder="请输入你的姓名">
        <p class="form-help">用于称呼</p>
        <p class="form-error" id="error-name"></p>
      </div>
      <div class="form-group">
        <label for="email">邮箱 <span class="required">*</span></label>
        <input type="email" id="email" name="email" required maxlength="60" autocomplete="email" placeholder="请输入你的邮箱">
        <p class="form-help">用于回复</p>
        <p class="form-error" id="error-email"></p>
      </div>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label for="role">角色/公司</label>
        <input type="text" id="role" name="role" maxlength="60" autocomplete="organization-title" placeholder="如：后端工程师 / 某某科技">
      </div>
      <div class="form-group">
        <label for="phone">电话（可选）</label>
        <input type="tel" id="phone" name="phone" autocomplete="tel" pattern="^[0-9\\-\\+\\s]{6,20}$" placeholder="用于紧急联系">
      </div>
    </div>
    <div class="form-group">
      <label for="subject">主题 <span class="required">*</span></label>
      <select id="subject" name="subject" required>
        <option value="">请选择主题</option>
        <optgroup label="工程与架构">
          <option value="architecture">架构设计</option>
          <option value="microservices">微服务治理</option>
          <option value="observability">可观测性</option>
        </optgroup>
        <optgroup label="性能与稳定性">
          <option value="performance">性能优化</option>
          <option value="database">数据库优化</option>
          <option value="stability">稳定性与SLO</option>
        </optgroup>
        <optgroup label="协作与合作">
          <option value="devops">DevOps</option>
          <option value="collaboration">合作机会</option>
          <option value="other">其他</option>
        </optgroup>
      </select>
      <p class="form-error" id="error-subject"></p>
    </div>
    <div class="form-row">
      <div class="form-group">
        <label for="timeline">期望节奏</label>
        <select id="timeline" name="timeline">
          <option value="">请选择</option>
          <option value="asap">尽快沟通</option>
          <option value="this-week">本周内</option>
          <option value="this-month">本月内</option>
          <option value="plan">仅做方案咨询</option>
        </select>
      </div>
      <div class="form-group">
        <label for="stack">技术栈/环境</label>
        <input type="text" id="stack" name="stack" maxlength="80" placeholder="如：Go, MySQL, Redis, K8s">
      </div>
    </div>
    <div class="form-group">
      <label for="message">消息内容 <span class="required">*</span></label>
      <textarea id="message" name="message" rows="7" required minlength="20" maxlength="800" placeholder="请描述问题背景、现状、目标、已尝试方案..."></textarea>
      <div class="form-counter"><span id="message-count">0</span>/800</div>
      <p class="form-help">建议 20-800 字，信息越完整回复越快</p>
      <p class="form-error" id="error-message"></p>
    </div>
    <div class="form-group">
      <label>期望回复方式</label>
      <div class="form-radio-group">
        <label class="radio-label">
          <input type="radio" name="reply" value="email" checked> 邮箱
        </label>
        <label class="radio-label">
          <input type="radio" name="reply" value="github"> GitHub
        </label>
        <label class="radio-label">
          <input type="radio" name="reply" value="phone"> 电话
        </label>
      </div>
    </div>
    <div class="form-group checkbox-group">
      <label class="checkbox-label">
        <input type="checkbox" name="privacy" value="1" required>
        <span class="checkmark"></span>
        我已了解并同意仅用于沟通目的
      </label>
      <p class="form-error" id="error-privacy"></p>
    </div>
    <div class="form-actions">
      <button type="submit" class="submit-btn">
        <span>发送消息</span>
        <div class="btn-icon">&rarr;</div>
      </button>
      <p class="form-note">若提交无响应，可直接邮件到 18057812356@163.com</p>
    </div>
  </form>
</div>

## 常见问题

<div class="faq-section">

<details class="faq-item">
  <summary>你擅长哪些后端方向？</summary>
  <div class="faq-content">
    <p>我主要关注分布式系统、数据库优化、服务治理与可观测性建设，擅长从工程角度落地高可用方案。</p>
  </div>
</details>

<details class="faq-item">
  <summary>可以提供架构评审或性能诊断吗？</summary>
  <div class="faq-content">
    <p>可以，我会结合业务目标与数据指标给出可执行的优化建议，包括缓存策略、数据库优化与服务治理。</p>
  </div>
</details>

<details class="faq-item">
  <summary>是否接受远程合作？</summary>
  <div class="faq-content">
    <p>可以，支持远程技术咨询或项目合作，欢迎通过邮件沟通具体需求。</p>
  </div>
</details>

<details class="faq-item">
  <summary>如何参与开源协作？</summary>
  <div class="faq-content">
    <p>欢迎在 GitHub 上提 Issue 或 Pull Request，或通过邮件讨论新功能方向。</p>
  </div>
</details>

</div>

## 我的时区和工作时间
<div class="timezone-info">
  <div class="timezone-card">
    <div class="timezone-icon">🌏</div>
    <div class="timezone-details">
      <h4>时区</h4>
      <p>中国标准时间 (UTC+8)</p>
    </div>
  </div>

  <div class="timezone-card">
    <div class="timezone-icon">⏰</div>
    <div class="timezone-details">
      <h4>工作时间</h4>
      <p>周一至周五 9:00 - 18:00</p>
    </div>
  </div>

  <div class="timezone-card">
    <div class="timezone-icon">📞</div>
    <div class="timezone-details">
      <h4>会议时间</h4>
      <p>周一至周五 10:00 - 17:00</p>
    </div>
  </div>
</div>

## 社交媒体

<div class="social-section">
  <p>你也可以在这些平台找到我：
  </p>

  <div class="social-grid">
    <a href="https://github.com/yechen123321" target="_blank" class="social-item github">
      <div class="social-icon">🐙</div>
      <div class="social-info">
        <h4>GitHub</h4>
        <p>项目与工程实践分享</p>
      </div>
    </a>
    <a href="https://juejin.cn/user/200555310356555" target="_blank" class="social-item juejin">
      <div class="social-icon">💎</div>
      <div class="social-info">
        <h4>掘金</h4>
        <p>后端技术文章与经验总结</p>
      </div>
    </a>
  </div>
</div>

---

<div class="contact-footer">
  <p>期待与你交流后端工程实践，一起打造稳定可靠的系统。</p>
  <p class="contact-quote">"稳定不是偶然，而是工程化能力的结果。"</p>
</div>

<script setup>
import { onMounted } from 'vue';

onMounted(() => {
  const form = document.querySelector('.contact-form');
  const status = document.getElementById('form-status');
  const messageField = document.getElementById('message');
  const messageCount = document.getElementById('message-count');

  if (!form || !status || !messageField || !messageCount) return;

  const fields = {
    name: document.getElementById('name'),
    email: document.getElementById('email'),
    subject: document.getElementById('subject'),
    message: messageField,
    privacy: document.querySelector('input[name="privacy"]')
  };

  const errors = {
    name: document.getElementById('error-name'),
    email: document.getElementById('error-email'),
    subject: document.getElementById('error-subject'),
    message: document.getElementById('error-message'),
    privacy: document.getElementById('error-privacy')
  };

  const setStatus = (text, type) => {
    status.textContent = text;
    status.className = 'form-status is-visible';
    if (type === 'error') status.classList.add('is-error');
    if (type === 'success') status.classList.add('is-success');
  };

  const clearStatus = () => {
    status.textContent = '';
    status.className = 'form-status';
  };

  const setError = (key, text) => {
    if (!errors[key]) return;
    errors[key].textContent = text;
    errors[key].classList.add('is-visible');
    if (fields[key]) {
      const target = key === 'privacy' ? fields[key].closest('.checkbox-group') : fields[key];
      if (target) target.classList.add('is-invalid');
    }
  };

  const clearErrors = () => {
    Object.keys(errors).forEach((key) => {
      if (errors[key]) {
        errors[key].textContent = '';
        errors[key].classList.remove('is-visible');
      }
      if (fields[key]) {
        const target = key === 'privacy' ? fields[key].closest('.checkbox-group') : fields[key];
        if (target) target.classList.remove('is-invalid');
      }
    });
  };

  const updateCount = () => {
    messageCount.textContent = messageField.value.length.toString();
  };

  messageField.addEventListener('input', updateCount);
  updateCount();

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    clearErrors();
    clearStatus();

    const nameValue = fields.name ? fields.name.value.trim() : '';
    const emailValue = fields.email ? fields.email.value.trim() : '';
    const subjectValue = fields.subject ? fields.subject.value.trim() : '';
    const messageValue = fields.message ? fields.message.value.trim() : '';
    const privacyChecked = fields.privacy ? fields.privacy.checked : false;

    let hasError = false;

    if (!nameValue) {
      setError('name', '请填写姓名。');
      hasError = true;
    }

    if (!emailValue || !/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(emailValue)) {
      setError('email', '请填写有效邮箱。');
      hasError = true;
    }

    if (!subjectValue) {
      setError('subject', '请选择主题。');
      hasError = true;
    }

    if (messageValue.length < 20) {
      setError('message', '内容过短，请补充更多细节。');
      hasError = true;
    }

    if (!privacyChecked) {
      setError('privacy', '请勾选同意条款。');
      hasError = true;
    }

    if (hasError) {
      setStatus('请完善标红项后再提交。', 'error');
      return;
    }

    setStatus('已收到消息，稍后会通过你选择的方式联系你。', 'success');
    form.reset();
    updateCount();
  });
});
</script>

<style scoped>
.contact-hero {
  background: linear-gradient(135deg, #4285f4 0%, #34a853 100%);
  color: white;
  border-radius: 20px;
  padding: 3rem 2rem;
  margin-bottom: 3rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  position: relative;
  overflow: hidden;
}

.contact-hero::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -20%;
  width: 300px;
  height: 300px;
  background: rgba(255, 255, 255, 0.1);
  border-radius: 50%;
}

.contact-content {
  flex: 1;
  z-index: 1;
}

.contact-content h1 {
  margin: 0 0 1rem 0;
  font-size: 2.5rem;
  font-weight: 700;
}

.contact-content p {
  margin: 0;
  font-size: 1.1rem;
  opacity: 0.9;
}

.contact-illustration {
  z-index: 1;
}

.contact-hero .contact-icon {
  font-size: 4rem;
  opacity: 0.8;
}

.contact-methods {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 1.5rem;
  margin: 3rem 0;
}

.contact-card {
  background: white;
  padding: 1.5rem;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  transition: all 0.3s ease;
  border-left: 4px solid #4285f4;
  display: flex;
  align-items: center;
  gap: 1rem;
}

.contact-card.primary {
  border-left-color: #34a853;
  background: linear-gradient(135deg, rgba(52, 168, 83, 0.02) 0%, rgba(66, 133, 244, 0.02) 100%);
}

.contact-card:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 32px rgba(66, 133, 244, 0.15);
}

.contact-icon-wrapper {
  flex-shrink: 0;
}

.contact-method-icon {
  width: 50px;
  height: 50px;
  background: linear-gradient(135deg, #4285f4 0%, #34a853 100%);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.5rem;
  color: white;
}

.contact-info h3 {
  margin: 0 0 0.5rem 0;
  color: #333;
  font-size: 1.1rem;
}

.contact-info p {
  margin: 0 0 0.5rem 0;
  color: #666;
  font-size: 0.9rem;
}

.contact-link {
  color: #4285f4;
  text-decoration: none;
  font-weight: 500;
  transition: color 0.3s ease;
}

.contact-link:hover {
  color: #3367d6;
}

.contact-form-section {
  background: white;
  padding: 2rem;
  border-radius: 16px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  margin: 3rem 0;
}

.form-intro {
  margin-bottom: 2rem;
  text-align: center;
}

.form-intro h3 {
  margin: 0 0 0.5rem 0;
  color: #333;
  font-size: 1.5rem;
}

.form-intro p {
  margin: 0;
  color: #666;
}

.form-hint {
  display: flex;
  flex-wrap: wrap;
  justify-content: center;
  gap: 12px 24px;
  margin-bottom: 1.5rem;
  color: #666;
  font-size: 0.9rem;
}

.form-hint span {
  background: #f5f7fa;
  border: 1px solid #e6e9ef;
  border-radius: 999px;
  padding: 6px 12px;
}

.form-status {
  display: none;
  margin: 0 auto 1.5rem;
  max-width: 600px;
  padding: 0.75rem 1rem;
  border-radius: 10px;
  font-size: 0.95rem;
  color: #475569;
  background: #f8fafc;
  border: 1px solid #e2e8f0;
}

.form-status.is-visible {
  display: block;
}

.form-status.is-error {
  color: #b91c1c;
  background: #fff1f2;
  border-color: #fecdd3;
}

.form-status.is-success {
  color: #15803d;
  background: #ecfdf3;
  border-color: #bbf7d0;
}

.contact-form {
  max-width: 600px;
  margin: 0 auto;
}

.form-row {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  margin-bottom: 1rem;
}

.form-group {
  margin-bottom: 1rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  color: #333;
  font-weight: 500;
}

.required {
  color: #ea4335;
  font-weight: 700;
}

.form-group input,
.form-group select,
.form-group textarea {
  width: 100%;
  padding: 0.75rem;
  border: 2px solid #e0e0e0;
  border-radius: 8px;
  font-size: 1rem;
  transition: border-color 0.3s ease;
  box-sizing: border-box;
}

.form-group input:focus,
.form-group select:focus,
.form-group textarea:focus {
  outline: none;
  border-color: #4285f4;
}

.form-group textarea {
  resize: vertical;
  min-height: 120px;
}

.form-group input.is-invalid,
.form-group select.is-invalid,
.form-group textarea.is-invalid {
  border-color: #ef4444;
  box-shadow: 0 0 0 3px rgba(239, 68, 68, 0.12);
}

.checkbox-group.is-invalid {
  border-radius: 10px;
  padding: 0.5rem;
  border: 1px solid #fecdd3;
  background: #fff1f2;
}

.form-help {
  margin: 0.5rem 0 0;
  color: #8b94a6;
  font-size: 0.85rem;
}

.form-error {
  margin: 0.35rem 0 0;
  color: #b91c1c;
  font-size: 0.85rem;
  display: none;
}

.form-error.is-visible {
  display: block;
}

.form-counter {
  text-align: right;
  margin-top: 0.35rem;
  color: #8b94a6;
  font-size: 0.85rem;
}

.form-radio-group {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  margin-top: 0.25rem;
}

.radio-label {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: #666;
  font-size: 0.95rem;
}

.checkbox-group {
  display: flex;
  align-items: center;
}

.checkbox-label {
  display: flex;
  align-items: center;
  cursor: pointer;
  font-size: 0.9rem;
  color: #666;
}

.checkbox-label input[type="checkbox"] {
  width: auto;
  margin-right: 0.5rem;
}

.submit-btn {
  background: linear-gradient(135deg, #4285f4 0%, #34a853 100%);
  color: white;
  border: none;
  padding: 1rem 2rem;
  border-radius: 25px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  width: 100%;
  box-shadow: 0 4px 15px rgba(66, 133, 244, 0.3);
}

.submit-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(66, 133, 244, 0.4);
}

.form-actions {
  display: grid;
  gap: 0.75rem;
}

.form-note {
  margin: 0;
  color: #8b94a6;
  font-size: 0.85rem;
  text-align: center;
}

.faq-section {
  margin: 3rem 0;
}

.faq-item {
  background: white;
  border-radius: 12px;
  margin-bottom: 1rem;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.05);
  overflow: hidden;
}

.faq-item summary {
  padding: 1.5rem;
  cursor: pointer;
  font-weight: 600;
  color: #333;
  background: #f8f9fa;
  border-left: 4px solid #4285f4;
  transition: background 0.3s ease;
}

.faq-item summary:hover {
  background: #e9ecef;
}

.faq-content {
  padding: 1.5rem;
  border-top: 1px solid #e0e0e0;
}

.faq-content p {
  margin: 0;
  color: #666;
  line-height: 1.6;
}

.timezone-info {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
  gap: 1rem;
  margin: 2rem 0;
}

.timezone-card {
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  display: flex;
  align-items: center;
  gap: 1rem;
  text-align: center;
}

.timezone-icon {
  font-size: 2rem;
}

.timezone-details h4 {
  margin: 0 0 0.5rem 0;
  color: #333;
}

.timezone-details p {
  margin: 0;
  color: #666;
  font-size: 0.9rem;
}

.social-section {
  margin: 3rem 0;
}

.social-section > p {
  text-align: center;
  color: #666;
  margin-bottom: 2rem;
}

.social-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 1rem;
}

.social-item {
  background: white;
  padding: 1.5rem;
  border-radius: 12px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08);
  text-decoration: none;
  color: inherit;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 1rem;
  border-left: 4px solid #4285f4;
}

.social-item:hover {
  transform: translateY(-4px);
  box-shadow: 0 8px 32px rgba(66, 133, 244, 0.15);
}

.social-icon {
  font-size: 2rem;
  width: 50px;
  height: 50px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #4285f4 0%, #34a853 100%);
  border-radius: 12px;
  color: white;
}

.social-info h4 {
  margin: 0 0 0.25rem 0;
  color: #333;
}

.social-info p {
  margin: 0;
  color: #666;
  font-size: 0.9rem;
}

.contact-footer {
  text-align: center;
  margin: 3rem 0;
  padding: 2rem;
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  border-radius: 16px;
}

.contact-footer p {
  margin: 0 0 1rem 0;
  color: #666;
}

.contact-quote {
  font-style: italic;
  color: #4285f4;
  font-weight: 500;
}

@media (max-width: 768px) {
  .contact-hero {
    flex-direction: column;
    text-align: center;
    gap: 1rem;
  }

  .contact-content h1 {
    font-size: 2rem;
  }

  .contact-methods {
    grid-template-columns: 1fr;
  }

  .form-row {
    grid-template-columns: 1fr;
  }

  .timezone-info {
    grid-template-columns: 1fr;
  }

  .social-grid {
    grid-template-columns: 1fr;
  }

  .contact-card {
    flex-direction: column;
    text-align: center;
  }
}
</style>
