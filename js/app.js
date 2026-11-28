/* ============================================================
   果果食光 · 应用入口 / 路由
   ============================================================ */
(function () {
  const GG = window.GG;
  const $ = GG.$;

  const TITLES = {
    home: '首页',
    search: '搜索',
    shop: '店铺',
    checkout: '确认订单',
    order: '订单跟踪',
    orders: '我的订单',
    ledger: '自律账本',
    me: '我的',
    address: '收货地址',
    coupons: '我的红包',
    favorites: '我的收藏',
    settings: '设置',
    messages: '消息中心',
    member: '果果会员',
    reviews: '我的评价'
  };

  let currentName = 'home';

  function parseRoute() {
    let raw = location.hash.replace(/^#/, '');
    if (!raw) raw = '/home';
    const qi = raw.indexOf('?');
    const path = qi >= 0 ? raw.slice(0, qi) : raw;
    const qs = qi >= 0 ? raw.slice(qi + 1) : '';
    const parts = path.split('/').filter(Boolean).map((p) => {
      try { return decodeURIComponent(p); } catch (e) { return p; }
    });
    return {
      name: parts[0] || 'home',
      parts: parts,
      params: new URLSearchParams(qs)
    };
  }

  const Router = {
    go: function (path) {
      if (!path) return;
      if (!path.startsWith('/')) path = '/' + path;
      if (location.hash === '#' + path) {
        Router.render();
      } else {
        location.hash = path;
      }
    },
    start: function () {
      window.addEventListener('hashchange', function () {
        Router.render();
      });
      if (!location.hash) {
        try { history.replaceState(null, '', location.pathname + location.search + '#/home'); } catch (e) {}
      }
      Router.render();
    },
    render: function () {
      Cleanup.run();
      UI.closeAllSheets();
      const layer = document.getElementById('layer-root');
      if (layer) {
        Array.from(layer.children).forEach((el) => {
          if (el.classList && (
            el.classList.contains('overlay') ||
            el.classList.contains('ritual-overlay') ||
            el.classList.contains('poster-modal') ||
            el.classList.contains('pay-overlay')
          )) {
            el.remove();
          }
        });
      }
      try { Store.autoSettle(); } catch (e) {}
      const route = parseRoute();
      currentName = route.name;
      const pageFn = Pages[route.name] || Pages.notfound;
      let page;
      try {
        page = pageFn(route);
      } catch (err) {
        console.error('页面渲染失败', route.name, err);
        page = {
          html: '<div class="page">' + UI.subpageNav('出错了') +
            UI.empty('🛠️', '这个页面没加载出来', '回到首页再试一次吧。',
              '<button class="btn btn-primary" data-go="/home">回首页</button>') + '</div>',
          bind: function () {}
        };
      }
      const view = document.getElementById('view');
      view.innerHTML = page.html;
      view.scrollTop = 0;
      const dock = document.getElementById('dock-root');
      if (dock) dock.innerHTML = '';
      if (page.bind) {
        try { page.bind(); } catch (err) { console.error('页面绑定失败', route.name, err); }
      }
      UI.tabbar(route.name);
      document.title = (TITLES[route.name] ? TITLES[route.name] + ' · ' : '') + GG.APP.name + ' · ' + GG.APP.slogan;
      document.body.setAttribute('data-route', route.name);
    }
  };

  window.Router = Router;

  /* ---------- 全局返回 / 跳转 ---------- */
  document.addEventListener('click', function (e) {
    const back = e.target.closest('[data-back]');
    if (back) {
      e.preventDefault();
      if (history.length > 1) history.back();
      else Router.go('/home');
      return;
    }
    const go = e.target.closest('[data-go]');
    if (go) {
      e.preventDefault();
      Router.go(go.getAttribute('data-go'));
    }
  });

  /* ---------- 兜底页面 ---------- */
  Pages.notfound = function () {
    return {
      html: '<div class="page">' + UI.subpageNav('页面走丢了') +
        UI.empty('🐱', '这里没有外卖', '你点的页面可能被猫叼走了，回首页重新看看吧。',
          '<button class="btn btn-primary" data-go="/home">回首页</button>') + '</div>',
      bind: function () {}
    };
  };

  /* ---------- 初始化 ---------- */
  function init() {
    Store.load();
    Router.start();

    if (!Store.state.onboarded) {
      setTimeout(() => {
        if (window.showOnboarding) window.showOnboarding();
      }, 260);
    }

    // 定时检查送达，自动入账
    setInterval(function () {
      const res = Store.autoSettle();
      if (res.orders.length) {
        UI.toast('你的外卖已送达，去订单页完成结算吧', 'ok');
        UI.audio.play('ding');
        UI.vibrate([15, 40, 15]);
        if (res.achievements.length && window.showAchievement) window.showAchievement(res.achievements);
        if (currentName !== 'order') UI.tabbar(currentName);
        else Router.render();
      }
    }, 5000);

    // 注册离线缓存（HTTP 打开时生效）
    if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
      window.addEventListener('load', function () {
        navigator.serviceWorker.register('sw.js').catch(function () {});
      });
    }

    // 让页面在点击时创建音频上下文
    const unlock = function () {
      UI.audio.init();
      document.removeEventListener('pointerdown', unlock);
    };
    document.addEventListener('pointerdown', unlock);

    console.log('%c果果食光 · 点得到，吃不到', 'color:#9a6b00;font-weight:bold;font-size:14px');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
