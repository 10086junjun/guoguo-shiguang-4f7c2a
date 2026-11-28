/* ============================================================
   果果食光 · 我的 / 订单列表 / 地址 / 卡包 / 收藏 / 设置 / 引导
   ============================================================ */
(function () {
  const GG = window.GG;
  const $ = GG.$;
  const $$ = GG.$$;

  let ordersFilter = 'all';

  function daysSince(ts) {
    if (!ts) return 1;
    return Math.max(1, Math.floor((Date.now() - ts) / 86400000) + 1);
  }

  function togetherDays(str) {
    if (!str) return 0;
    const d = new Date(str + 'T00:00:00');
    if (isNaN(d.getTime())) return 0;
    return Math.max(1, Math.floor((Date.now() - d.getTime()) / 86400000) + 1);
  }

  function activeOrderCount() {
    return Store.state.orders.filter((o) => !Store.orderPhase(o).arrived).length;
  }

  function usableCoupons() {
    const now = Date.now();
    return Store.state.coupons.filter((c) => !c.used && (!c.expireAt || c.expireAt > now));
  }

  function maskPhone(p) {
    return String(p || '').replace(/(\d{3})\d{4}(\d{4})/, '$1 **** $2');
  }

  /* ============================================================
     我的
     ============================================================ */
  Pages.me = function () {
    const state = Store.state;
    const p = state.profile;
    const stats = Store.statsSnapshot();
    const streak = Store.streak();
    const will = Store.willLevel();
    const sign = Store.signStatus();
    const favs = state.favorites.length;
    const coupons = usableCoupons().length;
    const together = togetherDays(p.anniversary);
    const isMember = Store.isMember ? Store.isMember() : false;
    const unread = Store.unreadCount ? Store.unreadCount() : 0;
    const reviewed = state.orders.filter((o) => o.review).length;

    const signDays = sign.days.map((d) =>
      '<div class="sign-day ' + (d.done ? 'done' : '') + ' ' + (d.key === GG.todayKey() && !sign.done ? 'today' : '') + '">' +
        '<span class="sd-dot">' + (d.done ? '✓' : d.label) + '</span>' +
        '<span>' + d.label + '</span>' +
      '</div>'
    ).join('');

    const html =
      '<div class="page with-tabbar">' +
        '<header class="me-head">' +
          '<div class="me-head-top">' +
            '<span class="me-brand">🍊 果果食光 · 只点不吃</span>' +
            '<button class="me-edit-btn" type="button" data-edit-profile">' + GG.icon('edit', 'icon sm') + '编辑资料</button>' +
          '</div>' +
          '<div class="me-profile">' +
            '<div class="me-avatar">' + p.avatar + '<span class="v">✓</span></div>' +
            '<div>' +
              '<h2>' + GG.esc(p.nick) + '</h2>' +
              '<div class="me-sub">' +
                '<span>自律第 ' + daysSince(p.joinAt) + ' 天</span>' +
                '<span>·</span>' +
                '<span>' + (p.partner ? '和 ' + GG.esc(p.partner) + ' 一起' : '一个人也要好好吃饭') + '</span>' +
                '<span class="tag tag-yellow">' + (streak > 0 ? '连续 ' + streak + ' 天' : '从今天开始') + '</span>' +
                (isMember ? '<span class="tag tag-dark">果果会员</span>' : '') +
              '</div>' +
            '</div>' +
          '</div>' +
        '</header>' +

        '<div class="me-stats">' +
          '<div class="me-stat"><div class="v accent">¥' + GG.money(stats.saved) + '</div><div class="k">累计省下</div></div>' +
          '<div class="me-stat"><div class="v">' + stats.kcal + ' <small>kcal</small></div><div class="k">少摄入</div></div>' +
          '<div class="me-stat"><div class="v">' + stats.orders + ' <small>单</small></div><div class="k">完成订单</div></div>' +
        '</div>' +

        '<div class="me-letter" data-edit-profile>' +
          '<div class="ml-kicker">' + (p.partner ? 'TO ' + GG.esc(p.partner).toUpperCase() : 'TO 未来的她') + '</div>' +
          '<h4>' + GG.esc(p.note || '把想吃的都点一遍，然后一口也不吃。') + '</h4>' +
          '<p>' + (together ? '在一起第 ' + together + ' 天 · 今天也没让你操心体重这件事。' : '每一单都记在账本里，等以后讲给你听。') + '</p>' +
          '<div class="ml-sign">—— ' + GG.esc(p.nick) + '</div>' +
        '</div>' +

        '<div class="me-card">' +
          '<div class="me-card-head">' + GG.icon('fire', 'icon sm') + '意志力' +
            '<span class="more">Lv.' + will.level + ' · ' + will.cur.name + '</span></div>' +
          '<div style="padding:0 14px 14px">' +
            '<div style="display:flex;align-items:baseline;gap:5px">' +
              '<span style="font-size:23px;font-weight:850;color:#2b2118">' + will.wp + '</span>' +
              '<span style="font-size:10px;color:#9aa0a6">点' + (will.next ? ' / 下一级 ' + will.next.min : ' · 已满级') + '</span>' +
              '<span style="margin-left:auto;font-size:9px;color:#b2b7bd">完成一单 +25 · 云吃 +2</span>' +
            '</div>' +
            '<div style="height:6px;background:#f4f5f7;border-radius:3px;margin-top:8px;overflow:hidden">' +
              '<div style="height:100%;width:' + will.pct + '%;background:linear-gradient(90deg,#ffd100,#ffb300);border-radius:3px;transition:width .5s"></div>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="sign-card">' +
          '<div class="sign-top"><h4>每日签到</h4><span class="sign-sub">连续 ' + sign.continuous + ' 天 · 共 ' + sign.total + ' 次</span></div>' +
          '<div class="sign-days">' + signDays + '</div>' +
          '<button class="sign-btn ' + (sign.done ? 'done' : '') + '" type="button" data-sign ' + (sign.done ? 'disabled' : '') + '>' +
            (sign.done ? '今天已签到 · 明天见' : '签到领 ¥' + sign.nextReward + ' 红包') +
          '</button>' +
          '<div class="sign-note">签到红包可用于下一单 · 连续签到第 7 天有 ¥8</div>' +
        '</div>' +

        '<div class="me-card">' +
          '<div class="me-card-head">我的' + '<span class="more">' + activeOrderCount() + ' 单进行中</span></div>' +
          '<div class="menu-list">' +
            '<div class="menu-row" data-go="/orders">' +
              '<span class="menu-icon">' + GG.icon('receipt', 'icon sm') + '</span>' +
              '<div class="mr-main"><h4>我的订单</h4><p>全部 ' + state.orders.length + ' 单 · ' + activeOrderCount() + ' 单进行中</p></div>' +
              '<span class="mr-right">' + (activeOrderCount() ? '<span class="num">' + activeOrderCount() + '</span>' : '') + GG.icon('forward', 'icon sm') + '</span>' +
            '</div>' +
            '<div class="menu-row" data-go="/messages">' +
              '<span class="menu-icon blue">' + GG.icon('bell', 'icon sm') + '</span>' +
              '<div class="mr-main"><h4>消息中心</h4><p>订单进度、红包到期提醒</p></div>' +
              '<span class="mr-right">' + (unread ? '<span class="num">' + unread + '</span>' : '') + GG.icon('forward', 'icon sm') + '</span>' +
            '</div>' +
            '<div class="menu-row" data-go="/reviews">' +
              '<span class="menu-icon pink">' + GG.icon('star', 'icon sm') + '</span>' +
              '<div class="mr-main"><h4>我的评价</h4><p>' + (reviewed ? '已经认真评价了 ' + reviewed + ' 单' : '还没评价过，给店家留句话吧') + '</p></div>' +
              '<span class="mr-right">' + GG.icon('forward', 'icon sm') + '</span>' +
            '</div>' +
            '<div class="menu-row" data-go="/address">' +
              '<span class="menu-icon blue">' + GG.icon('pin', 'icon sm') + '</span>' +
              '<div class="mr-main"><h4>收货地址</h4><p>' + state.addresses.length + ' 个地址，随时可改</p></div>' +
              '<span class="mr-right">' + GG.icon('forward', 'icon sm') + '</span>' +
            '</div>' +
            '<div class="menu-row" data-go="/coupons">' +
              '<span class="menu-icon pink">' + GG.icon('ticket', 'icon sm') + '</span>' +
              '<div class="mr-main"><h4>我的红包</h4><p>' + coupons + ' 张可用 · 签到还会再送</p></div>' +
              '<span class="mr-right">' + GG.icon('forward', 'icon sm') + '</span>' +
            '</div>' +
            '<div class="menu-row" data-go="/favorites">' +
              '<span class="menu-icon green">' + GG.icon('heart', 'icon sm') + '</span>' +
              '<div class="mr-main"><h4>我的收藏</h4><p>' + favs + ' 家店 · 馋的时候翻一翻</p></div>' +
              '<span class="mr-right">' + GG.icon('forward', 'icon sm') + '</span>' +
            '</div>' +
            '<div class="menu-row" data-go="/ledger">' +
              '<span class="menu-icon">' + GG.icon('book', 'icon sm') + '</span>' +
              '<div class="mr-main"><h4>自律账本</h4><p>省下 ¥' + GG.money(stats.saved) + ' · 少摄入 ' + stats.kcal + ' kcal</p></div>' +
              '<span class="mr-right">' + GG.icon('forward', 'icon sm') + '</span>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="me-card">' +
          '<div class="menu-list">' +
            '<div class="menu-row" data-install-help>' +
              '<span class="menu-icon green">📲</span>' +
              '<div class="mr-main"><h4>添加到主屏幕</h4><p>iPhone Safari 安装指引</p></div>' +
              '<span class="mr-right">' + GG.icon('forward', 'icon sm') + '</span>' +
            '</div>' +
            '<div class="menu-row" data-go="/member">' +
              '<span class="menu-icon">🐱</span>' +
              '<div class="mr-main"><h4>果果会员</h4><p>' + (isMember ? '已开通 · 免配送费' : '免配送费 · 每月专享红包') + '</p></div>' +
              '<span class="mr-right">' + (isMember ? '已开通' : '去开通') + GG.icon('forward', 'icon sm') + '</span>' +
            '</div>' +
            '<div class="menu-row" data-go="/settings">' +
              '<span class="menu-icon gray">' + GG.icon('settings', 'icon sm') + '</span>' +
              '<div class="mr-main"><h4>设置</h4><p>音效、震动、配送节奏</p></div>' +
              '<span class="mr-right">' + GG.icon('forward', 'icon sm') + '</span>' +
            '</div>' +
            '<div class="menu-row" data-about>' +
              '<span class="menu-icon gray">' + GG.icon('info', 'icon sm') + '</span>' +
              '<div class="mr-main"><h4>关于果果食光</h4><p>小小俊写给果果的话</p></div>' +
              '<span class="mr-right">' + GG.icon('forward', 'icon sm') + '</span>' +
            '</div>' +
          '</div>' +
        '</div>' +

        '<div class="me-version">果果食光 v' + GG.APP.version + ' · <b>点得到，吃不到</b><br>数据只保存在这台设备</div>' +
      '</div>';

    return {
      html,
      bind: function () {
        const page = $('.me-head') ? $('.me-head').closest('.page') : document.body;
        page.addEventListener('click', (e) => {
          if (e.target.closest('[data-edit-profile]')) { openProfileEdit(); return; }
          if (e.target.closest('[data-about]')) { openAbout(); return; }
          if (e.target.closest('[data-install-help]')) { openInstallHelp(); return; }
          const signBtn = e.target.closest('[data-sign]');
          if (signBtn && !signBtn.disabled) {
            const r = Store.signIn();
            if (r) {
              UI.audio.play('ding');
              UI.vibrate(12);
              UI.toast('签到成功：¥' + r.amount + ' 红包 + 5 点意志力', 'ok');
              setTimeout(() => Router.render(), 500);
            }
          }
        });
      }
    };
  };

  function openProfileEdit() {
    const p = Store.state.profile;
    let avatar = p.avatar;
    const body =
      '<div class="field"><label class="field-label">你的头像</label>' +
        '<div class="hot-chips" id="avatarPick">' + GG.avatarEmojis.map((e) =>
          '<button type="button" class="history-chip ' + (e === avatar ? 'note-chip on' : '') + '" data-avatar="' + e + '" style="font-size:17px;padding:5px 9px;' + (e === avatar ? 'background:#fff8dc;border:1px solid #ffd84d' : '') + '">' + e + '</button>'
        ).join('') + '</div></div>' +
      '<div class="field"><label class="field-label">怎么称呼你</label><input class="input" id="pfNick" maxlength="12" value="' + GG.esc(p.nick) + '"></div>' +
      '<div class="field"><label class="field-label">她的称呼</label><input class="input" id="pfPartner" maxlength="12" value="' + GG.esc(p.partner) + '"></div>' +
      '<div class="field"><label class="field-label">在一起的日子（选填）</label><input class="input" id="pfAnniversary" type="date" value="' + GG.esc(p.anniversary || '') + '"></div>' +
      '<div class="field"><label class="field-label">想对她说的一句话</label><textarea class="textarea" id="pfNote" maxlength="60">' + GG.esc(p.note || '') + '</textarea></div>' +
      '<div class="tiny muted" style="line-height:1.7">这句话会出现在「我的」页，以及送达后的结算里。</div>';

    const inst = UI.sheet({
      title: '编辑资料',
      body,
      footer: '<button class="btn btn-primary btn-block" data-save-profile>保存</button>',
      onMount: function (inst) {
        inst.sheet.querySelectorAll('[data-avatar]').forEach((b) => {
          b.addEventListener('click', () => {
            avatar = b.getAttribute('data-avatar');
            inst.sheet.querySelectorAll('[data-avatar]').forEach((x) => {
              x.style.background = '';
              x.style.border = '1px solid var(--line)';
            });
            b.style.background = '#fff8dc';
            b.style.border = '1px solid #ffd84d';
          });
        });
        inst.footer.querySelector('[data-save-profile]').addEventListener('click', () => {
          const nick = $('#pfNick', inst.sheet).value.trim();
          if (!nick) { UI.toast('给自己起个名字吧'); return; }
          Store.state.profile = Object.assign({}, Store.state.profile, {
            nick,
            avatar,
            partner: $('#pfPartner', inst.sheet).value.trim(),
            anniversary: $('#pfAnniversary', inst.sheet).value,
            note: $('#pfNote', inst.sheet).value.trim()
          });
          Store.save();
          inst.close();
          Router.render();
          UI.toast('资料已保存', 'ok');
        });
      }
    });
    return inst;
  }

  function openInstallHelp() {
    const body =
      '<div class="install-block"><h4>添加到 iPhone 主屏幕</h4>' +
        '<p>果果食光支持以网页 App 的形式添加到 iPhone 主屏幕，获得全屏、无地址栏的使用体验。</p></div>' +
      '<div class="install-block"><h4>安装步骤</h4>' +
        '<p>1. 使用 <b>Safari</b> 打开果果食光页面。<br>' +
        '2. 点击 Safari 底部的「分享」按钮。<br>' +
        '3. 在列表中下滑，选择「添加到主屏幕」。<br>' +
        '4. 确认名称为「果果食光」，点击右上角「添加」。</p></div>' +
      '<div class="install-block"><h4>温馨提示</h4>' +
        '<p>请使用 Safari 打开；微信内置浏览器不支持添加到主屏幕。如在微信中收到链接，请点右上角「…」→「在浏览器打开」。</p></div>' +
      '<div class="address-tip">完成后，从主屏幕的「果果食光」图标进入即可全屏使用。</div>';
    UI.sheet({
      title: '添加到主屏幕',
      sub: '为 iPhone 优化的全屏体验',
      body,
      footer: '<button class="btn btn-outline btn-block" data-close-install>知道了</button>',
      onMount: function (inst) {
        inst.footer.querySelector('[data-close-install]').addEventListener('click', () => inst.close());
      }
    });
  }

  function openAbout() {
    const body =
      '<div style="text-align:center;padding:4px 0 14px">' +
        '<div style="width:72px;height:72px;border-radius:20px;overflow:hidden;margin:0 auto;box-shadow:0 8px 20px rgba(150,100,0,.18)">' +
          '<img src="assets/icon-192.png" alt="果果食光" style="width:100%;height:100%">' +
        '</div>' +
        '<div style="font-size:17px;font-weight:850;margin-top:10px">果果食光</div>' +
        '<div style="font-size:10px;color:#b2b7bd;letter-spacing:2px;margin-top:3px">点得到 · 吃不到</div>' +
      '</div>' +
      '<div class="about-letter" style="text-align:center;padding:8px 0 4px">' +
        '<p style="font-size:15px;font-weight:800;color:#6d4c00">这是小小俊做给果果哒~</p>' +
        '<p style="margin-top:10px;font-size:13px;color:#8a6200">是一份不会送达的外卖~</p>' +
        '<p style="margin-top:14px;font-size:16px;font-weight:800;color:#e05300;letter-spacing:1px">投喂 +1 +1 +1</p>' +
        '<div style="text-align:right;font-size:9px;color:#b2b7bd;margin-top:16px">—— 小小俊</div>' +
      '</div>' +
      '<div class="address-tip">点得到 · 吃不到</div>';
    UI.sheet({
      title: '关于果果食光',
      body,
      footer: '<button class="btn btn-outline btn-block" data-close-about>知道啦</button>',
      onMount: function (inst) {
        inst.footer.querySelector('[data-close-about]').addEventListener('click', () => inst.close());
      }
    });
  }

  /* ============================================================
     订单列表
     ============================================================ */
  Pages.orders = function () {
    const rows = Store.state.orders.filter((o) => {
      const ph = Store.orderPhase(o);
      if (ordersFilter === 'active') return !ph.arrived;
      if (ordersFilter === 'done') return ph.arrived;
      return true;
    });
    const active = activeOrderCount();

    const items = rows.map((o) => {
      const ph = Store.orderPhase(o);
      const m = Store.merchant(o.mid) || { id: o.mid, emojis: [o.shopEmoji], art: GG.pickColors(o.mid), name: o.shopName, branch: '' };
      const done = ph.arrived;
      const status = done ? '已送达' : (ph.idx >= 4 ? '配送中' : ph.idx >= 1 ? '商家已接单' : '等待接单');
      return '<div class="order-item ' + (done ? '' : 'active') + '" data-go="/order/' + o.id + '">' +
        '<div class="oi-head">' +
          UI.shopArt(m, { cls: 'oi-art', fs: '19px' }) +
          '<div class="oi-shop"><h4>' + GG.esc(o.shopName) + '</h4><p>' + GG.dateCN(o.createdAt || o.startAt) + ' ' + GG.clock(o.createdAt || o.startAt) + '</p></div>' +
          '<span class="oi-status ' + (done ? 'done' : '') + '">' + status + '</span>' +
        '</div>' +
        '<div class="oi-items">' + GG.esc(Store.orderSummary(o)) + '</div>' +
        '<div class="oi-bottom"><span class="oi-time">' + (done ? '已完成' : '预计 ' + GG.mmss(ph.remaining) + ' 后送达') + '</span>' +
          '<span class="oi-total">共 ' + Store.orderItemsCount(o) + ' 件 · 实付 <b>¥' + GG.money(o.total) + '</b></span></div>' +
        '<div class="oi-actions">' +
          (done
            ? '<button class="btn btn-outline" data-reorder="' + o.id + '">再来一单</button>' +
              '<button class="btn btn-primary" data-go="/order/' + o.id + '">查看详情</button>'
            : '<button class="btn btn-primary" data-go="/order/' + o.id + '">查看进度</button>') +
        '</div>' +
      '</div>';
    }).join('');

    const html =
      '<div class="page with-tabbar orders-page">' +
        '<header class="orders-head"><h1>我的订单</h1><p>' + active + ' 单进行中 · 共 ' + Store.state.orders.length + ' 单 · 都没有真的吃</p></header>' +
        '<div class="orders-tabs">' +
          ['all', 'active', 'done'].map((k) =>
            '<button class="orders-tab ' + (ordersFilter === k ? 'on' : '') + '" data-filter="' + k + '">' +
              (k === 'all' ? '全部' : k === 'active' ? '进行中' : '已完成') +
            '</button>'
          ).join('') +
        '</div>' +
        (rows.length ? items : UI.empty('🧾', '还没有订单', '去首页点一单吧，点完就有 28 分钟的故事可以看。',
          '<button class="btn btn-primary" data-go="/home">去点单</button>')) +
        '<div class="me-version">点得到，吃不到 · 每一单都只留下快乐</div>' +
      '</div>';

    return {
      html,
      bind: function () {
        const page = $('.orders-page');
        page.addEventListener('click', (e) => {
          const tab = e.target.closest('[data-filter]');
          if (tab) { ordersFilter = tab.getAttribute('data-filter'); Router.render(); return; }
          const re = e.target.closest('[data-reorder]');
          if (re) {
            e.stopPropagation();
            const o = Store.order(re.getAttribute('data-reorder'));
            if (!o) return;
            const m = Store.merchant(o.mid);
            if (!m) { UI.toast('这家店暂时打烊了'); return; }
            Store.state.cart = {
              mid: o.mid,
              items: o.items.map((i, idx) => Object.assign({}, i, { key: [o.mid, i.dishId, i.specText || '', idx].join('|') }))
            };
            Store.save();
            Router.go('/shop/' + o.mid);
            setTimeout(() => UI.toast('上次的菜已经加回购物车'), 260);
          }
        });
      }
    };
  };

  /* ============================================================
     地址管理
     ============================================================ */
  Pages.address = function () {
    const list = Store.addresses();
    const activeId = Store.state.activeAddressId;
    const items = list.map((a) =>
      '<div class="address-item ' + (a.id === activeId ? 'default' : '') + '" data-address="' + a.id + '">' +
        '<div class="ai-main">' +
          '<div class="ai-name">' + GG.esc(a.name) +
            '<span class="ai-phone">' + maskPhone(a.phone) + '</span>' +
            (a.tag ? '<span class="tag tag-yellow">' + GG.esc(a.tag) + '</span>' : '') +
            (a.isDefault ? '<span class="tag tag-orange">默认</span>' : '') +
          '</div>' +
          '<div class="ai-detail">' + GG.esc(Store.addressLine(a)) + '</div>' +
          '<div class="ai-tags"><span class="tag tag-gray">' + (a.gender || '') + '</span>' +
            (a.id === activeId ? '<span class="tag tag-green">当前使用</span>' : '') + '</div>' +
        '</div>' +
        '<button class="ai-edit" type="button" data-edit-address="' + a.id + '" aria-label="编辑">' + GG.icon('edit', 'icon sm') + '</button>' +
      '</div>'
    ).join('');

    const html =
      '<div class="page address-page">' +
        UI.subpageNav('收货地址', '<button class="nav-side" data-add-addr aria-label="新增">' + GG.icon('plus') + '</button>') +
        '<div class="address-head"><h1>送到哪里？</h1><p>点一下地址即可切换为当前收货地址</p></div>' +
        '<div class="address-list">' + items + '</div>' +
        '<button class="address-add" type="button" data-add-addr>+ 新增收货地址</button>' +
        '<div class="address-tip">地址只保存在本机浏览器<br>不会上传，也不会有真的外卖送到</div>' +
      '</div>';

    return {
      html,
      bind: function () {
        const page = $('.address-page');
        page.addEventListener('click', (e) => {
          const add = e.target.closest('[data-add-addr]');
          if (add) { window.openAddressForm(null, () => Router.render()); return; }
          const edit = e.target.closest('[data-edit-address]');
          if (edit) {
            e.stopPropagation();
            const a = Store.addresses().find((x) => x.id === edit.getAttribute('data-edit-address'));
            window.openAddressForm(a, () => Router.render());
            return;
          }
          const item = e.target.closest('[data-address]');
          if (item) {
            const id = item.getAttribute('data-address');
            Store.setActiveAddress(id);
            Store.state.addresses.forEach((a) => { a.isDefault = a.id === id; });
            Store.save();
            UI.toast('已切换收货地址');
            Router.render();
          }
        });
      }
    };
  };

  window.openAddressForm = function (addr, cb) {
    const isEdit = !!addr;
    const data = Object.assign({
      name: Store.state.profile.nick || '', gender: '女士', phone: '', city: '沈阳市',
      area: '沈河区', detail: '', tag: '家', isDefault: false
    }, addr || {});
    let gender = data.gender || '女士';
    let tag = data.tag || '家';

    const body =
      '<div class="field"><label class="field-label">联系人</label><input class="input" id="afName" maxlength="12" placeholder="收货人姓名" value="' + GG.esc(data.name) + '"></div>' +
      '<div class="field"><label class="field-label">称呼</label><div class="hot-chips" id="afGender">' +
        ['先生', '女士'].map((g) => '<button type="button" class="note-chip ' + (g === gender ? 'on' : '') + '" data-gender="' + g + '">' + g + '</button>').join('') +
      '</div></div>' +
      '<div class="field"><label class="field-label">手机号</label><input class="input" id="afPhone" type="tel" inputmode="numeric" maxlength="11" placeholder="11 位手机号" value="' + GG.esc(data.phone) + '"></div>' +
      '<div class="field"><label class="field-label">城市 / 区</label><div class="field-row">' +
        '<input class="input" id="afCity" maxlength="10" value="' + GG.esc(data.city) + '" placeholder="城市">' +
        '<input class="input" id="afArea" maxlength="10" value="' + GG.esc(data.area) + '" placeholder="区/县">' +
      '</div></div>' +
      '<div class="field"><label class="field-label">详细地址</label><input class="input" id="afDetail" maxlength="40" placeholder="小区 / 写字楼 + 楼栋门牌" value="' + GG.esc(data.detail) + '"></div>' +
      '<div class="field"><label class="field-label">标签</label><div class="hot-chips" id="afTag">' +
        ['家', '公司', '学校', '其他'].map((t) => '<button type="button" class="note-chip ' + (t === tag ? 'on' : '') + '" data-tag="' + t + '">' + t + '</button>').join('') +
      '</div></div>' +
      '<div class="setting-row" style="border:0;min-height:40px"><div class="sr-main"><h4>设为默认地址</h4></div>' +
        '<div class="switch ' + (data.isDefault ? 'on' : '') + '" id="afDefault"></div></div>' +
      '<div class="address-tip" style="text-align:left;margin-top:4px">地址只保存在本机，随时可以修改。</div>';

    const inst = UI.sheet({
      title: isEdit ? '编辑收货地址' : '新增收货地址',
      body,
      footer: '<button class="btn btn-primary btn-block" data-save-addr>保存地址</button>' +
        (isEdit && Store.addresses().length > 1 ? '<button class="btn btn-ghost btn-block" style="margin-top:8px;color:#ff4d3a" data-del-addr>删除地址</button>' : ''),
      onMount: function (inst) {
        let isDefault = !!data.isDefault;
        inst.sheet.querySelectorAll('#afGender [data-gender]').forEach((b) => {
          b.addEventListener('click', () => {
            gender = b.getAttribute('data-gender');
            inst.sheet.querySelectorAll('#afGender [data-gender]').forEach((x) => x.classList.toggle('on', x === b));
          });
        });
        inst.sheet.querySelectorAll('#afTag [data-tag]').forEach((b) => {
          b.addEventListener('click', () => {
            tag = b.getAttribute('data-tag');
            inst.sheet.querySelectorAll('#afTag [data-tag]').forEach((x) => x.classList.toggle('on', x === b));
          });
        });
        const sw = $('#afDefault', inst.sheet);
        sw.addEventListener('click', () => {
          isDefault = !isDefault;
          sw.classList.toggle('on', isDefault);
        });

        const save = () => {
          const name = $('#afName', inst.sheet).value.trim();
          const phone = $('#afPhone', inst.sheet).value.replace(/\s/g, '');
          const city = $('#afCity', inst.sheet).value.trim() || '沈阳市';
          const area = $('#afArea', inst.sheet).value.trim();
          const detail = $('#afDetail', inst.sheet).value.trim();
          if (!name) { UI.toast('填写一下联系人'); return; }
          if (!/^1\d{10}$/.test(phone)) { UI.toast('手机号要 11 位，以 1 开头'); return; }
          if (!detail) { UI.toast('详细地址还没填'); return; }
          const payload = {
            id: data.id, name, gender, phone, city, area, detail, tag,
            short: area.replace(/区|县/g, '') || data.short || '家',
            isDefault
          };
          const saved = Store.saveAddress(payload);
          Store.setActiveAddress(saved.id);
          Store.save();
          UI.audio.play('ding');
          inst.close();
          UI.toast('地址已保存', 'ok');
          if (cb) cb(saved);
          else Router.render();
        };
        inst.footer.querySelector('[data-save-addr]').addEventListener('click', save);

        const del = inst.footer.querySelector('[data-del-addr]');
        if (del) {
          del.addEventListener('click', () => {
            UI.confirm({
              title: '删除这个地址？',
              text: '删除后还能重新添加。',
              okText: '删除',
              danger: true,
              onOk: () => {
                Store.deleteAddress(data.id);
                inst.close();
                UI.toast('地址已删除');
                if (cb) cb(null);
                else Router.render();
              }
            });
          });
        }
      }
    });
    return inst;
  };

  /* ============================================================
     卡包
     ============================================================ */
  Pages.coupons = function () {
    const now = Date.now();
    const available = Store.state.coupons.filter((c) => !c.used && (!c.expireAt || c.expireAt > now));
    const expired = Store.state.coupons.filter((c) => c.used || (c.expireAt && c.expireAt <= now));
    const claimable = (window.CLAIMABLE_COUPONS || []).filter((c) => !Store.state.coupons.some((x) => x.id === c.id));

    const card = (c, dim) => {
      const expandable = c.id === 'claim-expand' && !c.expanded;
      return '<div class="coupon-item ' + (dim ? 'used' : '') + '">' +
        '<div class="coupon-left"><div class="amt"><small>¥</small>' + c.amount + '</div><div class="cond">满 ' + c.min + ' 可用</div></div>' +
        '<div class="coupon-right"><h4>' + GG.esc(c.title) + '</h4>' +
          '<p>' + GG.esc(c.source) + ' · ' + UI.couponExpire(c.expireAt) + '</p>' +
          '<div class="cr-foot"><span>' + (dim ? '已使用 / 已过期' : expandable ? '可膨胀至 ¥8，重新领券' : '限外卖订单使用') + '</span>' +
            (dim ? '' : expandable
              ? '<button class="use" type="button" data-expand-coupon="' + c.id + '">膨胀 +3</button>'
              : '<button class="use" type="button" data-go="/home">去使用</button>') +
          '</div>' +
        '</div>' +
      '</div>';
    };

    const claimCard = (c) =>
      '<div class="coupon-item">' +
        '<div class="coupon-left"><div class="amt"><small>¥</small>' + c.amount + '</div><div class="cond">满 ' + c.min + ' 可用</div></div>' +
        '<div class="coupon-right"><h4>' + GG.esc(c.title) + '</h4>' +
          '<p>' + GG.esc(c.source) + ' · 领取后 15 天内有效</p>' +
          '<div class="cr-foot"><span style="color:#b33a2c">限量发放 · 今天还有</span>' +
            '<button class="use" type="button" data-claim-coupon="' + c.id + '">领取</button>' +
          '</div>' +
        '</div>' +
      '</div>';

    const html =
      '<div class="page coupons-page">' +
        UI.subpageNav('我的红包') +
        '<div class="coupons-head"><h1>红包</h1><p>' + available.length + ' 张可用 · 每一张都是省下的理由</p></div>' +
        (claimable.length ? '<div class="coupon-section-title">领券中心 · 最高可领 ¥22，膨胀再 +3</div>' + claimable.map(claimCard).join('') : '') +
        '<div class="coupon-section-title">我的红包（' + available.length + '）</div>' +
        (available.length ? available.map((c) => card(c, false)).join('') : '<div class="coupons-empty"><div class="ce-icon">🧧</div><p>还没有可用红包<br>去「我的」签到领一个吧</p></div>') +
        (expired.length ? '<div class="coupon-section-title">已使用 / 已过期</div>' + expired.map((c) => card(c, true)).join('') : '') +
        '<div class="address-tip">红包会自动抵扣本单</div>' +
      '</div>';

    return {
      html,
      bind: function () {
        const page = $('.coupons-page');
        page.addEventListener('click', (e) => {
          const expand = e.target.closest('[data-expand-coupon]');
          if (expand) {
            const c = Store.expandCoupon(expand.getAttribute('data-expand-coupon'));
            if (!c) { UI.toast('这张红包已经膨胀过了'); return; }
            UI.audio.play('success');
            UI.vibrate([10, 30, 10]);
            UI.toast('红包膨胀成功：¥5 → ¥8，满 30 可用', 'ok');
            Router.render();
            return;
          }
          const claim = e.target.closest('[data-claim-coupon]');
          if (!claim) return;
          const id = claim.getAttribute('data-claim-coupon');
          const c = (window.CLAIMABLE_COUPONS || []).find((x) => x.id === id);
          if (!c) return;
          if (Store.state.coupons.some((x) => x.id === c.id)) { UI.toast('这张券已经领过了'); return; }
          Store.addCoupon({ id: c.id, title: c.title, amount: c.amount, min: c.min, source: c.source, days: c.days });
          UI.audio.play('ding');
          UI.vibrate(8);
          UI.toast('¥' + c.amount + ' 红包已放入卡包', 'ok');
          Router.render();
        });
      }
    };
  };

  /* ============================================================
     收藏
     ============================================================ */
  Pages.favorites = function () {
    const list = Store.state.favorites.map((id) => Store.merchant(id)).filter(Boolean);
    const cards = list.map((m) =>
      '<article class="shop-card pressable" data-go="/shop/' + m.id + '">' +
        UI.shopArt(m, { cls: 'shop-art', fs: '42px', badge: m.brand ? '品牌' : '' }) +
        '<div class="shop-main">' +
          '<div class="shop-name"><span class="name-text">' + GG.esc(m.name) + '</span></div>' +
          '<div class="shop-rating"><span class="rate">' + m.rating.toFixed(1) + '</span>' + GG.starsHTML(m.rating) +
            '<span class="sales">月售 ' + m.monthSales + '</span><span class="sep"></span><span class="eta">' + m.eta + ' 分钟</span></div>' +
          '<div class="shop-meta"><span>起送 ¥' + GG.money(m.min) + '</span><span>·</span><span>配送 ¥' + GG.money(m.fee) + '</span></div>' +
          '<div class="shop-tags">' + m.tags.slice(0, 2).map((t, i) => '<span class="tag ' + (i ? 'tag-orange' : 'tag-red') + '">' + GG.esc(t) + '</span>').join('') + '</div>' +
        '</div>' +
      '</article>'
    ).join('');

    const html =
      '<div class="page favorites-page">' +
        UI.subpageNav('我的收藏') +
        '<div class="favorites-head"><h1>收藏的店</h1><p>' + list.length + ' 家 · 馋的时候翻一翻，别真点</p></div>' +
        '<div class="favorites-list">' + (list.length ? cards : UI.empty('💛', '还没有收藏', '在店铺页点一下右上角的小爱心，就能收在这里。',
          '<button class="btn btn-primary" data-go="/home">去逛逛</button>')) + '</div>' +
        '<div class="me-version">收藏只保存在本机</div>' +
      '</div>';

    return { html, bind: function () {} };
  };

  /* ============================================================
     设置
     ============================================================ */
  Pages.settings = function () {
    const s = Store.state.settings;
    const speeds = [{ v: 1, n: '标准' }, { v: 10, n: '快速' }, { v: 60, n: '极速' }];
    const html =
      '<div class="page settings-page">' +
        '<div class="settings-head">' + UI.subpageNav('设置') + '</div>' +
        '<div class="settings-sec-title">体验</div>' +
        '<div class="settings-group">' +
          '<div class="setting-row" data-toggle="sound"><div class="sr-main"><h4>音效</h4><p>加购、支付成功时的小声音</p></div>' +
            '<div class="switch ' + (s.sound ? 'on' : '') + '"></div></div>' +
          '<div class="setting-row" data-toggle="vibrate"><div class="sr-main"><h4>震动反馈</h4><p>手机会有轻微震动</p></div>' +
            '<div class="switch ' + (s.vibrate ? 'on' : '') + '"></div></div>' +
          '<div class="setting-row"><div class="sr-main"><h4>配送节奏</h4><p>只影响新订单的送达时间</p></div>' +
            '<div class="speed-seg">' + speeds.map((sp) =>
              '<button type="button" data-speed="' + sp.v + '" class="' + (Number(s.speed) === sp.v ? 'on' : '') + '">' + sp.n + '</button>'
            ).join('') + '</div></div>' +
        '</div>' +
        '<div class="settings-sec-title">更多</div>' +
        '<div class="settings-group">' +
          '<div class="setting-row" data-about><div class="sr-main"><h4>关于果果食光</h4><p>小小俊写给果果的话</p></div>' +
            '<span class="sr-right">v' + GG.APP.version + ' ' + GG.icon('forward', 'icon sm') + '</span></div>' +
          '<div class="setting-row" data-replay-onboard><div class="sr-main"><h4>重看新手引导</h4><p>重新走一遍开场</p></div>' +
            '<span class="sr-right">' + GG.icon('forward', 'icon sm') + '</span></div>' +
          '<div class="setting-row" data-reset><div class="sr-main"><h4 style="color:#ff4d3a">清除所有数据</h4><p>订单、账本、地址、红包都会清空</p></div>' +
            '<span class="sr-right">' + GG.icon('trash', 'icon sm') + '</span></div>' +
        '</div>' +
        '<div class="settings-foot">果果食光 · 点得到，吃不到<br>为果果准备的小小外卖<br>数据保存在本机浏览器</div>' +
      '</div>';

    return {
      html,
      bind: function () {
        const page = $('.settings-page');
        page.addEventListener('click', (e) => {
          const toggle = e.target.closest('[data-toggle]');
          if (toggle) {
            const key = toggle.getAttribute('data-toggle');
            Store.state.settings[key] = !Store.state.settings[key];
            Store.save();
            const sw = toggle.querySelector('.switch');
            sw.classList.toggle('on', Store.state.settings[key]);
            UI.audio.play('tap');
            return;
          }
          const speed = e.target.closest('[data-speed]');
          if (speed) {
            Store.state.settings.speed = Number(speed.getAttribute('data-speed'));
            Store.save();
            $$('[data-speed]', page).forEach((b) => b.classList.toggle('on', b === speed));
            UI.toast('新订单将按 ' + speed.textContent + ' 计时');
            return;
          }
          if (e.target.closest('[data-about]')) { openAbout(); return; }
          if (e.target.closest('[data-replay-onboard]')) { showOnboarding(); return; }
          if (e.target.closest('[data-reset]')) {
            UI.confirm({
              title: '清除所有数据？',
              text: '订单、账本、地址、红包、收藏都会被清空，且不能恢复。',
              okText: '全部清除',
              danger: true,
              onOk: function () {
                Store.reset();
                UI.toast('已清除，重新开始吧', 'ok');
                Router.go('/home');
                setTimeout(() => showOnboarding(), 350);
              }
            });
          }
        });
      }
    };
  };

  /* ============================================================
     新手引导
     ============================================================ */
  window.showOnboarding = function () {
    const old = document.getElementById('onboard');
    if (old) old.remove();
    const p = Store.state.profile;
    let avatar = p.avatar || '🐱';
    const layer = document.getElementById('layer-root');
    const el = document.createElement('div');
    el.className = 'onboard';
    el.id = 'onboard';
    el.innerHTML =
      '<div class="ob-float"><span>🍜</span><span>🧋</span><span>🍡</span><span>🥟</span><span>🍖</span><span>🍊</span></div>' +
      '<div class="ob-inner">' +
        '<div class="ob-logo"><img src="assets/icon-192.png" alt="果果食光"></div>' +
        '<h1 class="ob-title">果果食光</h1>' +
        '<div class="ob-slogan">点得到 · 吃不到</div>' +
        '<div class="ob-desc">把想吃的都点一遍，然后一口也不吃。<br>热量和钱，都替你省下来。</div>' +
        '<div class="ob-chips" style="justify-content:center">' +
          '<span class="ob-chip">' + (window.MERCHANTS ? MERCHANTS.length : 48) + ' 家沈阳味</span><span class="ob-chip">真实规格</span><span class="ob-chip">28 分钟配送</span><span class="ob-chip">自律账本</span>' +
        '</div>' +
        '<div class="ob-card">' +
          '<label>怎么称呼你</label>' +
          '<input class="ob-field" id="obNick" maxlength="12" value="' + GG.esc(p.nick || '') + '" placeholder="比如：小馋猫">' +
          '<label>她的称呼（可以之后再改）</label>' +
          '<input class="ob-field" id="obPartner" maxlength="12" value="' + GG.esc(p.partner || '') + '" placeholder="比如：果果">' +
          '<div class="ob-chips">' + GG.avatarEmojis.slice(0, 6).map((e) =>
            '<button type="button" class="ob-chip" data-ob-avatar="' + e + '" style="font-size:15px;padding:5px 9px;' + (e === avatar ? 'outline:2px solid #ffd100' : '') + '">' + e + '</button>'
          ).join('') + '</div>' +
          '<button class="btn btn-primary ob-start" type="button" data-ob-start>开始解馋</button>' +
          '<button class="ob-skip" type="button" data-ob-skip>先随便逛逛</button>' +
        '</div>' +
        '<div class="ob-foot">为果果准备的小小外卖<br>iPhone：Safari 打开后，分享 → 添加到主屏幕<br>所有数据只保存在这台设备</div>' +
      '</div>';

    layer.appendChild(el);

    el.querySelectorAll('[data-ob-avatar]').forEach((b) => {
      b.addEventListener('click', () => {
        avatar = b.getAttribute('data-ob-avatar');
        el.querySelectorAll('[data-ob-avatar]').forEach((x) => { x.style.outline = 'none'; });
        b.style.outline = '2px solid #ffd100';
      });
    });

    el.querySelector('[data-ob-start]').addEventListener('click', () => {
      const nick = $('#obNick', el).value.trim() || '小馋猫';
      const partner = $('#obPartner', el).value.trim();
      Store.state.profile = Object.assign({}, Store.state.profile, { nick, partner, avatar });
      Store.state.onboarded = true;
      Store.save();
      el.remove();
      Router.render();
      UI.toast('欢迎来到果果食光，今天想吃点什么？', 'ok');
      UI.audio.play('success');
    });

    el.querySelector('[data-ob-skip]').addEventListener('click', () => {
      Store.state.onboarded = true;
      Store.save();
      el.remove();
      Router.render();
    });
  };

  /* ============================================================
     消息中心
     ============================================================ */
  Pages.messages = function () {
    const notices = Store.notices();
    const readAt = Store.state.noticesReadAt || 0;
    const unread = Store.unreadCount();
    const rows = notices.map((n) => {
      const isUnread = n.at > readAt;
      const time = GG.isToday(n.at) ? GG.clock(n.at) : GG.dateCN(n.at);
      return '<div class="message-item ' + (isUnread ? 'unread' : '') + '" data-go="' + n.go + '">' +
        '<span class="message-icon">' + n.icon + '</span>' +
        '<div class="message-main"><h4>' + GG.esc(n.title) + (isUnread ? '<i class="unread-dot"></i>' : '') + '</h4>' +
          '<p>' + GG.esc(n.text) + '</p></div>' +
        '<span class="message-time">' + time + '</span>' +
        '<span class="message-chev">' + GG.icon('forward', 'icon sm') + '</span>' +
      '</div>';
    }).join('');

    const html =
      '<div class="page messages-page">' +
        UI.subpageNav('消息中心') +
        '<div class="messages-head"><h1>消息</h1><p>' +
          (unread ? unread + ' 条未读 · ' : '') + '订单进度、红包到期，都会出现在这里' +
        '</p></div>' +
        (rows || UI.empty('🔔', '还没有消息', '点一单，消息就来了。',
          '<button class="btn btn-primary" data-go="/home">去点单</button>')) +
        '<div class="me-version">消息只保存在本机</div>' +
      '</div>';

    return {
      html,
      bind: function () {
        if (unread) setTimeout(() => Store.markNoticesRead(), 600);
      }
    };
  };

  /* ============================================================
     果果会员
     ============================================================ */
  Pages.member = function () {
    const member = Store.isMember();
    const expire = Store.memberExpire();
    const expireText = expire ? GG.dateCN(expire) : '';
    const benefits = [
      { icon: '🛵', title: '全年免配送费', desc: '所有外卖订单配送费由果果承担', right: '已生效' },
      { icon: '🧧', title: '每月专享红包', desc: '开通即送 ¥8 无门槛红包（满 30 可用）', right: '已到账' },
      { icon: '🎂', title: '生日专属甜品', desc: '生日当月送一份甜品，热量算果果的', right: '待解锁' },
      { icon: '💬', title: '专属客服', desc: '遇到问题，客服小果优先回复', right: '已生效' }
    ];

    const html =
      '<div class="page member-page">' +
        UI.subpageNav('果果会员') +
        '<header class="member-hero">' +
          '<div class="member-kicker">GUOGUO MEMBER</div>' +
          '<div class="member-title">果果会员</div>' +
          '<div class="member-sub">点外卖不花配送费，把省下来的钱<br>留给真正想过的日子。</div>' +
          '<div class="member-status">' + (member ? '🐱 已开通 · 有效期至 ' + expireText : '🐱 未开通 · 首月 ¥9.9') + '</div>' +
        '</header>' +
        '<div class="member-card">' +
          '<h3>会员专享 · 专属权益</h3>' +
          '<div class="mc-price"><b>' + (member ? '已开通' : '¥9.9') + '</b><span>' + (member ? '有效期至 ' + expireText : '/ 月') + '</span></div>' +
          '<div class="mc-note">开通后，每一单的配送费都由果果食光承担。</div>' +
        '</div>' +
        '<div class="member-benefits">' +
          benefits.map((b) =>
            '<div class="member-benefit"><span class="mb-icon">' + b.icon + '</span>' +
              '<div class="mb-main"><h4>' + b.title + '</h4><p>' + b.desc + '</p></div>' +
              '<span class="mb-right">' + (member ? b.right : '会员专享') + '</span>' +
            '</div>'
          ).join('') +
        '</div>' +
        '<div class="member-actions">' +
          (member
            ? '<button class="btn btn-outline" type="button" disabled>会员权益使用中 · 有效期至 ' + expireText + '</button>'
            : '<button class="btn btn-gold" type="button" data-join-member>开通果果会员 · 首月 ¥9.9</button>') +
        '</div>' +
        '<div class="member-tip">开通后本机所有新订单自动免配送费<br>权益随本机订单生效</div>' +
      '</div>';

    return {
      html,
      bind: function () {
        const page = $('.member-page');
        page.addEventListener('click', (e) => {
          if (!e.target.closest('[data-join-member]')) return;
          const cp = Store.joinMember();
          if (!cp) return;
          UI.audio.play('success');
          UI.vibrate([20, 40, 20]);
          UI.toast('果果会员已开通，¥8 红包已到账', 'ok');
          setTimeout(() => Router.render(), 500);
        });
      }
    };
  };

  /* ============================================================
     我的评价
     ============================================================ */
  Pages.reviews = function () {
    const rows = Store.state.orders.filter((o) => o.review).sort((a, b) => b.review.at - a.review.at);
    const cards = rows.map((o) => {
      const m = Store.merchant(o.mid) || { id: o.mid, name: o.shopName, emojis: [o.shopEmoji], art: GG.pickColors(o.mid) };
      const r = o.review;
      return '<div class="review-card" data-go="/order/' + o.id + '">' +
        '<div class="rc-head">' + UI.shopArt(m, { fs: '16px' }) +
          '<h4>' + GG.esc(o.shopName) + '</h4><span>' + GG.dateCN(r.at) + '</span></div>' +
        '<div class="rc-stars">' + '★'.repeat(r.stars) + '<span style="color:#e5e7eb">' + '★'.repeat(5 - r.stars) + '</span></div>' +
        (r.text ? '<div class="rc-text">' + GG.esc(r.text) + '</div>' : '<div class="rc-text" style="color:#b2b7bd">只打了分，没有留言。</div>') +
        (r.tags && r.tags.length ? '<div class="rc-tags">' + r.tags.map((t) => '<span class="rc-tag">' + GG.esc(t) + '</span>').join('') + '</div>' : '') +
        '<div class="rc-foot"><span>这一单你没有真的吃 · 省下 ¥' + GG.money(o.total) + '</span><button type="button">查看订单 ›</button></div>' +
      '</div>';
    }).join('');

    const html =
      '<div class="page reviews-page">' +
        UI.subpageNav('我的评价') +
        '<div class="favorites-head"><h1>我的评价</h1><p>' + rows.length + ' 条 · 都是你认真尝过的“味道”</p></div>' +
        '<div style="height:10px"></div>' +
        (rows.length ? cards : '<div class="review-empty">' + UI.empty('⭐', '还没有评价', '订单送达后，在订单页给店家打个分吧。',
          '<button class="btn btn-primary" data-go="/orders">去我的订单</button>') + '</div>') +
        '<div class="me-version">评价只保存在本机</div>' +
      '</div>';

    return { html, bind: function () {} };
  };
})();
