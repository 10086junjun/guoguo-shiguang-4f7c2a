/* ============================================================
   果果食光 · 首页 / 搜索
   ============================================================ */
(function () {
  const GG = window.GG;
  const $ = GG.$;
  const $$ = GG.$$;

  const H = {
    cat: null,
    sort: 'default',
    filters: { min: 0, fee: -1, rating: 0 },
    banner: 0,
    hot: 0
  };

  /* ---------- 地址选择（全站复用） ---------- */
  window.openAddressPicker = function (opts) {
    opts = opts || {};
    const list = Store.addresses();
    const active = Store.activeAddress();
    const body = '<div class="address-list" style="padding:0">' + list.map((a) => {
      const isActive = active && a.id === active.id;
      return '<div class="address-item ' + (isActive ? 'default' : '') + '" data-pick="' + a.id + '">' +
        '<div class="ai-main">' +
          '<div class="ai-name">' + GG.esc(a.name) +
            (a.tag ? '<span class="tag tag-yellow">' + GG.esc(a.tag) + '</span>' : '') +
            (a.isDefault ? '<span class="tag tag-orange">默认</span>' : '') +
            '<span class="ai-phone">' + (a.phone || '').replace(/(\d{3})\d{4}(\d{4})/, '$1****$2') + '</span>' +
          '</div>' +
          '<div class="ai-detail">' + GG.esc(Store.addressLine(a)) + '</div>' +
        '</div>' +
        (isActive ? '<span style="color:#ffb400;font-size:18px">✓</span>' : '') +
      '</div>';
    }).join('') + '</div>' +
    '<div class="address-tip">地址只保存在本机</div>';

    const sheet = UI.sheet({
      title: '选择收货地址',
      body,
      footer: '<button class="btn btn-outline btn-block" data-addr-add>+ 新增收货地址</button>',
      onMount: function (inst) {
        inst.body.querySelectorAll('[data-pick]').forEach((el) => {
          el.addEventListener('click', () => {
            const id = el.getAttribute('data-pick');
            Store.setActiveAddress(id);
            const addr = Store.activeAddress();
            inst.close();
            if (opts.onPick) opts.onPick(addr);
            else UI.toast('已切换至 ' + (addr.short || addr.detail));
          });
        });
        inst.footer.querySelector('[data-addr-add]').addEventListener('click', () => {
          inst.close();
          if (window.openAddressForm) window.openAddressForm(null, () => {
            Router.render();
          });
          else Router.go('/address');
        });
      }
    });
    return sheet;
  };

  /* ---------- 首页筛选 ---------- */
  function filtered() {
    let list = Store.merchants().slice();
    if (H.cat) list = list.filter((m) => m.cats.indexOf(H.cat) >= 0);
    if (H.filters.min > 0) list = list.filter((m) => m.min <= H.filters.min);
    if (H.filters.fee === 0) list = list.filter((m) => m.fee === 0);
    if (H.filters.fee > 0) list = list.filter((m) => m.fee <= H.filters.fee);
    if (H.filters.rating > 0) list = list.filter((m) => m.rating >= H.filters.rating);
    if (H.sort === 'distance') list.sort((a, b) => a.dist - b.dist);
    else if (H.sort === 'sales') list.sort((a, b) => b.monthSales - a.monthSales);
    else if (H.sort === 'rating') list.sort((a, b) => b.rating - a.rating);
    return list;
  }

  function promoLine(m) {
    const tiers = (m.promoTiers || []).slice(0, 3).map((t) => '满' + t.need + '减' + t.off).join(' · ');
    return tiers;
  }

  function merchantCard(m) {
    return '<article class="shop-card pressable" data-go="/shop/' + m.id + '">' +
      UI.shopArt(m, {
        cls: 'shop-art',
        badge: m.brand ? '品牌' : (m.rating >= 4.7 ? '口碑' : ''),
        fs: '42px',
        extra: '<span class="dist-tag" style="position:absolute;right:4px;bottom:4px;z-index:5;background:rgba(255,255,255,.9);color:#4b4f56;font-size:8.5px;padding:1px 4px;border-radius:4px">' + m.dist + 'km</span>'
      }) +
      '<div class="shop-main">' +
        '<div class="shop-name"><span class="name-text">' + GG.esc(m.name) + '</span>' +
          (m.brand ? '<span class="brand-badge">品牌</span>' : '') +
        '</div>' +
        '<div class="shop-rating">' +
          '<span class="rate">' + m.rating.toFixed(1) + '</span>' + GG.starsHTML(m.rating) +
          '<span class="sales">月售 ' + m.monthSales + '</span>' +
          '<span class="sep"></span>' +
          '<span class="eta">' + m.eta + ' 分钟</span>' +
        '</div>' +
        '<div class="shop-meta">' +
          '<span>起送 ¥' + GG.money(m.min) + '</span><span>·</span>' +
          '<span class="fee">配送 ¥' + GG.money(m.fee) + '</span><span>·</span>' +
          '<span>' + GG.esc(m.service) + '</span>' +
        '</div>' +
        '<div class="shop-tags">' +
          (m.tags || []).slice(0, 3).map((t, i) =>
            '<span class="tag ' + (i === 0 ? 'tag-red' : i === 1 ? 'tag-orange' : 'tag-gray') + '">' + GG.esc(t) + '</span>'
          ).join('') +
        '</div>' +
        '<div class="shop-promo">' +
          '<span class="promo-icon">减</span>' +
          '<span class="promo-text">' + GG.esc(promoLine(m)) + '</span>' +
        '</div>' +
      '</div>' +
      (m.rating >= 4.8 ? '<span class="shop-perk">口碑好店</span>' : '') +
    '</article>';
  }

  function shopListHTML() {
    const list = filtered();
    if (!list.length) {
      return UI.empty('🍽️', '这附近暂时没有营业的店', '换个分类，或者把筛选放宽一点试试。');
    }
    return list.map(merchantCard).join('') + '<div class="list-end">已经到底啦</div>';
  }

  function listCountHTML() {
    return '共 ' + filtered().length + ' 家';
  }

  function toolbarHTML() {
    const tabs = [
      { k: 'default', n: '综合排序' },
      { k: 'distance', n: '距离最近' },
      { k: 'sales', n: '销量最高' },
      { k: 'rating', n: '评分最高' }
    ];
    const activeFilter = H.filters.min > 0 || H.filters.fee >= 0 || H.filters.rating > 0;
    return '<div class="list-toolbar">' +
      tabs.map((t) => '<button class="tool ' + (H.sort === t.k ? 'active' : '') + '" data-sort="' + t.k + '">' + t.n + '</button>').join('') +
      '<button class="filter-btn ' + (activeFilter ? 'on' : '') + '" data-filter>' + GG.icon('filter', 'icon') + '筛选' +
        (activeFilter ? '<i style="width:5px;height:5px;border-radius:50%;background:#ff7a00;display:inline-block"></i>' : '') +
      '</button>' +
    '</div>';
  }

  /* ---------- 页面 ---------- */
  Pages.home = function () {
    const addr = Store.activeAddress();
    const today = Store.todayStats();
    const streak = Store.streak();
    const flashes = Store.flashItems();
    const list = filtered();
    const unread = Store.unreadCount ? Store.unreadCount() : 0;
    const isMember = Store.isMember ? Store.isMember() : false;
    const rankIds = ['m1', 'm2', 'm16', 'm20', 'm9'];
    const ranked = rankIds.map((id) => Store.merchant(id)).filter(Boolean);

    const slides = window.BANNERS.map((b, i) =>
      '<div class="banner-slide" style="background:' + b.bg + '" data-go="' + b.go + '">' +
        '<div style="position:relative;z-index:2">' +
          '<span class="b-kicker">' + b.kicker + '</span>' +
          '<h3>' + b.title + '</h3>' +
          '<p>' + b.sub + '</p>' +
        '</div>' +
        '<div class="b-emojis"><span>' + b.emoji + '</span><span>' + b.emoji2 + '</span></div>' +
      '</div>'
    ).join('');

    const topCats = window.CATS.slice(0, 9);
    const cats = topCats.map((c) =>
      '<button class="cat-item ' + (H.cat === c.id ? 'active' : '') + '" data-cat="' + c.id + '">' +
        '<span class="cat-icon" style="--cat-bg:' + c.bg + '">' + c.emoji + '</span>' +
        '<span class="cat-name">' + c.name + '</span>' +
      '</button>'
    ).join('') +
    '<button class="cat-item" data-cat-more>' +
      '<span class="cat-icon" style="--cat-bg:#f2f3f5;font-size:19px">···</span>' +
      '<span class="cat-name">全部分类</span>' +
    '</button>';

    const activeCat = H.cat ? window.CATS.find((c) => c.id === H.cat) : null;

    const flashCards = flashes.map((f) =>
      '<div class="flash-card pressable" data-go="/shop/' + f.merchant.id + '?did=' + f.dish.id + '&flash=1">' +
        UI.dishArt(f.dish, { cls: 'flash-art', fs: '34px' }) +
        '<div class="flash-name">' + GG.esc(f.dish.name) + '</div>' +
        '<div class="flash-price">' + GG.yen(f.price) + '<s style="font-size:9px;color:#b2b7bd">¥' + GG.money(f.orig) + '</s></div>' +
        '<div class="flash-bar"><i style="width:' + f.sold + '%"></i><span>已抢 ' + f.sold + '%</span></div>' +
      '</div>'
    ).join('');

    const hot = window.HOT_WORDS[H.hot % window.HOT_WORDS.length];

    const html =
      '<div class="page with-tabbar home-page">' +
        '<header class="home-head">' +
          '<div class="loc-row">' +
            '<button class="loc" data-loc>' + GG.icon('pin', 'icon') +
              '<span class="loc-name">沈阳市 · ' + GG.esc(addr ? (addr.short || addr.area) : '选择地址') + '</span>' +
              GG.icon('down', 'chev') +
            '</button>' +
            '<div class="head-actions">' +
              '<button class="head-circle" data-go="/messages" aria-label="消息">' + GG.icon('message') + (unread ? '<i class="dot"></i>' : '') + '</button>' +
              '<button class="head-circle" data-kefu aria-label="客服">' + GG.icon('smile') + '</button>' +
            '</div>' +
          '</div>' +
          '<button class="searchbar" data-search>' +
            GG.icon('search') +
            '<span class="search-ph">' +
              '<span class="hotword" id="hotWord"><b>' + hot + '</b></span>' +
              '<span class="caret"></span>' +
            '</span>' +
            '<span class="search-go">搜索</span>' +
          '</button>' +
          '<div class="head-links">' +
            '<button class="head-link" data-go="/shop/m2">🔥 神抢手</button>' +
            '<button class="head-link" data-go="/coupons">🎟️ 天天神券</button>' +
            '<button class="head-link" data-go="/member">🐱 果果会员</button>' +
          '</div>' +
        '</header>' +

        '<div class="home-body">' +
          '<div class="banner">' +
            '<div class="banner-track" id="bannerTrack">' + slides + '</div>' +
            '<div class="banner-dots" id="bannerDots">' +
              window.BANNERS.map((b, i) => '<i class="' + (i === 0 ? 'active' : '') + '" data-dot="' + i + '"></i>').join('') +
            '</div>' +
            '<span class="countdown-chip">今日 23:59 截止</span>' +
          '</div>' +

          '<div class="cats">' + cats + '</div>' +
          (activeCat ? '<div class="cat-filter-bar"><span>已筛选 · ' + activeCat.emoji + ' ' + GG.esc(activeCat.name) + '</span><button type="button" data-clear-cat>清除筛选</button></div>' : '') +

          '<div class="home-perks">' +
            '<button class="perk-card perk-coupon" type="button" data-go="/coupons">' +
              '<span class="perk-emoji">🎟️</span>' +
              '<span class="perk-main"><b>天天神券</b><i>最高可领 ¥22</i></span>' +
              '<span class="perk-go">去领取</span>' +
            '</button>' +
            '<button class="perk-card perk-member" type="button" data-go="/member">' +
              '<span class="perk-emoji">🐱</span>' +
              '<span class="perk-main"><b>果果会员</b><i>' + (isMember ? '已开通 · 免配送费' : '免配送费 · 专属红包') + '</i></span>' +
              '<span class="perk-go">' + (isMember ? '看看' : '开通') + '</span>' +
            '</button>' +
          '</div>' +

          '<button class="save-strip" data-go="/ledger">' +
            '<span class="cat-face">🐱</span>' +
            '<span class="ss-main">' +
              '<span class="ss-line">今天已省 <b>¥' + GG.money(today.saved) + '</b> · 少摄入 <b>' + today.kcal + ' kcal</b></span>' +
              '<span class="ss-sub">' + (streak > 0 ? '连续自律 ' + streak + ' 天' : '今天还没开张，先点一单，热量留给想象') + '</span>' +
            '</span>' +
            '<span class="ss-go">去账本</span>' +
          '</button>' +

          '<section class="flash">' +
            '<div class="flash-head">' +
              '<span class="flash-title">限时抢购</span>' +
              '<span class="flash-sub">神抢手</span>' +
              '<span class="flash-timer"><b id="fh">00</b>:<b id="fm">00</b>:<b id="fs">00</b><span>后结束</span></span>' +
            '</div>' +
            '<div class="flash-scroll">' + flashCards + '</div>' +
          '</section>' +

          '<section class="rank-sec">' +
            '<div class="rank-head"><h3>🏅 沈阳必吃榜</h3><span>本地人反复点</span></div>' +
            '<div class="rank-scroll">' +
              ranked.map((m, i) =>
                '<button class="rank-card" type="button" data-go="/shop/' + m.id + '">' +
                  '<span class="rank-no">0' + (i + 1) + '</span>' +
                  UI.shopArt(m, { fs: '25px' }) +
                  '<span class="rank-main"><b>' + GG.esc(m.name) + '</b><i>' + m.rating.toFixed(1) + ' 分 · 月售 ' + m.monthSales + '</i></span>' +
                  '<span class="rank-badge">必吃</span>' +
                '</button>'
              ).join('') +
            '</div>' +
          '</section>' +

          '<div class="list-caption"><h2>附近商家</h2><span id="listCount">' + listCountHTML() + '</span></div>' +
          toolbarHTML() +
          '<div id="shopList">' + list.map(merchantCard).join('') + (list.length ? '<div class="list-end">已经到底啦</div>' : UI.empty('🍽️', '这附近暂时没有营业的店', '换个分类，或者把筛选放宽一点试试。')) + '</div>' +
        '</div>' +
      '</div>';

    return {
      html,
      bind: function () {
        const view = document.getElementById('view');
        const page = view.querySelector('.home-page');

        // 定位
        $('[data-loc]', page).addEventListener('click', () => {
          openAddressPicker({ onPick: () => Router.render() });
        });
        $('[data-kefu]', page).addEventListener('click', () => UI.toast('客服小果：今天也要好好吃饭哦'));

        // 搜索
        $('[data-search]', page).addEventListener('click', () => Router.go('/search'));

        // 热词轮播
        let hotIdx = H.hot;
        const hotEl = $('#hotWord', page);
        const hotTimer = setInterval(() => {
          hotIdx = (hotIdx + 1) % window.HOT_WORDS.length;
          if (!hotEl || !document.body.contains(hotEl)) return;
          hotEl.style.opacity = '0';
          setTimeout(() => {
            if (!hotEl || !document.body.contains(hotEl)) return;
            hotEl.innerHTML = '<b>' + window.HOT_WORDS[hotIdx] + '</b>';
            hotEl.style.opacity = '1';
          }, 160);
        }, 2600);
        hotEl.style.transition = 'opacity .16s';
        Cleanup.add(() => clearInterval(hotTimer));

        // 轮播
        const track = $('#bannerTrack', page);
        const dots = $$('#bannerDots i', page);
        let bannerIdx = 0;
        const goBanner = (i) => {
          bannerIdx = (i + window.BANNERS.length) % window.BANNERS.length;
          track.style.transform = 'translateX(-' + bannerIdx * 100 + '%)';
          dots.forEach((d, j) => d.classList.toggle('active', j === bannerIdx));
        };
        dots.forEach((d) => d.addEventListener('click', (e) => {
          e.stopPropagation();
          goBanner(Number(d.getAttribute('data-dot')));
        }));
        const bannerTimer = setInterval(() => goBanner(bannerIdx + 1), 4600);
        Cleanup.add(() => clearInterval(bannerTimer));

        // 抢购倒计时
        const fh = $('#fh', page), fm = $('#fm', page), fs = $('#fs', page);
        const tick = () => {
          const now = new Date();
          const end = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 24, 0, 0);
          let left = Math.max(0, Math.floor((end - now) / 1000));
          const h = Math.floor(left / 3600);
          const m = Math.floor((left % 3600) / 60);
          const s = left % 60;
          if (fh) fh.textContent = String(h).padStart(2, '0');
          if (fm) fm.textContent = String(m).padStart(2, '0');
          if (fs) fs.textContent = String(s).padStart(2, '0');
        };
        tick();
        const cd = setInterval(tick, 1000);
        Cleanup.add(() => clearInterval(cd));

        // 分类
        $('.cats', page).addEventListener('click', (e) => {
          if (e.target.closest('[data-cat-more]')) { openCategorySheet(); return; }
          const btn = e.target.closest('[data-cat]');
          if (!btn) return;
          const id = btn.getAttribute('data-cat');
          H.cat = H.cat === id ? null : id;
          Router.render();
        });
        const clearCat = $('[data-clear-cat]', page);
        if (clearCat) clearCat.addEventListener('click', () => { H.cat = null; Router.render(); });

        function openCategorySheet() {
          const items = [{ id: null, name: '全部', emoji: '🍱', bg: '#fff3d6' }].concat(window.CATS);
          const body = '<div class="cat-sheet-grid">' + items.map((c) =>
            '<button class="cat-sheet-item ' + ((c.id === H.cat) || (c.id === null && !H.cat) ? 'active' : '') + '" type="button" data-sheet-cat="' + (c.id || '') + '">' +
              '<span class="cat-icon" style="--cat-bg:' + c.bg + '">' + c.emoji + '</span>' +
              '<span class="cat-name">' + c.name + '</span>' +
            '</button>'
          ).join('') + '</div>';
          UI.sheet({
            title: '全部分类',
            sub: '火锅、咖啡、甜品、夜市……都在这儿',
            body,
            onMount: function (inst) {
              inst.body.querySelectorAll('[data-sheet-cat]').forEach((b) => {
                b.addEventListener('click', () => {
                  const v = b.getAttribute('data-sheet-cat');
                  H.cat = v || null;
                  inst.close();
                  Router.render();
                });
              });
            }
          });
        }

        // 排序
        const refreshList = () => {
          const sl = $('#shopList', page);
          if (sl) sl.innerHTML = shopListHTML();
          const lc = $('#listCount', page);
          if (lc) lc.innerHTML = listCountHTML();
          const bar = $('.list-toolbar', page);
          if (bar) {
            bar.outerHTML = toolbarHTML();
            bindToolbar();
          }
        };

        const bindToolbar = () => {
          $$('[data-sort]', page).forEach((el) => {
            el.addEventListener('click', () => {
              H.sort = el.getAttribute('data-sort');
              refreshList();
            });
          });
          $('[data-filter]', page).addEventListener('click', openFilter);
        };
        bindToolbar();

        // 筛选弹层
        function openFilter() {
          const tmp = Object.assign({}, H.filters);
          const groups = [
            {
              key: 'min', title: '起送价', opts: [
                { v: 0, n: '不限' }, { v: 20, n: '¥20 以下' }, { v: 30, n: '¥30 以下' }
              ]
            },
            {
              key: 'fee', title: '配送费', opts: [
                { v: -1, n: '不限' }, { v: 3, n: '¥3 以下' }, { v: 0, n: '免配送费' }
              ]
            },
            {
              key: 'rating', title: '评分', opts: [
                { v: 0, n: '不限' }, { v: 4.5, n: '4.5 分以上' }, { v: 4.8, n: '4.8 分以上' }
              ]
            }
          ];
          const body = groups.map((g) =>
            '<div class="filter-group"><h4>' + g.title + '</h4><div class="filter-chips" data-group="' + g.key + '">' +
              g.opts.map((o) =>
                '<button class="filter-chip ' + (tmp[g.key] === o.v ? 'active' : '') + '" data-val="' + o.v + '">' + o.n + '</button>'
              ).join('') +
            '</div></div>'
          ).join('');

          const inst = UI.sheet({
            title: '筛选',
            body,
            footer: '<div class="filter-foot"><button class="btn btn-ghost" data-reset>重置</button><button class="btn btn-primary" data-apply>查看 ' + filtered().length + ' 家店</button></div>',
            onMount: function (inst) {
              inst.body.querySelectorAll('[data-group]').forEach((group) => {
                group.querySelectorAll('[data-val]').forEach((b) => {
                  b.addEventListener('click', () => {
                    tmp[group.getAttribute('data-group')] = Number(b.getAttribute('data-val'));
                    group.querySelectorAll('[data-val]').forEach((x) => x.classList.remove('active'));
                    b.classList.add('active');
                  });
                });
              });
              inst.footer.querySelector('[data-reset]').addEventListener('click', () => {
                tmp.min = 0; tmp.fee = -1; tmp.rating = 0;
                inst.body.querySelectorAll('[data-group]').forEach((group) => {
                  const key = group.getAttribute('data-group');
                  group.querySelectorAll('[data-val]').forEach((b) => {
                    b.classList.toggle('active', Number(b.getAttribute('data-val')) === tmp[key]);
                  });
                });
              });
              inst.footer.querySelector('[data-apply]').addEventListener('click', () => {
                H.filters = tmp;
                inst.close();
                refreshList();
              });
            }
          });
        }
      }
    };
  };

  /* ---------- 搜索 ---------- */
  const HIST_KEY = 'guoguo_search_history';
  function getHistory() {
    try { return JSON.parse(localStorage.getItem(HIST_KEY) || '[]'); } catch (e) { return []; }
  }
  function addHistory(q) {
    q = String(q || '').trim();
    if (!q) return;
    const arr = getHistory().filter((x) => x !== q);
    arr.unshift(q);
    try { localStorage.setItem(HIST_KEY, JSON.stringify(arr.slice(0, 10))); } catch (e) {}
  }

  Pages.search = function () {
    const history = getHistory();
    const html =
      '<div class="page is-white" style="padding-bottom:40px">' +
        '<div class="search-head">' +
          '<button class="nav-side" type="button" data-back>' + GG.icon('back') + '</button>' +
          '<div class="search-field">' + GG.icon('search') +
            '<input id="searchInput" type="search" placeholder="搜商家、菜品，比如 麻辣拌" autocomplete="off">' +
          '</div>' +
          '<button class="search-cancel" id="searchCancel">搜索</button>' +
        '</div>' +
        '<div class="search-body">' +
          '<div id="searchResults"></div>' +
          '<div id="searchDefault">' +
            '<div class="search-block">' +
              '<div class="search-block-head"><h3>大家都在搜</h3><span class="search-clear">实时热词</span></div>' +
              '<div class="hot-chips">' + window.HOT_WORDS.map((w, i) =>
                '<button class="hot-chip" data-word="' + w + '">' + (i === 0 ? '<span class="hot-fire">🔥</span>' : '') + w + '</button>'
              ).join('') + '</div>' +
            '</div>' +
            (history.length ? '<div class="search-block">' +
              '<div class="search-block-head"><h3>搜索历史</h3><button id="clearHistory">清空</button></div>' +
              '<div class="history-chips">' + history.map((w) => '<button class="history-chip" data-word="' + GG.esc(w) + '">' + GG.esc(w) + '</button>').join('') + '</div>' +
            '</div>' : '') +
            '<div class="search-block">' +
              '<div class="search-block-head"><h3>猜你想吃</h3></div>' +
              '<div class="hot-chips">' +
                ['螺蛳粉加炸蛋', '麻辣拌多麻酱', '火鸡面配炸鸡', '沈阳烤鸡架', '糖葫芦'].map((w) =>
                  '<button class="hot-chip" data-word="' + w + '">' + w + '</button>'
                ).join('') +
              '</div>' +
            '</div>' +
          '</div>' +
        '</div>' +
      '</div>';

    return {
      html,
      bind: function () {
        const input = document.getElementById('searchInput');
        const results = document.getElementById('searchResults');
        const def = document.getElementById('searchDefault');

        const doSearch = (q, remember) => {
          q = q.trim();
          if (!q) {
            results.innerHTML = '';
            def.style.display = '';
            return;
          }
          def.style.display = 'none';
          if (remember) addHistory(q);
          const res = Store.search(q);
          let out = '<div class="result-label">为你找到 ' + (res.shops.length + res.dishes.length) + ' 个结果</div>';
          if (res.shops.length) {
            out += '<div class="search-block-head"><h3>商家</h3></div>';
            out += res.shops.map((m) =>
              '<div class="result-shop pressable" data-go="/shop/' + m.id + '">' +
                UI.shopArt(m, { fs: '27px' }) +
                '<div class="rs-main"><h4>' + GG.esc(m.name) + ' <span style="font-size:9px;color:#b2b7bd;font-weight:400">' + GG.esc(m.branch) + '</span></h4>' +
                '<p>' + m.rating.toFixed(1) + ' 分 · 月售 ' + m.monthSales + ' · 约 ' + m.eta + ' 分钟</p></div>' +
                '<span style="font-size:10px;color:#b2b7bd">进店 ›</span>' +
              '</div>'
            ).join('');
          }
          if (res.dishes.length) {
            out += '<div class="search-block-head" style="margin-top:16px"><h3>菜品</h3><span style="font-size:9px;color:#b2b7bd">点击进店选规格</span></div>';
            out += res.dishes.map((r) =>
              '<div class="result-dish pressable" data-go="/shop/' + r.merchant.id + '?did=' + r.dish.id + '">' +
                UI.dishArt(r.dish, { fs: '26px' }) +
                '<div class="rd-main"><h4>' + GG.esc(r.dish.name) + '</h4>' +
                  '<p>' + GG.esc(r.merchant.name) + ' · ' + GG.esc(r.group) + '</p>' +
                  '<div class="price"><i class="yen">¥</i>' + GG.money(r.dish.price) + '</div>' +
                '</div>' +
                '<span style="font-size:10px;color:#b2b7bd">选规格 ›</span>' +
              '</div>'
            ).join('');
          }
          if (!res.shops.length && !res.dishes.length) {
            out = UI.empty('🔍', '没有找到「' + GG.esc(q) + '」', '试试搜「麻辣拌」「糖葫芦」「螺蛳粉」，或者换个关键词。');
          }
          results.innerHTML = out;
        };

        input.addEventListener('input', GG.debounce(() => doSearch(input.value, false), 180));
        input.addEventListener('keydown', (e) => {
          if (e.key === 'Enter') {
            e.preventDefault();
            doSearch(input.value, true);
            input.blur();
          }
        });
        document.getElementById('searchCancel').addEventListener('click', () => {
          if (input.value.trim()) doSearch(input.value, true);
          else input.blur();
        });
        document.getElementById('searchDefault').addEventListener('click', (e) => {
          const chip = e.target.closest('[data-word]');
          if (!chip) return;
          const w = chip.getAttribute('data-word');
          input.value = w;
          doSearch(w, true);
        });
        const clearH = document.getElementById('clearHistory');
        if (clearH) clearH.addEventListener('click', () => {
          localStorage.removeItem(HIST_KEY);
          Router.render();
        });
        setTimeout(() => {
          try { input.focus({ preventScroll: true }); } catch (e) {}
        }, 220);
      }
    };
  };
})();
