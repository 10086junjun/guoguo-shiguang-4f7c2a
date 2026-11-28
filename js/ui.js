/* ============================================================
   果果食光 · UI 组件
   ============================================================ */
(function () {
  const GG = window.GG;

  const UI = {
    /* ---------- toast ---------- */
    toast: function (msg, type, ms) {
      const root = document.getElementById('toast-root');
      if (!root) return;
      const el = document.createElement('div');
      el.className = 'toast ' + (type || '');
      el.textContent = msg;
      root.appendChild(el);
      while (root.children.length > 3) root.removeChild(root.firstChild);
      setTimeout(() => {
        el.classList.add('out');
        setTimeout(() => el.remove(), 240);
      }, ms || 1900);
    },

    /* ---------- 弹层 ---------- */
    _sheets: [],
    sheet: function (opts) {
      opts = opts || {};
      const root = document.getElementById('layer-root');
      const overlay = document.createElement('div');
      overlay.className = 'overlay sheet-overlay';
      overlay.innerHTML =
        '<div class="mask"></div>' +
        '<div class="sheet ' + (opts.className || '') + (opts.grabber === false ? ' grabberless' : '') + '">' +
          (opts.title ? '<div class="sheet-head"><div class="sheet-title">' + opts.title + '</div>' +
            '<button class="sheet-close" type="button" aria-label="关闭">' + GG.icon('close', 'icon sm') + '</button></div>' : '') +
          (opts.sub ? '<div class="sheet-sub">' + opts.sub + '</div>' : '') +
          '<div class="sheet-body">' + (opts.body || '') + '</div>' +
          (opts.footer ? '<div class="sheet-foot">' + opts.footer + '</div>' : '') +
        '</div>';
      root.appendChild(overlay);
      const sheetEl = overlay.querySelector('.sheet');
      const bodyEl = overlay.querySelector('.sheet-body');
      const footEl = overlay.querySelector('.sheet-foot');
      let closed = false;
      const inst = {
        overlay, sheet: sheetEl, body: bodyEl, footer: footEl,
        close: function () {
          if (closed) return;
          closed = true;
          overlay.querySelector('.mask').style.opacity = '0';
          sheetEl.style.transform = 'translateY(102%)';
          sheetEl.style.transition = 'transform .22s ease';
          setTimeout(() => overlay.remove(), 230);
          UI._sheets = UI._sheets.filter((s) => s !== inst);
          if (opts.onClose) opts.onClose();
        }
      };
      overlay.querySelector('.mask').addEventListener('click', () => {
        if (opts.closeOnMask !== false) inst.close();
      });
      const closeBtn = overlay.querySelector('.sheet-close');
      if (closeBtn) closeBtn.addEventListener('click', inst.close);
      UI._sheets.push(inst);
      if (opts.onMount) {
        try { opts.onMount(inst); } catch (e) { console.error(e); }
      }
      return inst;
    },

    closeAllSheets: function () {
      UI._sheets.slice().forEach((s) => s.close());
      UI._sheets = [];
    },

    closeTopSheet: function () {
      const s = UI._sheets[UI._sheets.length - 1];
      if (s) s.close();
    },

    confirm: function (opts) {
      opts = opts || {};
      const root = document.getElementById('layer-root');
      const overlay = document.createElement('div');
      overlay.className = 'overlay center';
      overlay.innerHTML =
        '<div class="mask"></div>' +
        '<div class="modal">' +
          (opts.emoji ? '<div style="font-size:32px;margin-bottom:6px">' + opts.emoji + '</div>' : '') +
          '<div class="modal-title">' + (opts.title || '提示') + '</div>' +
          (opts.text ? '<div class="modal-text">' + opts.text + '</div>' : '') +
          '<div class="modal-actions">' +
            '<button class="btn btn-ghost" data-cancel>' + (opts.cancelText || '取消') + '</button>' +
            '<button class="btn ' + (opts.danger ? 'btn-red' : 'btn-primary') + '" data-ok>' + (opts.okText || '确定') + '</button>' +
          '</div>' +
        '</div>';
      root.appendChild(overlay);
      const close = () => overlay.remove();
      overlay.querySelector('[data-cancel]').addEventListener('click', () => {
        close();
        if (opts.onCancel) opts.onCancel();
      });
      overlay.querySelector('[data-ok]').addEventListener('click', () => {
        close();
        if (opts.onOk) opts.onOk();
      });
      overlay.querySelector('.mask').addEventListener('click', close);
      return { close };
    },

    alert: function (title, text, emoji) {
      return UI.confirm({
        title, text, emoji,
        cancelText: '知道了', okText: '好', onOk: null
      });
    },

    /* ---------- 导航 ---------- */
    subpageNav: function (title, right) {
      return '<div class="subpage-nav">' +
        '<button class="nav-side" type="button" data-back aria-label="返回">' + GG.icon('back') + '</button>' +
        '<h1>' + title + '</h1>' +
        '<div class="right-slot">' + (right || '') + '</div>' +
      '</div>';
    },

    tabbar: function (active) {
      const el = document.getElementById('tabbar');
      if (!el) return;
      const show = ['home', 'orders', 'ledger', 'me'].indexOf(active) >= 0;
      el.classList.toggle('show', show);
      if (!show) { el.innerHTML = ''; return; }
      const hasLive = window.Store && Store.state.orders.some((o) => !o.settled);
      const items = [
        { key: 'home', label: '首页', icon: 'home', go: '/home' },
        { key: 'orders', label: '订单', icon: 'receipt', go: '/orders', dot: hasLive },
        { key: 'ledger', label: '账本', icon: 'book', go: '/ledger' },
        { key: 'me', label: '我的', icon: 'user', go: '/me' }
      ];
      el.innerHTML = items.map((it) =>
        '<button class="tab-item ' + (active === it.key ? 'active' : '') + '" type="button" data-go="' + it.go + '">' +
          GG.icon(it.icon) +
          '<span>' + it.label + '</span>' +
          (it.dot ? '<i class="tab-badge">1</i>' : '') +
        '</button>'
      ).join('');
    },

    /* ---------- 食物插画 ---------- */
    dishArt: function (dish, opts) {
      opts = opts || {};
      const colors = dish.bg || GG.pickColors(dish.id);
      let photo = '';
      if (opts.photo !== false) {
        if (dish.photo) photo = GG.foodImg(dish.photo, dish.photoPos, dish.name);
        else if (GG.USE_PHOTOS) photo = GG.photoHTML('dish', dish.id, dish.name);
      }
      return GG.artHTML(dish.emoji, colors, {
        cls: opts.cls || '',
        fs: opts.fs || '',
        badge: opts.badge || '',
        style: opts.style || '',
        photo: photo
      });
    },
    shopArt: function (merchant, opts) {
      opts = opts || {};
      let photo = '';
      if (opts.photo !== false) {
        if (merchant.photo) photo = GG.foodImg(merchant.photo, '50% 50%', merchant.name);
        else if (GG.USE_PHOTOS) photo = GG.photoHTML('shop', merchant.id, merchant.name);
      }
      return GG.artHTML(merchant.emojis[0], merchant.art, {
        cls: opts.cls || '',
        fs: opts.fs || '',
        badge: opts.badge || '',
        photo: photo
      });
    },

    /* ---------- 其它 ---------- */
    flyBall: function (fromEl, emoji) {
      const target = document.querySelector('.cart-bubble');
      if (!fromEl || !target) return;
      const phone = document.getElementById('phone');
      const pr = phone.getBoundingClientRect();
      const fr = fromEl.getBoundingClientRect();
      const tr = target.getBoundingClientRect();
      const ball = document.createElement('div');
      ball.className = 'fly-ball';
      ball.textContent = emoji || '🛒';
      ball.style.left = (fr.left - pr.left + fr.width / 2 - 9) + 'px';
      ball.style.top = (fr.top - pr.top + fr.height / 2 - 9) + 'px';
      document.getElementById('fly-root').appendChild(ball);
      const dx = tr.left - pr.left + tr.width / 2 - (fr.left - pr.left + fr.width / 2);
      const dy = tr.top - pr.top + tr.height / 2 - (fr.top - pr.top + fr.height / 2);
      if (ball.animate) {
        const anim = ball.animate([
          { transform: 'translate(0,0) scale(1)', opacity: 1 },
          { transform: 'translate(' + dx * 0.5 + 'px,' + (dy - 40) + 'px) scale(1.15)', opacity: 1, offset: 0.55 },
          { transform: 'translate(' + dx + 'px,' + dy + 'px) scale(.35)', opacity: 0.4 }
        ], { duration: 560, easing: 'cubic-bezier(.3,.7,.3,1)' });
        anim.onfinish = () => ball.remove();
      } else {
        setTimeout(() => ball.remove(), 100);
      }
      target.classList.add('bump');
      setTimeout(() => target.classList.remove('bump'), 380);
    },

    confetti: function (container, n) {
      if (!container) return;
      const colors = ['#ffd100', '#ff7a00', '#ff4d3a', '#12b76a', '#ffb3c1', '#7cc6ff'];
      let html = '';
      for (let i = 0; i < (n || 28); i++) {
        const left = Math.random() * 100;
        const delay = Math.random() * 4;
        const dur = 4 + Math.random() * 5;
        const size = 5 + Math.random() * 6;
        const color = colors[i % colors.length];
        const radius = Math.random() > 0.5 ? '50%' : '2px';
        html += '<i style="left:' + left + '%;background:' + color + ';animation-delay:' + delay + 's;animation-duration:' + dur +
          's;width:' + size + 'px;height:' + (size * 1.6) + 'px;border-radius:' + radius + '"></i>';
      }
      container.innerHTML = html;
    },

    empty: function (emoji, title, text, action) {
      return '<div class="empty"><div class="empty-emoji">' + emoji + '</div><h4>' + title + '</h4><p>' + text + '</p>' + (action || '') + '</div>';
    },

    couponExpire: function (ts) {
      if (!ts) return '';
      const d = new Date(ts);
      return (d.getMonth() + 1) + '.' + String(d.getDate()).padStart(2, '0') + ' 到期';
    },

    copy: function (text) {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(text).then(() => UI.toast('已复制', 'ok'));
      } else {
        UI.toast('长按可复制');
      }
    },

    /* 头像颜色 */
    avatarBg: function (i) {
      const bgs = ['#fff3d6', '#ffe6e8', '#e9f7e9', '#e8f1ff', '#f5e9ff', '#fff0df'];
      return bgs[i % bgs.length];
    }
  };

  window.UI = UI;
  UI.audio = GG.audio;
  UI.vibrate = GG.vibrate;

  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') UI.closeTopSheet();
  });
})();
