/* ============================================================
   果果食光 · 店铺 / 规格 / 购物车
   ============================================================ */
(function () {
  const GG = window.GG;
  const $ = GG.$;
  const $$ = GG.$$;

  function priceTag(n, cls) {
    return '<span class="price ' + (cls || '') + '"><i class="yen">¥</i>' + GG.money(n) + '</span>';
  }

  function dishArt(dish, cls, fs) {
    return UI.dishArt(dish, { cls: cls || '', fs: fs || '38px' });
  }

  function couponClaimed(mid, index) {
    return Store.state.coupons.some((c) => c.id === 'shop-' + mid + '-' + index);
  }

  function cartBarHTML(mid) {
    const calc = Store.calcCart(mid);
    const has = calc.count > 0;
    const tier = calc.nextTier;
    const member = Store.isMember ? Store.isMember() : false;
    let hint;
    if (!has) {
      hint = '满 ' + (calc.merchant.promoTiers[0] ? calc.merchant.promoTiers[0].need + ' 减 ' + calc.merchant.promoTiers[0].off : '') +
        ' · ' + (member ? '会员免配送' : '配送费 ¥' + GG.money(calc.fee));
    } else if (calc.minGap > 0) {
      hint = '还差 <b>¥' + GG.money(calc.minGap) + '</b> 起送' + (tier ? ' · 再买 ¥' + GG.money(tier.need - calc.subtotal) + ' 减 ¥' + tier.off : '');
    } else if (tier) {
      hint = '再买 <b>¥' + GG.money(tier.need - calc.subtotal) + '</b> 减 <b>¥' + tier.off + '</b>';
    } else {
      hint = '已减 <b>¥' + GG.money(calc.reduction) + '</b> · 满减到手';
    }
    let cta;
    if (!has) cta = '<button class="cart-cta disabled" data-cart-cta>¥' + GG.money(calc.merchant.min) + ' 起送</button>';
    else if (calc.minGap > 0) cta = '<button class="cart-cta disabled" data-cart-cta>还差 ¥' + GG.money(calc.minGap) + '</button>';
    else cta = '<button class="cart-cta" data-cart-cta>去结算</button>';

    return '<div class="cartbar ' + (has ? '' : 'empty') + '">' +
      '<button class="cart-bubble" data-cart-open type="button" aria-label="购物车">' +
        GG.icon('cart') +
        (has ? '<span class="badge">' + calc.count + '</span>' : '') +
      '</button>' +
      '<div class="cart-info" data-cart-open>' +
        '<div class="cart-total-line">' +
          (has ? priceTag(calc.subtotal) : '<span style="color:#8e8e8e;font-size:12px;font-weight:600">未选购商品</span>') +
          (has && calc.reduction ? '<s>已减 ¥' + GG.money(calc.reduction) + '</s>' : '') +
        '</div>' +
        '<div class="cart-hint">' + hint + '</div>' +
      '</div>' +
      cta +
    '</div>';
  }

  function openShopInfo(merchant) {
    const body =
      '<div class="shop-info-list">' +
        '<div class="shop-info-row"><span class="label">配送服务</span><span class="val">' + GG.esc(merchant.service) + ' · 约 ' + merchant.eta + ' 分钟 · ' + merchant.dist + 'km</span></div>' +
        '<div class="shop-info-row"><span class="label">商家地址</span><span class="val">' + GG.esc(merchant.address) + '</span></div>' +
        '<div class="shop-info-row"><span class="label">营业时间</span><span class="val">每天 09:00 - 23:30</span></div>' +
        '<div class="shop-info-row"><span class="label">商家公告</span><span class="val">' + GG.esc(merchant.notice) + '</span></div>' +
        '<div class="shop-info-row"><span class="label">资质证照</span><span class="val">' +
          '<div class="qualification-grid">' +
            '<div class="qualification"><span>📜</span>营业执照</div>' +
            '<div class="qualification"><span>🍽️</span>食品经营许可</div>' +
            '<div class="qualification"><span>🛡️</span>商家承诺</div>' +
          '</div>' +
        '</span></div>' +
      '</div>' +
      '<div class="address-tip">果果食光 · 只为你准备</div>';
    UI.sheet({ title: '商家信息', body });
  }

  function openReviews(merchant) {
    const reviews = Store.reviewsFor(merchant.id);
    const tags = ['味道赞 (328)', '分量足 (216)', '包装精美 (198)', '出餐快 (176)', '骑手给力 (152)'];
    const body =
      '<div class="review-summary">' +
        '<div><div class="review-score">' + merchant.rating.toFixed(1) + '</div><div class="rs-meta">' + merchant.rateCount + ' 条评价</div></div>' +
        '<div class="review-bars">' +
          '<div class="review-bar"><span>口味</span><span class="track"><i style="width:97%"></i></span><span>4.9</span></div>' +
          '<div class="review-bar"><span>包装</span><span class="track"><i style="width:94%"></i></span><span>4.7</span></div>' +
          '<div class="review-bar"><span>配送</span><span class="track"><i style="width:92%"></i></span><span>4.6</span></div>' +
        '</div>' +
      '</div>' +
      '<div class="review-tags">' + tags.map((t) => '<span class="review-tag">' + t + '</span>').join('') + '</div>' +
      reviews.map((r) =>
        '<div class="review-item">' +
          '<div class="review-head"><span class="review-avatar">' + r.emoji + '</span><span class="review-name">' + r.name + '</span>' +
            '<span class="review-date">' + r.date + '</span></div>' +
          '<div class="review-stars">' + '★'.repeat(r.stars) + '<span style="color:#e5e7eb">' + '★'.repeat(5 - r.stars) + '</span></div>' +
          '<div class="review-text">' + r.text + '</div>' +
          '<div class="review-dishes">' + r.tags.map((t) => '<span class="review-dish-tag">' + t + '</span>').join('') + '</div>' +
        '</div>'
      ).join('') +
      '<div class="address-tip">评价由小俊生成</div>';
    UI.sheet({ title: '评价 (' + merchant.rateCount + ')', body });
  }

  /* ---------- 页面 ---------- */
  Pages.shop = function (route) {
    const mid = route.parts[1];
    const merchant = Store.merchant(mid);
    if (!merchant) return Pages.notfound();

    const calc = Store.calcCart(mid);
    const isFav = Store.isFavorite(mid);
    const noticeShort = merchant.notice.length > 46 ? merchant.notice.slice(0, 46) + '…' : merchant.notice;

    const side = merchant.menu.map((g, i) =>
      '<button class="side-cat ' + (i === 0 ? 'active' : '') + '" type="button" data-cat-jump="' + i + '">' +
        g.cat +
      '</button>'
    ).join('');

    const sections = merchant.menu.map((g, i) =>
      '<section class="menu-section" data-section="' + i + '">' +
        '<div class="menu-section-title">' + g.cat +
          (g.hint ? '<span class="sec-hint">' + GG.esc(g.hint) + '</span>' : '') +
        '</div>' +
        g.items.map((d) => {
          const sold = d.soldOut;
          let action;
          if (sold) action = '<span class="sold-tag">已售罄</span>';
          else if (d.specs && d.specs.length) action = '<button class="spec-btn" type="button" data-spec="' + d.id + '">选规格</button>';
          else action = '<button class="add-circle" type="button" aria-label="加入购物车" data-add="' + d.id + '">' + GG.icon('plus') + '</button>';
          return '<div class="dish ' + (sold ? 'sold-out' : '') + '" data-did="' + d.id + '">' +
            dishArt(d, 'dish-art', '38px') +
            '<div class="dish-info">' +
              '<div class="dish-name">' + GG.esc(d.name) + (d.tag ? '<span class="d-tag">' + GG.esc(d.tag) + '</span>' : '') + '</div>' +
              (d.desc ? '<div class="dish-desc">' + GG.esc(d.desc) + '</div>' : '') +
              '<div class="dish-stats"><span>月售 ' + d.sales + '</span><span>·</span><span class="good">好评 ' + d.good + '%</span></div>' +
              '<div class="dish-bottom">' +
                '<span class="price"><i class="yen">¥</i>' + GG.money(d.price) + (d.orig ? '<s>¥' + GG.money(d.orig) + '</s>' : '') + '</span>' +
                '<div class="dish-actions">' + action + '</div>' +
              '</div>' +
            '</div>' +
          '</div>';
        }).join('') +
      '</section>'
    ).join('');

    const coupons = (merchant.coupons || []).map((c, i) => {
      const claimed = couponClaimed(mid, i);
      return '<button class="coupon-chip ' + (claimed ? 'claimed' : '') + '" type="button" data-coupon-claim="' + i + '">' +
        '<span>满' + c.min + '减' + c.amount + '</span><span class="get">' + (claimed ? '已领' : '领取') + '</span>' +
      '</button>';
    }).join('');

    const heroEmojis = merchant.emojis.map((e) => '<span>' + e + '</span>').join('');

    const html =
      '<div class="page with-cartbar shop-page" data-mid="' + mid + '">' +
        '<section class="shop-hero" style="--a:' + merchant.art[0] + ';--b:' + merchant.art[1] + '">' +
          '<div class="hero-top">' +
            '<button class="icon-btn ghost" type="button" data-back aria-label="返回">' + GG.icon('back') + '</button>' +
            '<div class="right">' +
              '<button class="icon-btn ghost" type="button" data-dish-search aria-label="搜索菜品">' + GG.icon('search', 'icon sm') + '</button>' +
              '<button class="icon-btn ghost" type="button" data-share aria-label="分享">' + GG.icon('share', 'icon sm') + '</button>' +
            '</div>' +
          '</div>' +
          '<div class="hero-emojis">' + heroEmojis + '</div>' +
          '<div class="hero-label">' + (merchant.brand ? '品牌商家 · ' : '') + merchant.service + ' · 准时宝</div>' +
        '</section>' +

        '<section class="shop-info">' +
          '<div class="shop-info-head">' +
            '<h1>' + GG.esc(merchant.name) + '<span class="branch">' + GG.esc(merchant.branch) + '</span></h1>' +
            '<button class="fav-btn ' + (isFav ? 'on' : '') + '" type="button" data-fav aria-label="收藏">' + GG.icon('heart') + '</button>' +
          '</div>' +
          '<div class="shop-rate-line">' +
            '<span class="rate">' + merchant.rating.toFixed(1) + '</span>' +
            GG.starsHTML(merchant.rating) +
            '<span>月售 ' + merchant.monthSales + '</span><span class="sep"></span>' +
            '<span>好评率 ' + (96 + (merchant.rating * 10 % 4 | 0)) + '%</span><span class="sep"></span>' +
            '<span>' + merchant.rateCount + ' 条评价</span>' +
          '</div>' +
          '<div class="shop-delivery-line">' +
            '<span>起送 <b>¥' + GG.money(merchant.min) + '</b></span><span>·</span>' +
            '<span>配送 <b>¥' + GG.money(merchant.fee) + '</b></span><span>·</span>' +
            '<span>约 <b>' + merchant.eta + ' 分钟</b></span><span>·</span>' +
            '<span>' + merchant.dist + 'km</span>' +
          '</div>' +
          '<div class="shop-notice"><span class="n-label">公告</span><span>' + GG.esc(noticeShort) + '</span></div>' +
          (coupons ? '<div class="shop-coupons">' + coupons + '</div>' : '') +
          '<div class="shop-facets">' +
            merchant.facets.map((f, i) => '<span class="facet ' + (i === 1 ? 'blue' : '') + '">' + GG.esc(f) + '</span>').join('') +
          '</div>' +
        '</section>' +

        '<div class="shop-tabs">' +
          '<button class="shop-tab active" type="button">点餐</button>' +
          '<button class="shop-tab" type="button" data-shop-reviews>评价 <span class="count">' + merchant.rateCount + '</span></button>' +
          '<button class="shop-tab" type="button" data-shop-info>商家</button>' +
          '<span class="st-right">' + merchant.service + '</span>' +
        '</div>' +

        '<div class="shop-menu">' +
          '<aside class="menu-side"><div class="menu-side-inner">' + side + '</div></aside>' +
          '<div class="menu-main">' + sections + '</div>' +
        '</div>' +
      '</div>';

    return {
      html,
      bind: function () {
        const page = $('.shop-page');
        const view = document.getElementById('view');
        const dock = document.getElementById('dock-root');
        dock.innerHTML = cartBarHTML(mid);
        const cart = () => Store.cart();
        const sections = $$('.menu-section', page);
        const sideBtns = $$('.side-cat', page);

        const refreshCart = function () {
          const old = $('.cartbar', dock);
          if (!old) return;
          const tmp = document.createElement('div');
          tmp.innerHTML = cartBarHTML(mid);
          old.replaceWith(tmp.firstElementChild);
        };

        dock.addEventListener('click', (e) => {
          if (e.target.closest('[data-cart-open]')) { openCart(); return; }
          const cta = e.target.closest('[data-cart-cta]');
          if (cta) {
            const cc = Store.calcCart(mid);
            if (!cc.count || cc.minGap > 0) { openCart(); return; }
            Router.go('/checkout');
          }
        });

        /* 收藏 */
        page.addEventListener('click', (e) => {
          const fav = e.target.closest('[data-fav]');
          if (fav) {
            const on = Store.toggleFavorite(mid);
            fav.classList.toggle('on', on);
            UI.toast(on ? '已收藏，下次直接从收藏里找' : '已取消收藏');
            UI.vibrate(8);
          }
          const share = e.target.closest('[data-share]');
          if (share) UI.toast('分享链接已复制');
          if (e.target.closest('[data-dish-search]')) { openDishSearch(); return; }
          const reviews = e.target.closest('[data-shop-reviews]');
          if (reviews) openReviews(merchant);
          const info = e.target.closest('[data-shop-info]');
          if (info) openShopInfo(merchant);
        });

        /* 店铺券 */
        page.addEventListener('click', (e) => {
          const btn = e.target.closest('[data-coupon-claim]');
          if (!btn) return;
          const i = Number(btn.getAttribute('data-coupon-claim'));
          if (couponClaimed(mid, i)) { UI.toast('这张券已经领过了'); return; }
          const cp = Store.claimShopCoupon(merchant, i);
          if (cp) {
            btn.classList.add('claimed');
            btn.querySelector('.get').textContent = '已领';
            UI.audio.play('ding');
            UI.toast('¥' + cp.amount + ' 店铺券已放入卡包', 'ok');
          }
        });

        /* 侧栏 */
        sideBtns.forEach((btn) => {
          btn.addEventListener('click', () => {
            const i = Number(btn.getAttribute('data-cat-jump'));
            const sec = sections[i];
            if (!sec) return;
            const top = sec.getBoundingClientRect().top - view.getBoundingClientRect().top + view.scrollTop - 46;
            view.scrollTo({ top, behavior: 'smooth' });
          });
        });

        /* 滚动联动 */
        let raf = null;
        const onScroll = () => {
          if (raf) return;
          raf = requestAnimationFrame(() => {
            raf = null;
            const vTop = view.getBoundingClientRect().top + 100;
            let active = 0;
            sections.forEach((s, i) => {
              if (s.getBoundingClientRect().top <= vTop) active = i;
            });
            sideBtns.forEach((b, i) => b.classList.toggle('active', i === active));
            const nav = $('.subpage-nav');
            if (nav) nav.classList.toggle('scrolled', view.scrollTop > 6);
          });
        };
        view.addEventListener('scroll', onScroll, { passive: true });
        Cleanup.add(() => view.removeEventListener('scroll', onScroll));

        /* 规格 / 加购 */
        function ensureMerchantCart(onOk, btn) {
          const c = cart();
          if (c.items.length && c.mid !== mid) {
            UI.confirm({
              title: '购物车里有别的店',
              text: '切换店铺会清空当前购物车，确定吗？',
              okText: '清空并添加',
              cancelText: '再想想',
              onOk: () => { Store.clearCart(); onOk(); }
            });
          } else {
            onOk();
          }
        }

        function afterAdd(btn, dish) {
          refreshCart();
          if (btn) UI.flyBall(btn, dish.emoji);
          UI.audio.play('add');
          UI.vibrate(10);
        }

        page.addEventListener('click', (e) => {
          const addBtn = e.target.closest('[data-add]');
          if (addBtn) {
            const d = Store.dish(mid, addBtn.getAttribute('data-add'));
            if (!d) return;
            ensureMerchantCart(() => {
              Store.addToCart(mid, d, [], 1, '');
              afterAdd(addBtn, d);
            }, addBtn);
            return;
          }
          const specBtn = e.target.closest('[data-spec]');
          if (specBtn) {
            const d = Store.dish(mid, specBtn.getAttribute('data-spec'));
            if (d) openSpec(d, specBtn);
            return;
          }
        });

        /* ---------- 规格弹层 ---------- */
        function openSpec(dish, sourceBtn) {
          const sel = {};
          (dish.specs || []).forEach((g) => {
            if (g.type === 'single') sel[g.id] = (g.def == null ? 0 : g.def);
            else sel[g.id] = [];
          });
          let qty = 1;
          let note = '';

          function selectedList() {
            const out = [];
            (dish.specs || []).forEach((g) => {
              if (g.type === 'single') {
                const opt = g.options[sel[g.id]];
                if (opt) out.push({ groupId: g.id, name: g.name, value: opt.name, price: opt.price });
              } else {
                (sel[g.id] || []).forEach((idx) => {
                  const opt = g.options[idx];
                  if (opt) out.push({ groupId: g.id, name: g.name, value: opt.name, price: opt.price });
                });
              }
            });
            return out;
          }

          function unitPrice() {
            return Math.round((dish.price + selectedList().reduce((n, s) => n + s.price, 0)) * 100) / 100;
          }

          function specSummary() {
            const list = selectedList().filter((s) => s.value);
            if (!list.length) return '请选择规格';
            const names = list.map((s) => s.value);
            return names.length > 4 ? names.slice(0, 4).join(' · ') + ' 等 ' + names.length + ' 项' : names.join(' · ');
          }

          function groupsHTML() {
            return (dish.specs || []).map((g) => {
              const opts = g.options.map((o, i) => {
                const isSel = g.type === 'single' ? sel[g.id] === i : (sel[g.id] || []).indexOf(i) >= 0;
                return '<button class="spec-option ' + (isSel ? 'selected' : '') + '" type="button" data-g="' + g.id + '" data-i="' + i + '">' +
                  GG.esc(o.name) +
                  (o.price ? '<span class="op-price">+¥' + GG.money(o.price) + '</span>' : '') +
                '</button>';
              }).join('');
              return '<div class="spec-group" data-group="' + g.id + '">' +
                '<div class="spec-group-title">' + g.name +
                  (g.required ? '<span class="req">必选</span>' : '<span class="req" style="background:#c9ced5">可选</span>') +
                  (g.tip ? '<span class="tip">' + g.tip + '</span>' : '') +
                '</div>' +
                '<div class="spec-options">' + opts + '</div>' +
              '</div>';
            }).join('');
          }

          const body =
            '<div class="spec-dish-head">' +
              dishArt(dish, '', '30px') +
              '<div><h3>' + GG.esc(dish.name) + '</h3>' +
                '<p>' + (dish.desc || '现点现做') + '</p>' +
                '<span class="price"><i class="yen">¥</i>' + GG.money(dish.price) + '</span>' +
              '</div>' +
            '</div>' +
            groupsHTML() +
            '<div class="spec-note">' +
              '<div class="spec-note-label">口味备注 <span class="tiny muted" style="font-weight:400">选填</span></div>' +
              '<input id="specNote" maxlength="30" placeholder="比如：不要香菜、多放辣、多放醋">' +
            '</div>' +
            '<div class="spec-qty"><span class="q-label">数量</span>' +
              '<div class="stepper"><button class="step-btn" type="button" data-q="-1">−</button><span class="step-num" id="specQty">1</span><button class="step-btn plus" type="button" data-q="1">+</button></div>' +
            '</div>';

          const footer =
            '<div class="spec-foot">' +
              '<div class="sf-price"><div class="label">已选 · <span id="specSummary">' + GG.esc(specSummary()) + '</span></div>' +
                '<span class="price" id="specTotal"><i class="yen">¥</i>' + GG.money(unitPrice()) + '</span></div>' +
              '<button class="btn btn-primary" id="specAddBtn">加入购物车</button>' +
            '</div>';

          const inst = UI.sheet({
            className: 'spec-sheet',
            title: '选规格',
            grabber: true,
            body,
            footer,
            onMount: function (inst) {
              const sheet = inst.sheet;
              const totalEl = $('#specTotal', sheet);
              const sumEl = $('#specSummary', sheet);
              const qtyEl = $('#specQty', sheet);
              const noteEl = $('#specNote', sheet);
              noteEl.addEventListener('input', () => { note = noteEl.value; });

              function paint() {
                $$('.spec-option', sheet).forEach((b) => {
                  const gid = b.getAttribute('data-g');
                  const i = Number(b.getAttribute('data-i'));
                  const g = dish.specs.find((x) => x.id === gid);
                  const on = g.type === 'single' ? sel[gid] === i : (sel[gid] || []).indexOf(i) >= 0;
                  b.classList.toggle('selected', on);
                });
                qtyEl.textContent = qty;
                totalEl.innerHTML = '<i class="yen">¥</i>' + GG.money(unitPrice() * qty);
                sumEl.textContent = specSummary();
              }

              sheet.addEventListener('click', (e) => {
                const opt = e.target.closest('.spec-option');
                if (opt) {
                  const gid = opt.getAttribute('data-g');
                  const i = Number(opt.getAttribute('data-i'));
                  const g = dish.specs.find((x) => x.id === gid);
                  if (g.type === 'single') sel[gid] = i;
                  else {
                    const arr = sel[gid] || [];
                    const at = arr.indexOf(i);
                    if (at >= 0) arr.splice(at, 1);
                    else arr.push(i);
                    sel[gid] = arr;
                  }
                  UI.audio.play('tap');
                  UI.vibrate(4);
                  paint();
                  return;
                }
                const q = e.target.closest('[data-q]');
                if (q) {
                  qty = GG.clamp(qty + Number(q.getAttribute('data-q')), 1, 20);
                  paint();
                }
              });

              $('#specAddBtn', sheet).addEventListener('click', () => {
                const selList = selectedList();
                const addIt = () => {
                  Store.addToCart(mid, dish, selList, qty, note);
                  UI.audio.play('add');
                  UI.vibrate(12);
                  UI.flyBall(sourceBtn || $('#specAddBtn', sheet), dish.emoji);
                  refreshCart();
                  inst.close();
                };
                if (Store.cart().items.length && Store.cart().mid !== mid) {
                  UI.confirm({
                    title: '购物车里有别的店',
                    text: '切换店铺会清空当前购物车，确定吗？',
                    okText: '清空并添加',
                    onOk: () => { Store.clearCart(); addIt(); }
                  });
                } else {
                  addIt();
                }
              });
            }
          });
          return inst;
        }

        /* ---------- 购物车弹层 ---------- */
        function openCart() {
          const cc = Store.calcCart(mid);
          if (!cc.count) {
            UI.toast('购物车还是空的，先挑点想吃的');
            return;
          }

          const inst = UI.sheet({
            className: 'cart-sheet',
            title: '已选商品',
            body: '<div id="cartSheetBody"></div>',
            footer: '<div id="cartSheetFoot"></div>',
            onMount: function (inst) {
              const bodyEl = $('#cartSheetBody', inst.sheet);
              const footEl = $('#cartSheetFoot', inst.sheet);

              function paint() {
                const c = Store.calcCart(mid);
                if (!c.count) { inst.close(); refreshCart(); return; }
                const tier = c.nextTier;
                const pct = tier ? GG.clamp(c.subtotal / tier.need * 100, 0, 100) : 100;
                const suggests = merchant.menu
                  .reduce((arr, g) => arr.concat(g.items), [])
                  .filter((d) => !d.soldOut && (!d.specs || !d.specs.length) && !c.items.some((i) => i.dishId === d.id))
                  .sort((a, b) => a.price - b.price)
                  .slice(0, 6);
                const lines = c.items.map((i) => {
                  const dish = Store.dish(mid, i.dishId) || { id: i.dishId, emoji: i.emoji, name: i.name, bg: GG.pickColors(i.dishId) };
                  return '<div class="cart-line">' +
                    UI.dishArt(dish, { fs: '24px' }) +
                    '<div class="cart-line-main">' +
                      '<div class="cart-line-name">' + GG.esc(i.name) + '</div>' +
                      '<div class="cart-line-spec">' + GG.esc(i.specText || '标准') + (i.note ? ' · ' + GG.esc(i.note) : '') + '</div>' +
                      '<div class="price cart-line-price"><i class="yen">¥</i>' + GG.money(i.price) + '</div>' +
                    '</div>' +
                    '<div class="stepper">' +
                      '<button class="step-btn" type="button" data-qty="-1" data-key="' + GG.esc(i.key) + '">−</button>' +
                      '<span class="step-num">' + i.qty + '</span>' +
                      '<button class="step-btn plus" type="button" data-qty="1" data-key="' + GG.esc(i.key) + '">+</button>' +
                    '</div>' +
                  '</div>';
                }).join('');

                bodyEl.innerHTML =
                  '<div class="cart-toolbar"><span class="shop-mini">🐱 ' + GG.esc(merchant.name) + ' · ' + c.count + ' 件</span>' +
                    '<button class="clear-cart" type="button" data-clear>' + GG.icon('trash', 'icon sm') + '清空</button></div>' +
                  '<div class="cart-lines">' + lines + '</div>' +
                  '<div class="threshold-box">' +
                    '<div class="threshold-line">' +
                      (c.minGap > 0
                        ? '<span>还差 <b>¥' + GG.money(c.minGap) + '</b> 起送</span>'
                        : (tier ? '<span>再买 <b>¥' + GG.money(tier.need - c.subtotal) + '</b> 可减 <b>¥' + tier.off + '</b></span>' : '<span>已享最高满减 <b>¥' + GG.money(c.reduction) + '</b></span>')) +
                      '<span style="margin-left:auto;color:#a08a48">已减 ¥' + GG.money(c.reduction) + '</span>' +
                    '</div>' +
                    '<div class="threshold-progress"><i style="width:' + pct + '%"></i></div>' +
                  '</div>' +
                  (suggests.length ? '<div class="cart-suggests"><h5>' + GG.icon('sparkle', 'icon sm') + (c.minGap > 0 ? '差一点起送，凑个单？' : '再搭一点，刚好凑满减') + '</h5>' +
                    '<div class="suggest-row">' + suggests.map((d) =>
                      '<div class="suggest-card">' +
                        UI.dishArt(d, { fs: '26px' }) +
                        '<div class="s-name">' + GG.esc(d.name) + '</div>' +
                        '<div class="s-bottom"><span class="price"><i class="yen">¥</i>' + GG.money(d.price) + '</span>' +
                          '<button class="s-add" type="button" data-suggest="' + d.id + '">' + GG.icon('plus', 'icon') + '</button>' +
                        '</div>' +
                      '</div>'
                    ).join('') + '</div></div>' : '');

                footEl.innerHTML =
                  '<div class="cart-foot">' +
                    '<div class="cf-total"><div class="label">商品小计 · ' + (Store.isMember() ? '会员免配送' : '另需配送费 ¥' + GG.money(c.fee)) + '</div>' +
                      '<span class="price"><i class="yen">¥</i>' + GG.money(c.subtotal) + '</span>' +
                      (c.reduction ? '<div class="cart-promo-line">满减已减 ¥' + GG.money(c.reduction) + '</div>' : '') +
                    '</div>' +
                    (c.minGap > 0
                      ? '<button class="btn btn-primary" disabled>还差 ¥' + GG.money(c.minGap) + '</button>'
                      : '<button class="btn btn-primary" data-checkout>去结算</button>') +
                  '</div>';
              }

              inst.overlay.addEventListener('click', (e) => {
                const q = e.target.closest('[data-qty]');
                if (q) {
                  Store.changeQty(q.getAttribute('data-key'), Number(q.getAttribute('data-qty')));
                  UI.vibrate(5);
                  paint();
                  refreshCart();
                  return;
                }
                const sug = e.target.closest('[data-suggest]');
                if (sug) {
                  const d = Store.dish(mid, sug.getAttribute('data-suggest'));
                  if (d) {
                    Store.addToCart(mid, d, [], 1, '');
                    UI.audio.play('add');
                    UI.flyBall(sug, d.emoji);
                    paint();
                    refreshCart();
                  }
                  return;
                }
                if (e.target.closest('[data-clear]')) {
                  UI.confirm({
                    title: '清空购物车？',
                    text: '已选的 ' + Store.cartCount() + ' 件商品会被移除。',
                    okText: '清空',
                    danger: true,
                    onOk: () => { Store.clearCart(); inst.close(); refreshCart(); UI.toast('购物车已清空'); }
                  });
                  return;
                }
                if (e.target.closest('[data-checkout]')) {
                  inst.close();
                  Router.go('/checkout');
                }
              });

              paint();
            }
          });
        }

        /* 本店菜品搜索 */
        function openDishSearch() {
          const all = merchant.menu.reduce((arr, g) => arr.concat(g.items.map((d) => ({ dish: d, cat: g.cat }))), []);
          const body =
            '<div class="search-field" style="height:40px;margin-bottom:4px">' + GG.icon('search') +
              '<input id="dishSearchInput" type="search" placeholder="搜本店菜品，比如「鸡架」" autocomplete="off">' +
            '</div>' +
            '<div id="dishSearchResults"></div>';
          const inst = UI.sheet({
            title: '搜本店菜品',
            sub: '共 ' + all.length + ' 道菜 · 点一行直接选规格',
            body,
            onMount: function (inst) {
              const input = $('#dishSearchInput', inst.sheet);
              const results = $('#dishSearchResults', inst.sheet);
              function paint() {
                const q = input.value.trim();
                let rows = all;
                if (q) rows = all.filter((x) => (x.dish.name + x.dish.desc + x.cat).toLowerCase().includes(q.toLowerCase()));
                else rows = all.slice().sort((a, b) => b.dish.sales - a.dish.sales).slice(0, 10);
                if (!rows.length) {
                  results.innerHTML = '<div class="empty" style="padding:34px 10px"><div class="empty-emoji" style="font-size:36px">🍽️</div><p>没找到「' + GG.esc(q) + '」，换个词试试</p></div>';
                  return;
                }
                results.innerHTML = rows.map((x) => {
                  const d = x.dish;
                  const action = d.soldOut ? '<span class="sold-tag">售罄</span>'
                    : (d.specs && d.specs.length)
                      ? '<button class="spec-btn" type="button" data-ds-spec="' + d.id + '">选规格</button>'
                      : '<button class="add-circle" type="button" data-ds-add="' + d.id + '">' + GG.icon('plus') + '</button>';
                  return '<div class="result-dish" data-ds-row="' + d.id + '">' +
                    UI.dishArt(d, { fs: '24px' }) +
                    '<div class="rd-main"><h4>' + GG.esc(d.name) + '</h4>' +
                      '<p>' + GG.esc(x.cat) + ' · 月售 ' + d.sales + '</p>' +
                      '<div class="price"><i class="yen">¥</i>' + GG.money(d.price) + '</div>' +
                    '</div>' + action + '</div>';
                }).join('');
              }
              input.addEventListener('input', paint);
              results.addEventListener('click', (e) => {
                const specBtn = e.target.closest('[data-ds-spec]');
                const addBtn = e.target.closest('[data-ds-add]');
                const row = e.target.closest('[data-ds-row]');
                const d = row ? Store.dish(mid, row.getAttribute('data-ds-row')) : null;
                if (!d) return;
                if (specBtn) { inst.close(); openSpec(d, null); return; }
                if (addBtn) {
                  ensureMerchantCart(function () {
                    Store.addToCart(mid, d, [], 1, '');
                    afterAdd(addBtn, d);
                    UI.toast('已加入购物车：' + d.name, 'ok');
                  });
                  return;
                }
                if (d.specs && d.specs.length) { inst.close(); openSpec(d, null); }
                else {
                  ensureMerchantCart(function () {
                    Store.addToCart(mid, d, [], 1, '');
                    afterAdd(row, d);
                    UI.toast('已加入购物车：' + d.name, 'ok');
                  });
                }
              });
              paint();
              setTimeout(() => { try { input.focus({ preventScroll: true }); } catch (e) {} }, 280);
            }
          });
        }

        /* 从其他页面带 ?did= 进来，自动打开规格 */
        const did = route.params && route.params.get ? route.params.get('did') : null;
        if (did) {
          const d = Store.dish(mid, did);
          if (d) {
            const isFlash = route.params.get('flash') === '1';
            const pick = isFlash ? window.FLASH_PICKS.find((f) => f.mid === mid && f.did === did) : null;
            const shown = pick ? Object.assign({}, d, { price: pick.price, orig: d.price }) : d;
            setTimeout(() => openSpec(shown, null), 320);
            try { history.replaceState(null, '', '#/shop/' + mid); } catch (e) {}
          }
        }
      }
    };
  };
})();
