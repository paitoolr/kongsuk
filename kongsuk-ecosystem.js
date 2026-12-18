/* Kongsuk Symbiotic Ecosystem Bridge (Supports both Local Portal & Static Public Hosting) */
(function () {
  const scriptEl = document.currentScript;
  const appId = (scriptEl && scriptEl.getAttribute('data-app')) || 'web';
  const mode = (scriptEl && scriptEl.getAttribute('data-mode')) || 'local';
  const isPublic = mode === 'public';
  const showPromo = !['finflow', 'affiliate', 'shop', 'dashboard', 'home', 'talk'].includes(appId);

  const LINKS = isPublic
    ? [
        { id: 'home', href: './index.html', label: '🏠 กองสุขหน้าหลัก' },
        { id: 'talk', href: './naikongsuk_talk.html', label: '🗣️ คุยสดนายกอง สุข' },
        { id: 'welfare', href: './welfare.html', label: '👷 สวัสดิการแรงงาน' },
        { id: 'shop', href: './shop.html', label: '🛒 ร้านค้าฟาร์ม & พิกัด' },
        { id: 'ea', href: './ea.html', label: '📈 ซอฟต์แวร์ EA' },
        { id: 'radio', href: './radio90s.html', label: '📻 วิทยุ 90s FM' },
        { id: 'horoscope', href: './horoscope.html', label: '🔮 ดูดวงฟรี' },
        { id: 'lottery', href: './lottery.html', label: '🎟️ เลขเด็ด' },
        { id: 'line', href: 'https://line.me/R/ti/p/@val8437d', label: '💬 LINE @val8437d', external: true }
      ]
    : [
        { id: 'dashboard', href: '/', label: '🏠 ศูนย์บัญชาการ' },
        { id: 'talk', href: '/naikongsuk_talk.html', label: '🗣️ คุยสด' },
        { id: 'welfare', href: '/welfare.html', label: '👷 สวัสดิการแรงงาน' },
        { id: 'affiliate', href: '/affiliate.html', label: '🛒 ทำเงิน' },
        { id: 'studio', href: '/gemini_studio.html', label: '✨ Gemini Studio' },
        { id: 'radio', href: '/radio90s.html', label: '📻 90s FM' },
        { id: 'horoscope', href: '/horoscope.html', label: '🔮 ดูดวง' },
        { id: 'lottery', href: '/lottery.html', label: '🎟️ เลขเด็ด' },
        { id: 'finflow', href: '/index_finflow.html', label: '💰 FinFlow' },
        { id: 'line', href: 'https://line.me/R/ti/p/@val8437d', label: '💬 LINE ฟาร์ม', external: true }
      ];

  const PROMO_TITLES = {
    radio: '📻 ฟังเพลงยุค 90 เพลินๆ — ของดีคัดพิเศษจากกองสุขฟาร์ม',
    horoscope: '🔮 เช็กดวงแล้ว เสริมพลังและดูแลสุขภาพต่อได้เลย',
    lottery: '🍀 เสริมโชคลาภ & ของมงคลคัดพิเศษจากกองสุข',
    welfare: '👷 ดูแลสิทธิแรงงานแล้ว อย่าลืมดูแลสุขภาพและลดค่าไฟที่บ้านด้วยครับ'
  };

  function injectStyles() {
    if (document.getElementById('ks-eco-style')) return;
    const style = document.createElement('style');
    style.id = 'ks-eco-style';
    style.textContent = `
      .ks-eco-nav {
        position: sticky;
        top: 0;
        z-index: 999;
        display: flex;
        align-items: center;
        gap: 6px;
        overflow-x: auto;
        padding: 8px 12px;
        background: rgba(11, 13, 18, 0.94);
        backdrop-filter: blur(10px);
        border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        font-family: 'Prompt', 'Sarabun', system-ui, sans-serif;
        scrollbar-width: none;
      }
      .ks-eco-nav::-webkit-scrollbar { display: none; }
      .ks-eco-founder {
        flex: 0 0 auto;
        display: inline-flex;
        align-items: center;
        gap: 7px;
        text-decoration: none;
        padding: 3px 10px 3px 4px;
        border-radius: 999px;
        background: linear-gradient(135deg, rgba(245, 183, 0, 0.2), rgba(16, 185, 129, 0.16));
        border: 1px solid rgba(245, 183, 0, 0.55);
        color: #fef08a;
        font-size: 12px;
        font-weight: 800;
        white-space: nowrap;
      }
      .ks-eco-founder img {
        width: 24px;
        height: 24px;
        border-radius: 50%;
        object-fit: cover;
        border: 1.5px solid #f5b700;
      }
      .ks-eco-pill {
        flex: 0 0 auto;
        text-decoration: none;
        color: #d1d5db;
        background: rgba(255, 255, 255, 0.06);
        border: 1px solid rgba(255, 255, 255, 0.1);
        border-radius: 999px;
        padding: 5px 11px;
        font-size: 12px;
        font-weight: 600;
        transition: all 0.15s ease;
        white-space: nowrap;
      }
      .ks-eco-pill:hover {
        color: #fff;
        border-color: rgba(245, 183, 0, 0.55);
      }
      .ks-eco-pill.is-active {
        background: rgba(245, 183, 0, 0.16);
        border-color: rgba(245, 183, 0, 0.55);
        color: #fde68a;
      }
      .ks-eco-pill.is-line {
        background: rgba(16, 185, 129, 0.16);
        border-color: rgba(16, 185, 129, 0.45);
        color: #6ee7b7;
      }
      body.live-mode .ks-eco-nav,
      body.live-mode .ks-eco-promo {
        display: none !important;
      }
      .ks-eco-promo {
        max-width: 760px;
        margin: 20px auto 28px;
        padding: 16px;
        background: linear-gradient(180deg, rgba(20, 24, 33, 0.96), rgba(13, 16, 23, 0.98));
        border: 1px solid rgba(245, 183, 0, 0.28);
        border-radius: 16px;
        color: #f3f4f6;
        font-family: 'Prompt', 'Sarabun', system-ui, sans-serif;
        box-shadow: 0 12px 30px rgba(0, 0, 0, 0.35);
      }
      .ks-eco-promo-head {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: 10px;
        flex-wrap: wrap;
        margin-bottom: 12px;
      }
      .ks-eco-promo-title {
        font-size: 15px;
        font-weight: 700;
        color: #fde68a;
      }
      .ks-eco-promo-more {
        font-size: 12px;
        font-weight: 600;
        color: #6ee7b7;
        text-decoration: none;
      }
      .ks-eco-grid {
        display: grid;
        grid-template-columns: 1fr;
        gap: 10px;
      }
      @media (min-width: 640px) {
        .ks-eco-grid { grid-template-columns: repeat(3, 1fr); }
      }
      .ks-eco-card {
        background: rgba(255, 255, 255, 0.04);
        border: 1px solid rgba(255, 255, 255, 0.09);
        border-radius: 12px;
        padding: 12px;
        display: flex;
        flex-direction: column;
        justify-content: space-between;
        gap: 8px;
      }
      .ks-eco-badge {
        display: inline-block;
        font-size: 11px;
        font-weight: 700;
        color: #34d399;
        background: rgba(16, 185, 129, 0.14);
        border-radius: 6px;
        padding: 2px 7px;
        align-self: flex-start;
      }
      .ks-eco-name {
        font-size: 13px;
        font-weight: 600;
        color: #f9fafb;
        line-height: 1.4;
      }
      .ks-eco-cta {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        width: 100%;
        padding: 8px 10px;
        border-radius: 9px;
        background: #f5b700;
        color: #0b0d10;
        font-size: 12px;
        font-weight: 700;
        text-decoration: none;
        border: none;
        cursor: pointer;
      }
      .ks-eco-cta.is-farm {
        background: #10b981;
        color: #042116;
      }
      .ks-eco-foot {
        margin-top: 10px;
        padding-top: 10px;
        border-top: 1px solid rgba(255, 255, 255, 0.08);
        display: flex;
        justify-content: space-between;
        align-items: center;
        gap: 8px;
        flex-wrap: wrap;
        font-size: 12px;
        color: #9ca3af;
      }
      .ks-eco-foot a {
        color: #fde68a;
        text-decoration: none;
        font-weight: 600;
      }
    `;
    document.head.appendChild(style);
  }

  function injectNav() {
    if (document.querySelector('.ks-eco-nav')) return;
    const nav = document.createElement('nav');
    nav.className = 'ks-eco-nav';
    nav.setAttribute('aria-label', 'แถบเชื่อมระบบนิเวศกองสุข');
    const personaFile = appId === 'welfare'
      ? 'naikongsuk_worker.jpg'
      : (appId === 'radio' ? 'naikongsuk_dj90s.jpg' : (appId === 'ea' ? 'naikongsuk_trader.jpg' : 'naikongsuk_avatar.jpg'));
    const avatarSrc = isPublic ? ('./' + personaFile) : ('/assets/' + personaFile);
    const founderBadge = document.createElement('a');
    founderBadge.className = 'ks-eco-founder';
    founderBadge.href = isPublic ? './index.html' : '/';
    founderBadge.innerHTML = `<img src="${avatarSrc}" alt="นายกอง สุข" onerror="this.style.display='none'"><span>นายกอง สุข</span>`;
    nav.appendChild(founderBadge);
    LINKS.forEach(link => {
      const a = document.createElement('a');
      a.className = 'ks-eco-pill';
      if (link.id === appId) a.classList.add('is-active');
      if (link.id === 'line') a.classList.add('is-line');
      a.href = link.href;
      a.textContent = link.label;
      if (link.external) {
        a.target = '_blank';
        a.rel = 'noopener noreferrer';
      }
      nav.appendChild(a);
    });
    document.body.insertBefore(nav, document.body.firstChild);
  }

  function trackClick(code) {
    if (isPublic) return;
    try {
      const payload = JSON.stringify({ code: code, source: appId });
      if (navigator.sendBeacon) {
        const blob = new Blob([payload], { type: 'application/json' });
        navigator.sendBeacon('/api/affiliate/click', blob);
      } else {
        fetch('/api/affiliate/click', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: payload,
          keepalive: true
        }).catch(() => {});
      }
    } catch (_) {}
  }

  async function fetchCatalogForContext() {
    if (!isPublic) {
      try {
        const res = await fetch('/api/affiliate?context=' + encodeURIComponent(appId));
        if (res.ok) return await res.json();
      } catch (_) {}
    }
    const res = await fetch('./affiliate_catalog.json');
    if (!res.ok) return [];
    let items = await res.json();
    const matched = items.filter(it => Array.isArray(it.contexts) && it.contexts.includes(appId));
    if (matched.length) items = matched;
    items.sort((a, b) => {
      const aReady = (a.affiliate_url || '').trim() ? 0 : 1;
      const bReady = (b.affiliate_url || '').trim() ? 0 : 1;
      return aReady - bReady || (a.id || 99) - (b.id || 99);
    });
    return items;
  }

  async function injectPromo() {
    if (!showPromo || document.querySelector('.ks-eco-promo')) return;
    try {
      const items = await fetchCatalogForContext();
      if (!Array.isArray(items) || items.length === 0) return;
      const picked = items.slice(0, 3);

      const box = document.createElement('section');
      box.className = 'ks-eco-promo';
      box.setAttribute('aria-label', 'สินค้าแนะนำจากกองสุข');

      const title = PROMO_TITLES[appId] || '🛒 สินค้าแนะนำจากระบบนิเวศกองสุข';
      const moreHref = isPublic ? './shop.html' : '/affiliate.html';
      box.innerHTML = `
        <div class="ks-eco-promo-head">
          <div class="ks-eco-promo-title">${title}</div>
          <a class="ks-eco-promo-more" href="${moreHref}">ดูทั้งหมด (${items.length}) →</a>
        </div>
        <div class="ks-eco-grid"></div>
        <div class="ks-eco-foot">
          <span>คัดสรรและดูแลเองโดย <strong>นายกอง สุข</strong> • ฟาร์มเห็ดคำกอง</span>
          <a href="https://line.me/R/ti/p/@val8437d" target="_blank" rel="noopener noreferrer">ทักตรงหา นายกอง สุข (LINE @val8437d)</a>
        </div>
      `;

      const grid = box.querySelector('.ks-eco-grid');
      picked.forEach(item => {
        const hasUrl = Boolean((item.affiliate_url || '').trim());
        const targetHref = hasUrl ? item.affiliate_url : 'https://line.me/R/ti/p/@val8437d';
        const isFarm = item.category === 'kongsuk_farm';
        const btnLabel = isFarm
          ? '🍄 สั่งตรงฟาร์ม (' + item.code + ')'
          : (hasUrl ? '🛒 ดูพิกัด (' + item.code + ')' : '💬 ขอพิกัด ' + item.code + ' ทาง LINE');

        const card = document.createElement('div');
        card.className = 'ks-eco-card';
        card.innerHTML = `
          <div>
            <span class="ks-eco-badge">${item.code} • ${item.price_range}</span>
            <div class="ks-eco-name" style="margin-top:6px;">${item.product_name}</div>
          </div>
          <a class="ks-eco-cta ${isFarm ? 'is-farm' : ''}" href="${targetHref}" target="_blank" rel="noopener noreferrer">${btnLabel}</a>
        `;
        card.querySelector('.ks-eco-cta').addEventListener('click', () => trackClick(item.code));
        grid.appendChild(card);
      });

      document.body.appendChild(box);
    } catch (_) {}
  }

  function init() {
    injectStyles();
    injectNav();
    injectPromo();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
