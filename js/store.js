/* ============================================================
   果果食光 · 状态与业务
   ============================================================ */
(function () {
  const GG = window.GG;

  const STAGE_LABELS = [
    { key: 'paid', title: '支付成功', desc: '正在通知商家接单' },
    { key: 'accepted', title: '商家已接单', desc: '后厨已经收到你的订单' },
    { key: 'cooked', title: '商家出餐完成', desc: '餐已打包，等待骑手取餐' },
    { key: 'picked', title: '骑手已取餐', desc: '骑手正在赶往您的位置' },
    { key: 'delivering', title: '骑手配送中', desc: '餐在路上，香味先到' },
    { key: 'arrived', title: '已送达', desc: '餐已放至取餐点，请及时取餐' }
  ];

  const Store = {
    KEY: 'guoguo_state_v2',
    state: null,

    load: function () {
      let saved = null;
      try { saved = JSON.parse(localStorage.getItem(this.KEY) || 'null'); } catch (e) { saved = null; }
      const def = window.DEFAULT_STATE();
      if (!saved || typeof saved !== 'object') {
        this.state = def;
      } else {
        this.state = Object.assign({}, def, saved);
        this.state.profile = Object.assign({}, def.profile, saved.profile || {});
        this.state.settings = Object.assign({}, def.settings, saved.settings || {});
        this.state.stats = Object.assign({}, def.stats, saved.stats || {});
        this.state.signIn = Object.assign({}, def.signIn, saved.signIn || {});
        this.state.drafts = Object.assign({}, def.drafts, saved.drafts || {});
        this.state.cart = saved.cart && Array.isArray(saved.cart.items) ? saved.cart : def.cart;
        this.state.orders = Array.isArray(saved.orders) ? saved.orders : [];
        this.state.ledger = Array.isArray(saved.ledger) ? saved.ledger : [];
        this.state.addresses = Array.isArray(saved.addresses) && saved.addresses.length ? saved.addresses : def.addresses;
        this.state.coupons = Array.isArray(saved.coupons) ? saved.coupons : def.coupons;
        this.state.favorites = Array.isArray(saved.favorites) ? saved.favorites : [];
        this.state.achievements = Array.isArray(saved.achievements) ? saved.achievements : [];
      }
      if (!this.state.achievements) this.state.achievements = [];
      this.save();
      return this.state;
    },

    save: function () {
      try { localStorage.setItem(this.KEY, JSON.stringify(this.state)); } catch (e) {}
    },

    reset: function () {
      this.state = window.DEFAULT_STATE();
      this.save();
    },

    /* ---------- 商家 / 菜品 ---------- */
    merchants: function () { return window.MERCHANTS; },
    merchant: function (id) { return window.MERCHANTS.find((m) => m.id === id) || null; },
    dish: function (mid, did) {
      const m = this.merchant(mid);
      if (!m) return null;
      for (const g of m.menu) {
        const d = g.items.find((x) => x.id === did);
        if (d) return d;
      }
      return null;
    },
    dishGroup: function (mid, did) {
      const m = this.merchant(mid);
      if (!m) return '';
      for (const g of m.menu) if (g.items.some((x) => x.id === did)) return g.cat;
      return '';
    },
    allDishes: function () {
      const out = [];
      window.MERCHANTS.forEach((m) => m.menu.forEach((g) => g.items.forEach((d) => out.push({ merchant: m, group: g.cat, dish: d }))));
      return out;
    },
    flashItems: function () {
      return window.FLASH_PICKS.map((f) => {
        const merchant = this.merchant(f.mid);
        const dish = this.dish(f.mid, f.did);
        return merchant && dish ? { merchant, dish, price: f.price, orig: f.orig, sold: f.sold, label: f.label } : null;
      }).filter(Boolean);
    },
    reviewsFor: function (mid) {
      const h = window.hashStr(mid);
      return [0, 1, 2].map((i) => {
        const t = window.REVIEW_TEMPLATES[(h + i) % window.REVIEW_TEMPLATES.length];
        return Object.assign({}, t, { date: 2 + ((h + i * 3) % 12) + ' 天前', stars: 4 + ((h + i) % 2) });
      });
    },

    /* ---------- 搜索 ---------- */
    search: function (q) {
      q = String(q || '').trim();
      if (!q) return { shops: [], dishes: [] };
      const lower = q.toLowerCase();
      const shops = window.MERCHANTS.filter((m) => {
        const catNames = m.cats.map((id) => {
          const c = (window.CATS || []).find((x) => x.id === id);
          return c ? c.name + ' ' + (c.words || []).join(' ') : '';
        }).join(' ');
        const hay = [m.name, m.branch, m.notice, m.facets.join(' '), m.tags.join(' '), catNames].join(' ').toLowerCase();
        if (hay.includes(lower)) return true;
        return m.menu.some((g) => g.cat.includes(q) || g.items.some((d) => (d.name + d.desc).toLowerCase().includes(lower)));
      });
      const dishes = [];
      window.MERCHANTS.forEach((m) => m.menu.forEach((g) => g.items.forEach((d) => {
        if ((d.name + d.desc).toLowerCase().includes(lower)) dishes.push({ merchant: m, dish: d, group: g.cat });
      })));
      return { shops, dishes: dishes.slice(0, 24) };
    },

    /* ---------- 地址 ---------- */
    addresses: function () { return this.state.addresses; },
    activeAddress: function () {
      const list = this.state.addresses;
      return list.find((a) => a.id === this.state.activeAddressId) || list.find((a) => a.isDefault) || list[0] || null;
    },
    setActiveAddress: function (id) {
      if (!this.state.addresses.some((a) => a.id === id)) return;
      this.state.activeAddressId = id;
      this.save();
    },
    saveAddress: function (addr) {
      const list = this.state.addresses;
      if (addr.id) {
        const i = list.findIndex((a) => a.id === addr.id);
        if (i >= 0) list[i] = Object.assign({}, list[i], addr);
      } else {
        addr.id = GG.uid('addr-');
        list.unshift(addr);
      }
      if (addr.isDefault) {
        list.forEach((a) => { a.isDefault = a.id === addr.id; });
        this.state.activeAddressId = addr.id;
      }
      if (!list.some((a) => a.isDefault) && list.length) list[0].isDefault = true;
      this.save();
      return addr;
    },
    deleteAddress: function (id) {
      this.state.addresses = this.state.addresses.filter((a) => a.id !== id);
      if (!this.state.addresses.length) {
        this.state.addresses = JSON.parse(JSON.stringify(window.DEFAULT_ADDRESSES));
      }
      if (this.state.addresses.every((a) => !a.isDefault)) this.state.addresses[0].isDefault = true;
      if (this.state.activeAddressId === id) this.state.activeAddressId = (this.state.addresses.find((a) => a.isDefault) || this.state.addresses[0]).id;
      this.save();
    },
    addressLine: function (a) {
      if (!a) return '';
      return (a.city || '') + (a.area || '') + (a.detail || '');
    },

    /* ---------- 购物车 ---------- */
    cart: function () { return this.state.cart; },
    cartMerchant: function () { return this.state.cart.mid ? this.merchant(this.state.cart.mid) : null; },
    cartItems: function (mid) {
      const c = this.state.cart;
      if (!c.items.length) return [];
      if (mid && c.mid !== mid) return [];
      return c.items;
    },
    cartCount: function () {
      return this.state.cart.items.reduce((n, i) => n + i.qty, 0);
    },
    cartSubtotal: function (mid) {
      return this.cartItems(mid).reduce((n, i) => n + i.price * i.qty, 0);
    },
    cartKcal: function (mid) {
      return this.cartItems(mid).reduce((n, i) => n + (i.kcal || 0) * i.qty, 0);
    },
    addToCart: function (mid, dish, selected, qty, note) {
      const c = this.state.cart;
      if (c.mid !== mid) { c.mid = mid; c.items = []; }
      selected = selected || [];
      const unit = Math.round((dish.price + selected.reduce((n, s) => n + (Number(s.price) || 0), 0)) * 100) / 100;
      const specText = selected.filter((s) => s.value).map((s) => s.value).join(' · ');
      const key = [mid, dish.id, specText, note || ''].join('|');
      const exist = c.items.find((i) => i.key === key);
      if (exist) {
        exist.qty += qty || 1;
      } else {
        c.items.push({
          key, mid, dishId: dish.id, name: dish.name, emoji: dish.emoji,
          price: unit, basePrice: dish.price, qty: qty || 1,
          specText, note: note || '', kcal: dish.kcal || 0, group: this.dishGroup(mid, dish.id)
        });
      }
      this.save();
      return unit;
    },
    changeQty: function (key, delta) {
      const c = this.state.cart;
      const item = c.items.find((i) => i.key === key);
      if (!item) return;
      item.qty += delta;
      if (item.qty <= 0) c.items = c.items.filter((i) => i.key !== key);
      if (!c.items.length) c.mid = null;
      this.save();
    },
    clearCart: function () {
      this.state.cart = { mid: null, items: [] };
      this.save();
    },

    /* ---------- 优惠 ---------- */
    fullReduction: function (merchant, subtotal) {
      if (!merchant) return 0;
      let off = 0;
      (merchant.promoTiers || []).forEach((t) => { if (subtotal >= t.need) off = Math.max(off, t.off); });
      return off;
    },
    nextTier: function (merchant, subtotal) {
      if (!merchant) return null;
      const tiers = (merchant.promoTiers || []).slice().sort((a, b) => a.need - b.need);
      return tiers.find((t) => subtotal < t.need) || null;
    },
    tierHint: function (merchant, subtotal) {
      const next = this.nextTier(merchant, subtotal);
      if (!next) return null;
      return { gap: Math.max(0, next.need - subtotal), off: next.off, need: next.need };
    },
    calcCart: function (mid) {
      const merchant = this.merchant(mid);
      const items = this.cartItems(mid);
      const subtotal = items.reduce((n, i) => n + i.price * i.qty, 0);
      const count = items.reduce((n, i) => n + i.qty, 0);
      const reduction = this.fullReduction(merchant, subtotal);
      const nextTier = this.nextTier(merchant, subtotal);
      const minGap = Math.max(0, (merchant ? merchant.min : 0) - subtotal);
      const pack = merchant ? merchant.pack : 0;
      const fee = merchant ? merchant.fee : 0;
      return { merchant, items, subtotal, count, reduction, nextTier, minGap, pack, fee };
    },
    eligibleCoupons: function (subtotal) {
      const now = Date.now();
      return this.state.coupons.filter((c) => !c.used && (!c.expireAt || c.expireAt > now) && subtotal >= c.min);
    },
    bestCoupon: function (subtotal) {
      return this.eligibleCoupons(subtotal).sort((a, b) => b.amount - a.amount)[0] || null;
    },
    couponById: function (id) {
      return this.state.coupons.find((c) => c.id === id) || null;
    },
    addCoupon: function (data) {
      const now = Date.now();
      const cp = {
        id: data.id || GG.uid('cp-'),
        title: data.title || '红包',
        amount: Number(data.amount) || 0,
        min: Number(data.min) || 0,
        source: data.source || '活动',
        claimedAt: now,
        expireAt: now + (data.days || 7) * 86400000,
        used: false
      };
      this.state.coupons.unshift(cp);
      this.save();
      return cp;
    },
    claimShopCoupon: function (merchant, index) {
      const c = merchant.coupons[index];
      if (!c) return null;
      const id = 'shop-' + merchant.id + '-' + index;
      if (this.state.coupons.some((x) => x.id === id)) return null;
      const cp = this.addCoupon({ title: c.title, amount: c.amount, min: c.min, source: merchant.name, days: 15 });
      cp.id = id;
      this.save();
      return cp;
    },
    expandCoupon: function (id) {
      const c = this.couponById(id);
      if (!c || c.used || c.expanded || id !== 'claim-expand') return null;
      c.amount += 3;
      c.expanded = true;
      c.title = '膨胀红包（已膨胀至 ¥8）';
      this.save();
      return c;
    },
    checkout: function (mid, couponId) {
      const calc = this.calcCart(mid);
      let coupon = null;
      if (couponId && couponId !== 'none') {
        const c = this.couponById(couponId);
        if (c && !c.used && calc.subtotal >= c.min) coupon = c;
      }
      const couponOff = coupon ? coupon.amount : 0;
      const memberFree = this.state.member ? calc.fee : 0;
      const feeCharged = Math.max(0, calc.fee - memberFree);
      const total = Math.max(0.01, Math.round((calc.subtotal + calc.pack + feeCharged - calc.reduction - couponOff) * 100) / 100);
      return Object.assign({}, calc, {
        coupon, couponOff, total, memberFree, feeCharged,
        save: Math.round((calc.reduction + couponOff + memberFree) * 100) / 100,
        kcal: this.cartKcal(mid)
      });
    },

    isMember: function () { return !!this.state.member; },
    memberExpire: function () {
      return this.state.memberSince ? this.state.memberSince + 30 * 86400000 : 0;
    },
    joinMember: function () {
      if (this.state.member) return null;
      this.state.member = true;
      this.state.memberSince = Date.now();
      this.state.profile.willpower = (this.state.profile.willpower || 0) + 10;
      const cp = this.addCoupon({ title: '果果会员专享红包', amount: 8, min: 30, source: '果果会员', days: 30 });
      this.save();
      return cp;
    },

    /* ---------- 消息 ---------- */
    notices: function () {
      const now = Date.now();
      const out = [];
      this.state.orders.forEach((o) => {
        const marks = this.orderMarks(o);
        const sp = o.speed || 1;
        const atFor = (m) => o.startAt + (m - (o.boost || 0)) / sp * 1000;
        const ph = this.orderPhase(o, now);
        out.push({
          id: o.id + '-paid', at: o.startAt, icon: '💳',
          title: '订单支付成功', text: o.shopName + ' · 实付 ¥' + GG.money(o.total),
          go: '/order/' + o.id
        });
        if (ph.idx >= 1) out.push({
          id: o.id + '-accept', at: atFor(marks[1]), icon: '🧑‍🍳',
          title: '商家已接单', text: o.shopName + ' 正在备餐，别着急',
          go: '/order/' + o.id
        });
        if (ph.idx >= 3) out.push({
          id: o.id + '-picked', at: atFor(marks[3]), icon: '🛵',
          title: '骑手已取餐', text: (o.rider ? o.rider.name : '骑手') + ' 正在送来，请留意电话',
          go: '/order/' + o.id
        });
        if (ph.idx >= 5) out.push({
          id: o.id + '-arrive', at: atFor(marks[5]), icon: '🎉',
          title: '外卖已送达', text: '放在取餐点了，记得去订单页完成结算',
          go: '/order/' + o.id
        });
      });
      this.state.coupons.filter((c) => !c.used && c.expireAt && c.expireAt > now && c.expireAt - now < 3 * 86400000).forEach((c) => {
        out.push({
          id: 'cp-' + c.id, at: now - 1, icon: '🎟️',
          title: '红包快过期了', text: c.title + ' ¥' + c.amount + ' · ' + UI.couponExpire(c.expireAt),
          go: '/coupons'
        });
      });
      out.push({
        id: 'welcome', at: this.state.profile.joinAt || now, icon: '🐱',
        title: '欢迎来到果果食光', text: '点得到，吃不到。先去首页点一单吧。', go: '/home'
      });
      out.sort((a, b) => b.at - a.at);
      return out;
    },
    unreadCount: function () {
      const read = this.state.noticesReadAt || 0;
      const now = Date.now();
      return this.notices().filter((n) => n.at > read && n.at <= now).length;
    },
    markNoticesRead: function () {
      this.state.noticesReadAt = Date.now();
      this.save();
    },
    tipRider: function (id, amount) {
      const o = this.order(id);
      if (!o) return;
      o.tip = (o.tip || 0) + amount;
      this.state.stats.tips = (this.state.stats.tips || 0) + amount;
      this.save();
    },

    /* ---------- 收藏 ---------- */
    isFavorite: function (mid) {
      return this.state.favorites.indexOf(mid) >= 0;
    },
    toggleFavorite: function (mid) {
      const i = this.state.favorites.indexOf(mid);
      if (i >= 0) this.state.favorites.splice(i, 1);
      else this.state.favorites.push(mid);
      this.save();
      return this.isFavorite(mid);
    },

    /* ---------- 下单 ---------- */
    createOrder: function (payload) {
      const merchant = this.merchant(payload.mid);
      const eta = merchant ? merchant.eta : 28;
      const rider = window.RIDERS[window.hashStr(String(Date.now())) % window.RIDERS.length];
      const order = {
        id: 'GG' + String(Date.now()).slice(-8) + Math.floor(Math.random() * 90 + 10),
        mid: payload.mid,
        shopName: merchant ? merchant.name : '',
        shopBranch: merchant ? merchant.branch : '',
        shopEmoji: merchant ? merchant.emojis[0] : '🍱',
        items: payload.items,
        subtotal: payload.subtotal,
        pack: payload.pack,
        fee: payload.fee,
        reduction: payload.reduction,
        couponOff: payload.couponOff || 0,
        couponTitle: payload.couponTitle || '',
        couponId: payload.couponId || '',
        total: payload.total,
        kcal: payload.kcal,
        memberFree: payload.memberFree || 0,
        invoice: payload.invoice || '不需要',
        privacy: payload.privacy !== false,
        address: payload.address,
        note: payload.note || '',
        tableware: payload.tableware || '无需餐具',
        payMethod: payload.payMethod || '微信支付',
        eta,
        startAt: Date.now(),
        speed: this.state.settings.speed || 1,
        boost: 0,
        settled: false,
        ritualShown: false,
        mood: '',
        review: null,
        rider,
        createdAt: Date.now()
      };
      if (payload.couponId && payload.couponId !== 'none') {
        const cp = this.couponById(payload.couponId);
        if (cp) { cp.used = true; this.state.stats.couponsUsed += 1; }
      }
      this.state.orders.unshift(order);
      this.clearCart();
      this.save();
      return order;
    },
    order: function (id) { return this.state.orders.find((o) => o.id === id) || null; },
    orderStages: function (order) { return STAGE_LABELS; },
    orderMarks: function (order) {
      const total = (order.eta || 28) * 60;
      return [0, 60, Math.round(total * 0.22), Math.round(total * 0.32), Math.round(total * 0.36), total];
    },
    orderElapsed: function (order, now) {
      return ((now || Date.now()) - order.startAt) / 1000 * (order.speed || 1) + (order.boost || 0);
    },
    orderPhase: function (order, now) {
      const total = (order.eta || 28) * 60;
      const elapsed = this.orderElapsed(order, now);
      const marks = this.orderMarks(order);
      let idx = 0;
      marks.forEach((t, i) => { if (elapsed >= t) idx = i; });
      const remaining = Math.max(0, total - elapsed);
      const deliverStart = marks[4];
      const progress = GG.clamp((elapsed - deliverStart) / Math.max(1, total - deliverStart), 0, 1);
      const distanceKm = Math.max(0, 1.6 * (1 - progress));
      return {
        idx, elapsed, total, remaining, marks, progress, distanceKm,
        arrived: idx >= 5,
        stage: STAGE_LABELS[idx]
      };
    },
    boostOrder: function (id, seconds) {
      const o = this.order(id);
      if (!o) return;
      o.boost = (o.boost || 0) + (seconds || 300);
      this.save();
    },
    markRitualShown: function (id) {
      const o = this.order(id);
      if (o) { o.ritualShown = true; this.save(); }
    },
    setMood: function (id, mood) {
      const o = this.order(id);
      if (o) { o.mood = mood; this.save(); }
      const le = this.state.ledger.find((e) => e.orderId === id);
      if (le) { le.mood = mood; this.save(); }
    },
    setReview: function (id, review) {
      const o = this.order(id);
      if (o) { o.review = review; this.save(); }
    },

    /* ---------- 结算 / 账本 ---------- */
    dayKey: GG.todayKey,
    streak: function () {
      const days = new Set(this.state.ledger.map((e) => GG.todayKey(e.at)));
      if (!days.size) return 0;
      let streak = 0;
      const d = new Date();
      if (!days.has(GG.todayKey(d.getTime()))) d.setDate(d.getDate() - 1);
      while (days.has(GG.todayKey(d.getTime()))) {
        streak++;
        d.setDate(d.getDate() - 1);
      }
      return streak;
    },
    settleOrder: function (order) {
      if (!order || order.settled) return [];
      order.settled = true;
      const entry = {
        id: GG.uid('le-'),
        orderId: order.id,
        mid: order.mid,
        shopName: order.shopName,
        shopEmoji: order.shopEmoji,
        total: order.total,
        kcal: order.kcal,
        at: Date.now(),
        mood: order.mood || ''
      };
      this.state.ledger.unshift(entry);
      this.state.profile.willpower = (this.state.profile.willpower || 0) + 25;
      this.refreshStats();
      this.save();
      return this.checkAchievements();
    },
    autoSettle: function () {
      const now = Date.now();
      const out = [];
      const achievements = [];
      this.state.orders.forEach((o) => {
        if (!o.settled && this.orderPhase(o, now).arrived) {
          achievements.push.apply(achievements, this.settleOrder(o));
          out.push(o);
        }
      });
      return { orders: out, achievements: achievements };
    },
    refreshStats: function () {
      const s = this.state.stats;
      s.orders = this.state.ledger.length;
      s.saved = Math.round(this.state.ledger.reduce((n, e) => n + (e.total || 0), 0) * 100) / 100;
      s.kcal = this.state.ledger.reduce((n, e) => n + (e.kcal || 0), 0);
      const st = this.streak();
      s.maxStreak = Math.max(s.maxStreak || 0, st);
      s.hasNight = this.state.ledger.some((e) => {
        const h = new Date(e.at).getHours();
        return h >= 22 || h < 4;
      });
      this.save();
      return s;
    },
    statsSnapshot: function () {
      const s = this.state.stats;
      return Object.assign({}, s, {
        maxStreak: Math.max(s.maxStreak || 0, this.streak()),
        cloudBites: s.cloudBites || 0,
        posters: s.posters || 0
      });
    },
    checkAchievements: function () {
      const snap = this.statsSnapshot();
      const newly = window.ACHIEVEMENTS.filter((a) => this.state.achievements.indexOf(a.id) < 0 && a.test(snap));
      if (newly.length) {
        newly.forEach((a) => this.state.achievements.push(a.id));
        this.save();
      }
      return newly;
    },
    unlockedAchievements: function () { return this.state.achievements; },
    cloudBite: function (orderId) {
      this.state.stats.cloudBites = (this.state.stats.cloudBites || 0) + 1;
      this.state.profile.willpower = (this.state.profile.willpower || 0) + 2;
      if (orderId) {
        const o = this.order(orderId);
        if (o) o.cloudBites = (o.cloudBites || 0) + 1;
      }
      this.save();
      return this.checkAchievements();
    },
    markPoster: function () {
      this.state.stats.posters = (this.state.stats.posters || 0) + 1;
      this.save();
      return this.checkAchievements();
    },
    willLevel: function () {
      const wp = this.state.profile.willpower || 0;
      let idx = 0;
      window.WILL_LEVELS.forEach((l, i) => { if (wp >= l.min) idx = i; });
      const cur = window.WILL_LEVELS[idx];
      const next = window.WILL_LEVELS[idx + 1] || null;
      const base = cur.min;
      const pct = next ? GG.clamp((wp - base) / (next.min - base) * 100, 0, 100) : 100;
      return { wp, idx, cur, next, pct, level: idx + 1 };
    },
    todayStats: function () {
      const key = GG.todayKey();
      const rows = this.state.ledger.filter((e) => GG.todayKey(e.at) === key);
      return {
        count: rows.length,
        saved: Math.round(rows.reduce((n, e) => n + e.total, 0) * 100) / 100,
        kcal: rows.reduce((n, e) => n + e.kcal, 0)
      };
    },
    last7: function () {
      return GG.lastNDays(7).map((d) => {
        const key = GG.todayKey(d.getTime());
        const rows = this.state.ledger.filter((e) => GG.todayKey(e.at) === key);
        return {
          key,
          label: '周' + ['日', '一', '二', '三', '四', '五', '六'][d.getDay()],
          saved: Math.round(rows.reduce((n, e) => n + e.total, 0) * 100) / 100,
          kcal: rows.reduce((n, e) => n + e.kcal, 0),
          isToday: key === GG.todayKey()
        };
      });
    },

    /* ---------- 签到 ---------- */
    signStatus: function () {
      const today = GG.todayKey();
      const last = this.state.signIn.lastKey;
      const recent = this.state.signIn.days.slice(-30);
      const total = recent.length;
      const rewardIndex = total % 7;
      const daySet = new Set(this.state.signIn.days);
      let cont = 0;
      const d = new Date();
      if (!daySet.has(GG.todayKey(d.getTime()))) d.setDate(d.getDate() - 1);
      while (daySet.has(GG.todayKey(d.getTime()))) {
        cont++;
        d.setDate(d.getDate() - 1);
      }
      const days = [];
      for (let i = 6; i >= 0; i--) {
        const dd = new Date();
        dd.setDate(dd.getDate() - i);
        const key = GG.todayKey(dd.getTime());
        days.push({
          key,
          label: i === 0 ? '今天' : ['日', '一', '二', '三', '四', '五', '六'][dd.getDay()],
          done: recent.indexOf(key) >= 0,
          reward: window.SIGN_REWARDS[(total + 0) % 7]
        });
      }
      return {
        done: last === today,
        days,
        continuous: cont,
        nextReward: window.SIGN_REWARDS[rewardIndex],
        total
      };
    },
    signIn: function () {
      const today = GG.todayKey();
      if (this.state.signIn.lastKey === today) return null;
      const st = this.signStatus();
      const amount = st.nextReward;
      this.state.signIn.days.push(today);
      this.state.signIn.lastKey = today;
      this.state.stats.checkIns = (this.state.stats.checkIns || 0) + 1;
      this.state.profile.willpower = (this.state.profile.willpower || 0) + 5;
      const cp = this.addCoupon({ title: '签到红包', amount, min: 15, source: '每日签到', days: 7 });
      this.save();
      return { amount, coupon: cp };
    },

    /* ---------- 订单复盘 ---------- */
    orderSummary: function (order) {
      return order.items.map((i) => i.name + ' x' + i.qty).join('、');
    },
    orderStatusText: function (order) {
      const ph = this.orderPhase(order);
      if (ph.arrived) return '已送达';
      if (ph.idx >= 4) return '配送中';
      if (ph.idx >= 1) return '商家已接单';
      return '等待接单';
    },
    kcalEquivalents: function (kcal) {
      return {
        runMin: Math.max(1, Math.round(kcal / 12)),
        rice: Math.max(1, Math.round(kcal / 230)),
        milkTea: Math.max(1, Math.round(kcal / 450)),
        walkMin: Math.max(1, Math.round(kcal / 4.5))
      };
    },
    orderItemsCount: function (order) {
      return order.items.reduce((n, i) => n + i.qty, 0);
    }
  };

  window.Store = Store;
  window.ORDER_STAGE_LABELS = STAGE_LABELS;
})();
