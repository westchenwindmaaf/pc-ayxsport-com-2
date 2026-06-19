// public/site-helper.js
(function() {
  'use strict';

  const SITE_DATA = {
    url: 'https://pc-ayxsport.com',
    keyword: '爱游戏体育',
    notice: '本页面提供关于体育赛事和游戏资讯的信息展示，所有内容仅供个人参考。'
  };

  const CONFIG = {
    cardTitle: '欢迎访问',
    badgeLabel: '关键词',
    tipText: '请使用支持JavaScript的现代浏览器访问以获取完整体验。'
  };

  const TAG_STYLES = ['primary', 'secondary', 'accent'];

  function createElement(tag, attributes, children) {
    const el = document.createElement(tag);
    if (attributes) {
      Object.keys(attributes).forEach(key => {
        el.setAttribute(key, attributes[key]);
      });
    }
    if (children) {
      children.forEach(child => {
        if (typeof child === 'string') {
          el.appendChild(document.createTextNode(child));
        } else if (child instanceof Node) {
          el.appendChild(child);
        }
      });
    }
    return el;
  }

  function generateBadge(text, styleIndex) {
    const badge = createElement('span', {
      'class': 'site-badge',
      'data-style': TAG_STYLES[styleIndex % TAG_STYLES.length]
    });
    badge.textContent = text;
    return badge;
  }

  function buildCard() {
    const card = createElement('div', { 'class': 'info-card', 'id': 'helper-card' });

    const title = createElement('h2', { 'class': 'card-title' });
    title.textContent = CONFIG.cardTitle + ' ' + SITE_DATA.keyword;
    card.appendChild(title);

    const desc = createElement('p', { 'class': 'card-desc' });
    desc.textContent = SITE_DATA.notice;
    card.appendChild(desc);

    const linkWrap = createElement('p', { 'class': 'card-link' });
    const link = createElement('a', {
      'href': SITE_DATA.url,
      'target': '_blank',
      'rel': 'noopener noreferrer'
    });
    link.textContent = '前往 ' + SITE_DATA.keyword + ' 官网';
    linkWrap.appendChild(link);
    card.appendChild(linkWrap);

    const badgeContainer = createElement('div', { 'class': 'badge-group' });
    const badge1 = generateBadge(SITE_DATA.keyword, 0);
    const badge2 = generateBadge('体育资讯', 1);
    const badge3 = generateBadge('游戏平台', 2);
    badgeContainer.appendChild(badge1);
    badgeContainer.appendChild(badge2);
    badgeContainer.appendChild(badge3);
    card.appendChild(badgeContainer);

    const tip = createElement('div', { 'class': 'access-tip' });
    tip.textContent = CONFIG.tipText;
    card.appendChild(tip);

    return card;
  }

  function injectStyles() {
    const style = document.createElement('style');
    style.textContent = `
      .info-card {
        background: #f9f9fb;
        border: 1px solid #dcdde1;
        border-radius: 12px;
        padding: 24px;
        max-width: 480px;
        margin: 20px auto;
        box-shadow: 0 4px 12px rgba(0,0,0,0.06);
        font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        line-height: 1.6;
        color: #2f3640;
      }
      .card-title {
        font-size: 1.5rem;
        font-weight: 600;
        margin: 0 0 12px 0;
        color: #353b48;
      }
      .card-desc {
        margin: 0 0 16px 0;
        font-size: 0.95rem;
        color: #636e72;
      }
      .card-link a {
        display: inline-block;
        background: #40739e;
        color: white;
        padding: 8px 20px;
        border-radius: 6px;
        text-decoration: none;
        font-weight: 500;
        transition: background 0.2s;
      }
      .card-link a:hover {
        background: #2c3e50;
      }
      .badge-group {
        margin: 16px 0;
        display: flex;
        flex-wrap: wrap;
        gap: 8px;
      }
      .site-badge {
        display: inline-block;
        padding: 4px 12px;
        border-radius: 20px;
        font-size: 0.8rem;
        font-weight: 500;
        background: #e8e8ee;
        color: #2d3436;
      }
      .site-badge[data-style="primary"] {
        background: #0984e3;
        color: white;
      }
      .site-badge[data-style="secondary"] {
        background: #00b894;
        color: white;
      }
      .site-badge[data-style="accent"] {
        background: #6c5ce7;
        color: white;
      }
      .access-tip {
        margin-top: 12px;
        padding: 10px 14px;
        background: #ffeaa7;
        border-radius: 8px;
        font-size: 0.85rem;
        color: #2d3436;
        border-left: 4px solid #fdcb6e;
      }
    `;
    document.head.appendChild(style);
  }

  function init() {
    injectStyles();
    const card = buildCard();
    const target = document.body;
    if (target) {
      target.insertBefore(card, target.firstChild);
    } else {
      document.addEventListener('DOMContentLoaded', function() {
        document.body.insertBefore(card, document.body.firstChild);
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();