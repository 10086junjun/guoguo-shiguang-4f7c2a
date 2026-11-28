/* ============================================================
   果果食光 · 工具层
   ============================================================ */
window.Pages = window.Pages || {};
window.Actions = window.Actions || {};
window.GG = window.GG || {};

(function () {
  const GG = window.GG;

  GG.$ = (sel, root) => (root || document).querySelector(sel);
  GG.$$ = (sel, root) => Array.from((root || document).querySelectorAll(sel));
  GG.$id = (id) => document.getElementById(id);

  GG.esc = function (s) {
    return String(s == null ? '' : s)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  };

  GG.clamp = (n, a, b) => Math.max(a, Math.min(b, n));

  GG.money = function (n) {
    const v = Math.round((Number(n) || 0) * 100) / 100;
    return v.toFixed(2).replace(/\.00$/, '').replace(/(\.\d)0$/, '$1');
  };

  GG.yen = function (n, cls) {
    return '<span class="price ' + (cls || '') + '"><i class="yen">¥</i>' + GG.money(n) + '</span>';
  };

  GG.starsHTML = function (rating, cls) {
    const p = GG.clamp((Number(rating) || 0) / 5 * 100, 0, 100);
    return '<span class="stars ' + (cls || '') + '" style="--p:' + p + '%"><i></i></span>';
  };

  GG.uid = function (prefix) {
    return (prefix || 'id') + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
  };

  GG.todayKey = function (ts) {
    const d = ts ? new Date(ts) : new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };

  GG.clock = function (ts) {
    const d = ts ? new Date(ts) : new Date();
    return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  };

  GG.dateCN = function (ts) {
    const d = ts ? new Date(ts) : new Date();
    return (d.getMonth() + 1) + '月' + d.getDate() + '日';
  };

  GG.mmss = function (sec) {
    sec = Math.max(0, Math.ceil(sec));
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return String(m).padStart(2, '0') + ':' + String(s).padStart(2, '0');
  };

  GG.durationText = function (mins) {
    mins = Math.max(0, Math.round(mins));
    if (mins < 60) return mins + ' 分钟';
    const h = Math.floor(mins / 60);
    const m = mins % 60;
    return h + ' 小时' + (m ? ' ' + m + ' 分' : '');
  };

  GG.weekday = function (ts) {
    const names = ['日', '一', '二', '三', '四', '五', '六'];
    return '周' + names[new Date(ts).getDay()];
  };

  GG.debounce = function (fn, wait) {
    let t = null;
    return function () {
      const args = arguments;
      const ctx = this;
      clearTimeout(t);
      t = setTimeout(() => fn.apply(ctx, args), wait || 200);
    };
  };

  GG.sleep = (ms) => new Promise((r) => setTimeout(r, ms));

  GG.on = function (root, selector, type, handler) {
    root.querySelectorAll(selector).forEach((el) => el.addEventListener(type, handler));
  };

  GG.delegate = function (root, selector, type, handler) {
    root.addEventListener(type, function (e) {
      const t = e.target.closest(selector);
      if (t && root.contains(t)) handler(e, t);
    });
  };

  /* ---------- 图标 ---------- */
  const P = {
    back: '<path d="M15 5l-7 7 7 7"/>',
    forward: '<path d="M9 5l7 7-7 7"/>',
    down: '<path d="M6 9l6 6 6-6"/>',
    up: '<path d="M6 15l6-6 6 6"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M16.5 16.5L21 21"/>',
    pin: '<path d="M12 21s7-6.3 7-11a7 7 0 1 0-14 0c0 4.7 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    bell: '<path d="M18 8a6 6 0 1 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9z"/><path d="M10 21h4"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    check: '<path d="M20 6L9 17l-5-5"/>',
    cart: '<circle cx="9.2" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3.5h2.2l2.3 10.4a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 1.9-1.5L21 8H6"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7.5V12l3.2 1.9"/>',
    phone: '<path d="M21.5 16.6v2.7a2 2 0 0 1-2.2 2 19.7 19.7 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.7 19.7 0 0 1 1.6 3.6a2 2 0 0 1 2-2.2h2.7a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L7.3 9.2a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>',
    message: '<path d="M21 11.5a8.4 8.4 0 0 1-9 8.4 9.4 9.4 0 0 1-4.2-1L3 21l1.9-4.5A8.4 8.4 0 0 1 12 3a8.4 8.4 0 0 1 9 8.5z"/>',
    share: '<circle cx="18" cy="5" r="2.7"/><circle cx="6" cy="12" r="2.7"/><circle cx="18" cy="19" r="2.7"/><path d="M8.5 10.8l7-4.2M8.5 13.2l7 4.2"/>',
    heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8z"/>',
    home: '<path d="M3 10.5L12 3l9 7.5"/><path d="M5 9.5V21h14V9.5"/><path d="M9.5 21v-6h5v6"/>',
    receipt: '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v18H6a2 2 0 0 1-2-2z"/><path d="M8 3v18"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 3.6-6 8-6s8 2 8 6"/>',
    filter: '<path d="M3 5h18M6 12h12M10 19h4"/>',
    fire: '<path d="M12 22c4 0 7-2.8 7-6.5 0-4.5-5-6.5-5-10.5 0 0-3 1.5-5 5-1-1-1.5-2.5-1.5-2.5C6.5 9 5 11.7 5 15.5 5 19.2 8 22 12 22z"/>',
    gift: '<rect x="3" y="8" width="18" height="4" rx="1"/><path d="M5 12v9h14v-9M12 8v13"/><path d="M12 8S9.5 3 7.5 4.5 9 8 12 8zM12 8s2.5-5 4.5-3.5S15 8 12 8z"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
    edit: '<path d="M4 20h4L20 8l-4-4L4 16z"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9L7 7M17 17l2.1 2.1M19.1 4.9L17 7M7 17l-2.1 2.1"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.1"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    ticket: '<path d="M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2 2 2 0 0 0 0 4 2 2 0 0 1-2 2H5a2 2 0 0 1-2-2 2 2 0 0 0 0-4z"/><path d="M12 7v10" stroke-dasharray="2 3"/>',
    sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14"/>',
    camera: '<path d="M4 8h3l2-3h6l2 3h3v12H4z"/><circle cx="12" cy="13" r="4"/>',
    wallet: '<path d="M3 7a2 2 0 0 1 2-2h13v3"/><path d="M3 7v11a2 2 0 0 0 2 2h16V8H5a2 2 0 0 1-2-1z"/><circle cx="17" cy="13.5" r="1"/>',
    lightning: '<path d="M13 2L4 14h6l-1 8 10-13h-6z"/>',
    star: '<path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9z" fill="currentColor" stroke="none"/>',
    starO: '<path d="M12 2.6l2.9 5.9 6.5.9-4.7 4.6 1.1 6.5L12 17.4l-5.8 3.1 1.1-6.5L2.6 9.4l6.5-.9z"/>',
    lock: '<rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/>',
    smile: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5a4.5 4.5 0 0 0 7 0M9 9.5h.1M15 9.5h.1"/>',
    copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1"/>',
    refresh: '<path d="M21 12a9 9 0 1 1-2.6-6.4M21 3v6h-6"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    coin: '<circle cx="12" cy="12" r="9"/><path d="M9 9.5c0-1.4 1.3-2.3 3-2.3s3 .9 3 2.3-1.3 2.2-3 2.2-3 .9-3 2.3 1.3 2.3 3 2.3 3-.9 3-2.3M12 5v2M12 17v2"/>',
    bike: '<circle cx="5.5" cy="17.5" r="3.5"/><circle cx="18.5" cy="17.5" r="3.5"/><path d="M5.5 17.5l4.5-7h5l3.5 7M9 6h3l3 4.5"/>',
    map: '<path d="M9 18l-6 3V6l6-3 6 3 6-3v15l-6 3z"/><path d="M9 3v15M15 6v15"/>',
    crown: '<path d="M3 7l4 4 5-7 5 7 4-4-2 12H5z"/>',
    spark2: '<path d="M12 2l1.5 6.5L20 10l-6.5 1.5L12 18l-1.5-6.5L4 10l6.5-1.5z"/>'
  };

  GG.icon = function (name, cls) {
    const p = P[name] || '';
    return '<svg class="' + (cls || 'icon') + '" viewBox="0 0 24 24" aria-hidden="true">' + p + '</svg>';
  };

  GG.avatarEmojis = ['🐱', '🍊', '🐰', '🍓', '🐻', '🌙', '🍋', '🐧', '🦊', '🍑'];

  /* ---------- 声音 / 震动 ---------- */
  GG.audio = {
    ctx: null,
    init: function () {
      if (this.ctx) return;
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      try { this.ctx = new AC(); } catch (e) {}
    },
    play: function (kind) {
      try {
        if (window.Store && Store.state && Store.state.settings && Store.state.settings.sound === false) return;
      } catch (e) {}
      this.init();
      if (!this.ctx) return;
      if (this.ctx.state === 'suspended') this.ctx.resume();
      const now = this.ctx.currentTime;
      const map = {
        tap: [[660, 0.045]],
        add: [[880, 0.06], [1180, 0.07]],
        success: [[784, 0.1], [1046, 0.12], [1318, 0.16]],
        pay: [[523, 0.08], [784, 0.1]],
        error: [[300, 0.12], [220, 0.16]],
        ding: [[1320, 0.08], [1760, 0.12]]
      };
      const seq = map[kind] || map.tap;
      let t = now;
      seq.forEach(([freq, dur]) => {
        const o = this.ctx.createOscillator();
        const g = this.ctx.createGain();
        o.type = kind === 'error' ? 'square' : 'sine';
        o.frequency.value = freq;
        g.gain.setValueAtTime(0.0001, t);
        g.gain.exponentialRampToValueAtTime(kind === 'error' ? 0.03 : 0.045, t + 0.012);
        g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
        o.connect(g);
        g.connect(this.ctx.destination);
        o.start(t);
        o.stop(t + dur + 0.02);
        t += dur * 0.8;
      });
    }
  };

  GG.vibrate = function (pattern) {
    try {
      if (window.Store && Store.state && Store.state.settings && Store.state.settings.vibrate === false) return;
    } catch (e) {}
    if (navigator.vibrate) {
      try { navigator.vibrate(pattern || 8); } catch (e) {}
    }
  };

  /* ---------- 图片覆盖（把照片放进 assets/dishes、assets/shops 即可替换插画） ---------- */
  GG.USE_PHOTOS = false; // 老的手动按 id 放图开关；新数据用 dish.photo
  GG.foodSrc = function (file) {
    if (!file) return '';
    if (window.FOOD_INLINE && window.FOOD_INLINE[file]) return window.FOOD_INLINE[file];
    if (/^e[0-9a-f]{8,}_\d+\.webp$/i.test(file)) return 'assets/exact/' + encodeURIComponent(file);
    return 'assets/food/' + encodeURIComponent(file);
  };
  GG.foodImg = function (file, pos, alt) {
    if (!file) return '';
    return '<img src="' + GG.foodSrc(file) + '" alt="' + GG.esc(alt || '') + '" loading="lazy" decoding="async"' +
      (pos ? ' style="object-position:' + pos + '"' : '') +
      ' onerror="this.remove()">';
  };
  GG.photoHTML = function (kind, id, alt) {
    if (!GG.USE_PHOTOS) return '';
    const folder = kind === 'shop' ? 'shops' : 'dishes';
    return '<img src="assets/' + folder + '/' + encodeURIComponent(id) + '.jpg" alt="' + GG.esc(alt || '') +
      '" loading="lazy" onerror="this.remove()">';
  };

  GG.artHTML = function (emoji, colors, opts) {
    opts = opts || {};
    const a = (colors && colors[0]) || '#ffe0b2';
    const b = (colors && colors[1]) || '#ffb74d';
    const cls = ['art'];
    if (opts.cls) cls.push(opts.cls);
    const style = '--a:' + a + ';--b:' + b + ';' + (opts.style || '');
    return '<div class="' + cls.join(' ') + '" style="' + style + '">' +
      (opts.badge ? '<span class="art-badge">' + GG.esc(opts.badge) + '</span>' : '') +
      '<span class="emoji" style="' + (opts.fs ? '--fs:' + opts.fs : '') + '">' + (emoji || '🍽️') + '</span>' +
      (opts.photo ? opts.photo : '') +
      (opts.extra || '') +
      '</div>';
  };

  GG.artColors = [
    ['#ffe5b8', '#ffb46b'], ['#ffe0d3', '#ff9c86'], ['#ffe9c9', '#f2b878'],
    ['#e3f2d9', '#9ed49a'], ['#dfeafb', '#9fc2ef'], ['#f4e2ff', '#c6a3ef'],
    ['#ffe4ef', '#f5a9c6'], ['#ffedc2', '#ffc44d'], ['#e2f4ee', '#95d4c3']
  ];

  GG.pickColors = function (seed) {
    let h = 0;
    const s = String(seed || 'x');
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return GG.artColors[h % GG.artColors.length];
  };

  GG.specText = function (selected) {
    if (!selected) return '';
    return selected.map((s) => s.value).filter(Boolean).join(' · ');
  };

  GG.isToday = function (ts) {
    return GG.todayKey(ts) === GG.todayKey();
  };

  GG.lastNDays = function (n) {
    const out = [];
    const now = new Date();
    for (let i = n - 1; i >= 0; i--) {
      const d = new Date(now.getFullYear(), now.getMonth(), now.getDate() - i);
      out.push(d);
    }
    return out;
  };

  /* 全局清理器 */
  window.Cleanup = {
    fns: [],
    add(fn) { if (typeof fn === 'function') this.fns.push(fn); },
    run() {
      this.fns.forEach((fn) => {
        try { fn(); } catch (e) {}
      });
      this.fns = [];
    }
  };
})();
