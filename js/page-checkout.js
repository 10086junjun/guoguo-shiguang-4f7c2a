/* ============================================================
   果果食光 · 确认订单 / 收银台 / 支付
   ============================================================ */
(function () {
  const GG = window.GG;
  const $ = GG.$;
  const $$ = GG.$$;

  function priceTag(n, cls) {
    return '<span class="price ' + (cls || '') + '"><i class="yen">¥</i>' + GG.money(n) + '</span>';
  }

  function maskPhone(p) {
    return String(p || '').replace(/(\d{3})\d{4}(\d{4})/, '$1 **** $2');
  }

  function priceDetailHTML(calc) {
    return '<div class="pd-row"><span>商品金额</span><span class="v">¥' + GG.money(calc.subtotal) + '</span></div>' +
      '<div class="pd-row"><span>打包费</span><span class="v">¥' + GG.money(calc.pack) + '</span></div>' +
      '<div class="pd-row"><span>配送费</span><span class="v">¥' + GG.money(calc.fee) + '</span></div>' +
      (calc.memberFree ? '<div class="pd-row discount"><span>果果会员免配送费</span><span class="v">-¥' + GG.money(calc.memberFree) + '</span></div>' : '') +
      (calc.reduction ? '<div class="pd-row discount"><span>满减优惠</span><span class="v">-¥' + GG.money(calc.reduction) + '</span></div>' : '') +
      (calc.couponOff ? '<div class="pd-row discount"><span>红包</span><span class="v">-¥' + GG.money(calc.couponOff) + '</span></div>' : '') +
      '<div class="pd-row total"><span>实付</span><span class="v"><i class="yen">¥</i>' + GG.money(calc.total) + '</span></div>';
  }

  /* ---------- 页面 ---------- */
  Pages.checkout = function () {
    const cart = Store.cart();
    if (!cart.items.length || !cart.mid) {
      return {
        html: '<div class="page">' + UI.subpageNav('确认订单') +
          UI.empty('🛒', '购物车是空的', '先去点一单，再回来结算。',
            '<button class="btn btn-primary" data-go="/home">去逛逛</button>') + '</div>',
        bind: function () {}
      };
    }

    const mid = cart.mid;
    const merchant = Store.merchant(mid);
    if (!merchant) {
      return { html: '<div class="page">' + UI.subpageNav('确认订单') + UI.empty('🍽️', '店铺不存在', '回首页重新选一家吧。') + '</div>', bind: function () {} };
    }

    const addr = Store.activeAddress();
    const best = Store.bestCoupon(Store.cartSubtotal(mid));
    const state = {
      couponId: best ? best.id : 'none',
      payMethod: '微信支付',
      timeKey: 'now',
      timeLabel: '立即送出（预计 ' + merchant.eta + ' 分钟）',
      noteTags: [],
      freeNote: '',
      tableware: '无需餐具',
      invoice: '不需要',
      privacy: true
    };
    let calc = Store.checkout(mid, state.couponId);

    const couponValue = calc.coupon
      ? '<span class="text-red">-¥' + GG.money(calc.couponOff) + '</span>'
      : (Store.eligibleCoupons(calc.subtotal).length ? '有 ' + Store.eligibleCoupons(calc.subtotal).length + ' 张可用' : '暂无可用');

    const html =
      '<div class="page with-footer checkout-page">' +
        UI.subpageNav('确认订单', '<button class="nav-side" data-kefu>客服</button>') +

        '<section class="checkout-address" data-addr>' +
          '<span class="addr-pin">' + GG.icon('pin') + '</span>' +
          '<div class="addr-main">' +
            '<h3>' + (addr ? GG.esc(addr.name) + '<span class="tag tag-yellow">' + GG.esc(addr.tag || '家') + '</span>' : '添加收货地址') + '</h3>' +
            (addr
              ? '<div class="addr-line">' + GG.esc(Store.addressLine(addr)) + '</div>' +
                '<div class="addr-next">' + maskPhone(addr.phone) + ' · ' + (addr.gender || '') + ' · 预计 ' + merchant.eta + ' 分钟送达</div>'
              : '<div class="addr-line">还没有收货地址，点这里添加</div>') +
          '</div>' +
          '<span class="addr-arrow">' + GG.icon('forward', 'icon sm') + '</span>' +
        '</section>' +

        '<section class="checkout-card">' +
          '<div class="c-row" data-time><span class="label">配送时间</span>' +
            '<span class="value"><b id="timeValue">' + state.timeLabel + '</b>' + GG.icon('forward', 'chev icon sm') + '</span></div>' +
          '<div class="c-row" data-paymethod><span class="label">支付方式</span>' +
            '<span class="value"><b id="paymethodValue">' + state.payMethod + '</b>' + GG.icon('forward', 'chev icon sm') + '</span></div>' +
          '<div class="c-row" data-coupon><span class="label">红包</span>' +
            '<span class="value"><span id="couponValue">' + couponValue + '</span>' + GG.icon('forward', 'chev icon sm') + '</span></div>' +
          '<div class="c-row"><span class="label">餐具份数</span>' +
            '<div class="tableware-seg" id="tablewareSeg">' +
              ['无需餐具', '1 份', '2 份'].map((t) => '<button type="button" data-tb="' + t + '" class="' + (t === state.tableware ? 'on' : '') + '">' + t + '</button>').join('') +
            '</div>' +
          '</div>' +
          '<div class="c-row" data-invoice><span class="label">发票</span>' +
            '<span class="value"><span id="invoiceValue">不需要</span>' + GG.icon('forward', 'chev icon sm') + '</span></div>' +
          '<div class="c-row" data-privacy><span class="label">号码保护</span>' +
            '<span class="value"><span id="privacyValue">已开启</span><span class="switch on" id="privacySwitch" style="margin-left:5px"></span></span></div>' +
          '<div class="c-row"><span class="label">准时宝</span>' +
            '<span class="value"><span class="soft">已赠送 · 超时赔付</span></span></div>' +
        '</section>' +

        '<section class="checkout-card">' +
          '<div class="checkout-goods-head">' +
            UI.shopArt(merchant, { fs: '12px' }) +
            '<span class="name">' + GG.esc(merchant.name) + '</span>' +
            '<button class="go-menu" data-go="/shop/' + mid + '">再加点 ›</button>' +
          '</div>' +
          '<div class="checkout-goods">' +
            calc.items.map((i) =>
              '<div class="checkout-goods-line">' +
                '<span class="qty">x' + i.qty + '</span>' +
                '<span class="g-name">' + GG.esc(i.name) + (i.specText ? '<span class="g-spec">' + GG.esc(i.specText) + '</span>' : '') + '</span>' +
                '<span class="price">¥' + GG.money(i.price * i.qty) + '</span>' +
              '</div>'
            ).join('') +
            (calc.pack ? '<div class="checkout-goods-line" style="color:#b2b7bd"><span class="qty"></span><span class="g-name">打包费</span><span>¥' + GG.money(calc.pack) + '</span></div>' : '') +
          '</div>' +
        '</section>' +

        '<section class="checkout-card">' +
          '<div class="checkout-card-title">' + GG.icon('message') + '订单备注<span class="ct-right">口味、偏好可以告诉商家</span></div>' +
          '<div class="note-chips" id="noteChips">' +
            ['不要香菜', '多放辣', '少油少盐', '放门口', '多给醋', '不要葱'].map((t) =>
              '<button class="note-chip" type="button" data-note-tag="' + t + '">' + t + '</button>'
            ).join('') +
          '</div>' +
          '<div class="note-input-wrap"><input id="orderNote" maxlength="50" placeholder="选填，可写 50 字，比如：放门口，不用敲门" value="' + GG.esc(state.freeNote) + '"></div>' +
          '<div class="checkout-note">' + GG.icon('shield', 'icon sm') + '点得到，吃不到，放心支付</div>' +
        '</section>' +

        '<section class="checkout-card">' +
          '<div class="checkout-card-title">' + GG.icon('coin') + '费用明细</div>' +
          '<div class="price-detail" id="priceDetail">' + priceDetailHTML(calc) + '</div>' +
        '</section>' +
      '</div>';

    function updateTotals() {
      calc = Store.checkout(mid, state.couponId);
      const c = $('.checkout-page');
      if (!c) return;
      $('#priceDetail', c).innerHTML = priceDetailHTML(calc);
      const ft = document.getElementById('footTotal');
      const fs = document.getElementById('footSave');
      if (ft) ft.innerHTML = '<i class="yen">¥</i>' + GG.money(calc.total);
      if (fs) fs.textContent = calc.save ? '已优惠 ¥' + GG.money(calc.save) : '无优惠';
      $('#couponValue', c).innerHTML = calc.coupon
        ? '<span class="text-red">-¥' + GG.money(calc.couponOff) + '</span>'
        : (Store.eligibleCoupons(calc.subtotal).length ? '有 ' + Store.eligibleCoupons(calc.subtotal).length + ' 张可用' : '暂无可用');
    }

    return {
      html,
      bind: function () {
        const page = $('.checkout-page');
        const dock = document.getElementById('dock-root');
        dock.innerHTML =
          '<div class="checkout-foot">' +
            '<div class="cf-left">' +
              '<div class="cf-price"><span style="font-size:10.5px;color:#8a9099">合计</span>' +
                '<span class="price" id="footTotal"><i class="yen">¥</i>' + GG.money(calc.total) + '</span></div>' +
              '<div class="cf-save" id="footSave">' + (calc.save ? '已优惠 ¥' + GG.money(calc.save) : '无优惠') + '</div>' +
            '</div>' +
            '<button class="btn btn-primary" id="submitOrder">提交订单</button>' +
          '</div>';

        $('[data-addr]', page).addEventListener('click', () => {
          openAddressPicker({ onPick: () => Router.render() });
        });
        $('[data-kefu]', page).addEventListener('click', () => UI.toast('客服小果：别担心，有问题随时找我'));

        $('[data-time]', page).addEventListener('click', () => {
          const slots = [];
          slots.push({ key: 'now', label: '立即送出', sub: '预计 ' + merchant.eta + ' 分钟送达', value: '立即送出（预计 ' + merchant.eta + ' 分钟）' });
          const base = new Date(Date.now() + 45 * 60000);
          base.setSeconds(0, 0);
          base.setMinutes(Math.ceil(base.getMinutes() / 15) * 15);
          for (let i = 0; i < 3; i++) {
            const s = new Date(base.getTime() + i * 30 * 60000);
            const e = new Date(s.getTime() + 15 * 60000);
            const label = '今天 ' + GG.clock(s.getTime()) + ' - ' + GG.clock(e.getTime());
            slots.push({ key: 't' + i, label: '预约送达', sub: label, value: label });
          }
          const body = '<div class="option-list">' + slots.map((s) =>
            '<div class="option-row ' + (state.timeKey === s.key ? 'selected' : '') + '" data-time-key="' + s.key + '" data-time-value="' + GG.esc(s.value) + '">' +
              '<div class="or-main"><div>' + s.label + '</div><div class="or-sub">' + s.sub + '</div></div>' +
              '<span class="radio"></span>' +
            '</div>'
          ).join('') + '</div>';
          const inst = UI.sheet({
            title: '选择配送时间', body,
            onMount: function (inst) {
              inst.body.querySelectorAll('[data-time-key]').forEach((row) => {
                row.addEventListener('click', () => {
                  state.timeKey = row.getAttribute('data-time-key');
                  state.timeLabel = row.getAttribute('data-time-value');
                  $('#timeValue', page).textContent = state.timeLabel;
                  inst.close();
                });
              });
            }
          });
        });

        $('[data-paymethod]', page).addEventListener('click', () => {
          const methods = [
            { name: '微信支付', icon: '微', cls: 'wechat', desc: '零钱、银行卡都可以' },
            { name: '支付宝', icon: '支', cls: 'alipay', desc: '花呗可用' },
            { name: '美团月付', icon: '月', cls: 'month', desc: '本月点，下月还' }
          ];
          const body = '<div class="option-list">' + methods.map((m) =>
            '<div class="option-row ' + (state.payMethod === m.name ? 'selected' : '') + '" data-pm="' + m.name + '">' +
              '<span class="pay-method-icon ' + m.cls + '" style="font-size:14px;font-weight:800;color:#2b2f34">' + m.icon + '</span>' +
              '<div class="or-main"><div>' + m.name + '</div><div class="or-sub">' + m.desc + '</div></div>' +
              '<span class="radio"></span>' +
            '</div>'
          ).join('') + '</div>';
          const inst = UI.sheet({
            title: '支付方式', body,
            onMount: function (inst) {
              inst.body.querySelectorAll('[data-pm]').forEach((row) => {
                row.addEventListener('click', () => {
                  state.payMethod = row.getAttribute('data-pm');
                  $('#paymethodValue', page).textContent = state.payMethod;
                  inst.close();
                });
              });
            }
          });
        });

        $('[data-coupon]', page).addEventListener('click', () => {
          const list = Store.state.coupons.filter((c) => !c.used);
          const eligible = list.filter((c) => calc.subtotal >= c.min);
          const disabled = list.filter((c) => calc.subtotal < c.min);
          const body =
            '<div class="option-list">' +
              '<div class="option-row ' + (state.couponId === 'none' ? 'selected' : '') + '" data-coupon-id="none">' +
                '<div class="or-main"><div>不使用红包</div><div class="or-sub">把优惠留到下次</div></div><span class="radio"></span>' +
              '</div>' +
            '</div>' +
            '<div class="coupon-section-title">可用红包（' + eligible.length + '）</div>' +
            (eligible.length ? eligible.map((c) =>
              '<div class="option-row coupon-row ' + (state.couponId === c.id ? 'selected' : '') + '" data-coupon-id="' + c.id + '">' +
                '<div class="coupon-card"><div class="amount"><small>¥</small>' + c.amount + '</div><div class="cond">满 ' + c.min + ' 可用</div></div>' +
                '<div class="coupon-info"><h4>' + GG.esc(c.title) + '</h4><p>' + GG.esc(c.source) + ' · ' + UI.couponExpire(c.expireAt) + '</p></div>' +
                '<span class="radio"></span>' +
              '</div>'
            ).join('') : '<div class="coupon-none">暂时没有可用红包，去首页签到领一个吧</div>') +
            (disabled.length ? '<div class="coupon-section-title">未满足门槛</div>' + disabled.map((c) =>
              '<div class="option-row coupon-row state-disabled" style="opacity:.55">' +
                '<div class="coupon-card expired"><div class="amount"><small>¥</small>' + c.amount + '</div><div class="cond">满 ' + c.min + ' 可用</div></div>' +
                '<div class="coupon-info"><h4>' + GG.esc(c.title) + '</h4><p>还差 ¥' + GG.money(c.min - calc.subtotal) + ' 可用</p></div>' +
              '</div>'
            ).join('') : '');
          const inst = UI.sheet({
            title: '选择红包', sub: '每单限用一张，不与其他红包叠加', body,
            onMount: function (inst) {
              inst.body.querySelectorAll('[data-coupon-id]').forEach((row) => {
                row.addEventListener('click', () => {
                  state.couponId = row.getAttribute('data-coupon-id');
                  updateTotals();
                  inst.close();
                });
              });
            }
          });
        });

        $('#noteChips', page).addEventListener('click', (e) => {
          const chip = e.target.closest('[data-note-tag]');
          if (!chip) return;
          const tag = chip.getAttribute('data-note-tag');
          const at = state.noteTags.indexOf(tag);
          if (at >= 0) state.noteTags.splice(at, 1);
          else state.noteTags.push(tag);
          chip.classList.toggle('on', state.noteTags.indexOf(tag) >= 0);
        });
        $('#orderNote', page).addEventListener('input', (e) => {
          state.freeNote = e.target.value;
        });
        $('#tablewareSeg', page).addEventListener('click', (e) => {
          const b = e.target.closest('[data-tb]');
          if (!b) return;
          state.tableware = b.getAttribute('data-tb');
          $$('#tablewareSeg button', page).forEach((x) => x.classList.toggle('on', x === b));
        });

        $('[data-invoice]', page).addEventListener('click', () => {
          const opts = ['不需要', '个人电子发票', '公司电子发票'];
          const body = '<div class="option-list">' + opts.map((t) =>
            '<div class="option-row ' + (state.invoice === t ? 'selected' : '') + '" data-inv="' + t + '">' +
              '<div class="or-main"><div>' + t + '</div><div class="or-sub">电子发票会在订单完成后发送</div></div>' +
              '<span class="radio"></span>' +
            '</div>'
          ).join('') + '</div>';
          const inst = UI.sheet({
            title: '发票', body,
            onMount: function (inst) {
              inst.body.querySelectorAll('[data-inv]').forEach((row) => {
                row.addEventListener('click', () => {
                  state.invoice = row.getAttribute('data-inv');
                  $('#invoiceValue', page).textContent = state.invoice;
                  inst.close();
                });
              });
            }
          });
        });

        $('[data-privacy]', page).addEventListener('click', () => {
          state.privacy = !state.privacy;
          $('#privacyValue', page).textContent = state.privacy ? '已开启' : '已关闭';
          $('#privacySwitch', page).classList.toggle('on', state.privacy);
          UI.toast(state.privacy ? '已开启号码保护，骑手看不到真实号码' : '已关闭号码保护');
        });

        document.querySelector('#submitOrder').addEventListener('click', () => {
          if (!Store.activeAddress()) {
            UI.toast('先选一个收货地址');
            openAddressPicker({ onPick: () => Router.render() });
            return;
          }
          calc = Store.checkout(mid, state.couponId);
          if (calc.count === 0) { UI.toast('购物车空了'); Router.go('/shop/' + mid); return; }
          if (calc.minGap > 0) { UI.toast('还差 ¥' + GG.money(calc.minGap) + ' 起送'); return; }
          const a = Store.activeAddress();
          const notes = state.noteTags.slice();
          if (state.freeNote.trim()) notes.push(state.freeNote.trim());
          if (state.timeKey !== 'now') notes.unshift('预约 ' + state.timeLabel + ' 送达');
          const payload = {
            mid,
            items: calc.items.map((i) => Object.assign({}, i)),
            subtotal: calc.subtotal,
            pack: calc.pack,
            fee: calc.feeCharged,
            memberFree: calc.memberFree,
            reduction: calc.reduction,
            couponOff: calc.couponOff,
            couponTitle: calc.coupon ? calc.coupon.title : '',
            couponId: state.couponId,
            total: calc.total,
            kcal: calc.kcal,
            address: Object.assign({}, a),
            note: notes.join('；'),
            tableware: state.tableware,
            invoice: state.invoice,
            privacy: state.privacy,
            payMethod: state.payMethod
          };
          openPayment(payload, calc, merchant);
        });
      }
    };
  };

  /* ============================================================
     收银台
     ============================================================ */
  const FP_SVG = '<svg viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M18 49c-3-4-5-9-5-15 0-11 8-19 19-19s19 8 19 19"/>' +
    '<path d="M24 51c-2-4-4-9-4-15 0-8 5-14 13-14s13 6 13 14c0 4 0 9-1 13"/>' +
    '<path d="M32 56c-2-4-3-8-3-14 0-5 3-9 8-9 4 0 7 4 7 9 0 4 0 8-1 11"/>' +
    '<path d="M37 55c1-3 1-7 1-11 0-3-1-4-3-4"/>' +
    '<path d="M22 36c0-4 3-7 7-7"/>' +
    '</svg>';

  function amountParts(n) {
    const s = GG.money(n);
    const parts = s.split('.');
    return { major: parts[0], cents: (parts[1] || '00').padEnd(2, '0') };
  }

  function openPayment(payload, calc, merchant) {
    const root = document.getElementById('layer-root');
    const overlay = document.createElement('div');
    overlay.className = 'pay-overlay';
    root.appendChild(overlay);
    let stage = 'cashier'; // cashier | auth | password | paying | success
    let method = payload.payMethod || '微信支付';
    let pin = '';
    let paidOrder = null;
    let raf = null;

    const methodMeta = {
      '微信支付': { icon: '微', cls: 'wechat', color: '#12b76a' },
      '支付宝': { icon: '支', cls: 'alipay', color: '#2f80ed' },
      '美团月付': { icon: '月', cls: 'month', color: '#c99700' }
    };

    function closePay() {
      if (stage === 'paying' || stage === 'success') return;
      const leave = () => { overlay.remove(); };
      UI.confirm({
        title: '要放弃支付吗？',
        text: '订单还没有提交，退出后购物车会保留。',
        okText: '继续支付',
        cancelText: '放弃支付',
        onCancel: leave
      });
    }

    function startPaying() {
      stage = 'paying';
      paint();
      UI.audio.play('pay');
      const draft = Object.assign({}, payload, { payMethod: method });
      setTimeout(() => {
        paidOrder = Store.createOrder(draft);
        stage = 'success';
        paint();
        UI.audio.play('success');
        UI.vibrate([30, 50, 30]);
        setTimeout(() => {
          overlay.remove();
          Router.go('/order/' + paidOrder.id);
        }, 1450);
      }, 1500);
    }

    function fingerprintScreen() {
      return '<div class="pay-nav"><button class="nav-side" data-auth-back>' + GG.icon('back') + '</button><div class="pay-title">' + method + '</div><span style="width:34px"></span></div>' +
        '<div style="flex:1;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;padding:0 24px 80px;width:100%;box-sizing:border-box">' +
          '<div style="font-size:32px;font-weight:850;letter-spacing:-1px"><span style="font-size:17px">¥</span>' + GG.money(payload.total) + '</div>' +
          '<div style="font-size:10px;color:#b2b7bd;margin-top:5px">' + GG.esc(merchant.name) + '</div>' +
          '<div class="auth-title" style="margin-top:24px">' + method + '指纹支付</div>' +
          '<div class="auth-sub">长按下方指纹完成验证</div>' +
          '<div class="fp-wrap" id="fpWrap">' +
            '<svg class="fp-svg" viewBox="0 0 132 132"><circle class="fp-track" cx="66" cy="66" r="60"/><circle class="fp-arc" cx="66" cy="66" r="60"/></svg>' +
            '<div class="fp-inner">' + FP_SVG + '</div>' +
          '</div>' +
          '<div class="fp-hint"><b>按住</b>指纹约 1 秒</div>' +
          '<button class="fp-alt" data-to-password>使用密码支付</button>' +
        '</div>';
    }

    function passwordScreen() {
      const dots = [0, 1, 2, 3, 4, 5].map((i) => '<span class="pass-dot ' + (i < pin.length ? 'filled' : '') + '"></span>').join('');
      const keys = ['1', '2', '3', '4', '5', '6', '7', '8', '9', '', '0', 'del'];
      return '<div class="pay-nav"><button class="nav-side" data-auth-back>' + GG.icon('back') + '</button><div class="pay-title">' + method + '</div><span style="width:34px"></span></div>' +
        '<div style="flex:1;display:flex;flex-direction:column;justify-content:center;padding:0 0 7vh;width:100%;box-sizing:border-box">' +
          '<div style="text-align:center;padding:18px 20px 0">' +
            '<div style="font-size:11px;color:#8a9099">请输入支付密码</div>' +
            '<div style="font-size:29px;font-weight:800;margin-top:6px;letter-spacing:-0.5px">¥' + GG.money(payload.total) + '</div>' +
            '<div style="font-size:10px;color:#b2b7bd;margin-top:4px">' + GG.esc(merchant.name) + '</div>' +
          '</div>' +
          '<div class="pass-dots">' + dots + '</div>' +
          '<div class="keypad">' + keys.map((k) => {
            if (k === '') return '<button class="key fn" disabled></button>';
            if (k === 'del') return '<button class="key fn" data-del>' + GG.icon('close', 'icon sm') + '</button>';
            return '<button class="key" data-key="' + k + '">' + k + '</button>';
          }).join('') + '</div>' +
          '<div class="pay-pass-hint">请输入 6 位数字支付密码</div>' +
          '<div style="text-align:center;margin-top:8px"><button class="fp-alt" data-to-fingerprint>使用指纹支付</button></div>' +
        '</div>';
    }

    function cashierScreen() {
      const meta = methodMeta[method] || methodMeta['微信支付'];
      const parts = amountParts(payload.total);
      return '<div class="pay-nav"><button class="nav-side" data-close-pay>' + GG.icon('close') + '</button>' +
          '<div class="merchant-name">' + GG.esc(merchant.name) + '</div><span style="width:34px"></span></div>' +
        '<div class="pay-hero">' +
          '<div class="pay-kicker">果果食光 · 为了不吃而点</div>' +
          '<div class="pay-amount"><span class="cur">¥</span><span>' + parts.major + '</span><span class="cents">.' + parts.cents + '</span></div>' +
          '<div class="pay-merchant">订单待支付 · 共 ' + payload.items.reduce((n, i) => n + i.qty, 0) + ' 件</div>' +
        '</div>' +
        '<div class="pay-card">' +
          Object.keys(methodMeta).map((name) => {
            const m = methodMeta[name];
            return '<div class="pay-method-row ' + (method === name ? 'selected' : '') + '" data-method="' + name + '">' +
              '<span class="pay-method-icon ' + m.cls + '" style="font-size:15px;font-weight:800;color:#2b2f34">' + m.icon + '</span>' +
              '<div class="pm-main"><h4>' + name + '</h4><p>' + (name === '微信支付' ? '零钱支付 · 推荐' : name === '支付宝' ? '花呗 / 余额' : '本月吃，下月还') + '</p></div>' +
              '<span class="pm-radio"></span>' +
            '</div>';
          }).join('') +
        '</div>' +
        '<div class="pay-tip">' + GG.icon('shield', 'icon sm') + '安全支付 · 订单信息已加密</div>' +
        '<div class="pay-bottom">' +
          '<button class="btn btn-primary btn-block" data-confirm-pay>确认支付 ¥' + GG.money(payload.total) + '</button>' +
          '<div class="pay-safe">' + GG.icon('lock', 'icon sm') + '果果食光安全支付</div>' +
          '<div class="pay-drug">愿这单只留下快乐，不留下热量</div>' +
        '</div>';
    }

    function payingScreen() {
      return '<div style="flex:1;display:flex;align-items:center;justify-content:center">' +
        '<div class="paying-box"><div class="spinner"></div><p>正在支付，请稍候…</p>' +
          '<div style="font-size:9px;color:#c0c5cc;margin-top:8px">' + method + ' · ¥' + GG.money(payload.total) + '</div>' +
        '</div></div>';
    }

    function successScreen() {
      return '<div class="pay-success">' +
        '<div class="success-mark"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12.5l5 5L20 6.5"/></svg></div>' +
        '<h2>支付成功</h2>' +
        '<div class="ps-amount">' + method + ' · ¥' + GG.money(payload.total) + '</div>' +
        '<div class="ps-shop">' + GG.esc(merchant.name) + '</div>' +
        '<div class="ps-note">🐱 正在通知商家接单…</div>' +
      '</div>';
    }

    function paint() {
      if (stage === 'paying') overlay.innerHTML = payingScreen();
      else if (stage === 'success') overlay.innerHTML = successScreen();
      else if (stage === 'cashier') overlay.innerHTML = cashierScreen();
      else if (stage === 'password') overlay.innerHTML = passwordScreen();
      else overlay.innerHTML = fingerprintScreen();
      if (stage === 'auth') bindFingerprint();
    }

    function bindFingerprint() {
      const wrap = overlay.querySelector('#fpWrap');
      if (!wrap) return;
      const arc = wrap.querySelector('.fp-arc');
      let pressing = false;
      let startAt = 0;
      let done = false;
      const CIRC = 377;

      function finish() {
        if (done) return;
        done = true;
        pressing = false;
        cancelAnimationFrame(raf);
        wrap.classList.remove('pressing');
        wrap.classList.add('done');
        arc.style.strokeDashoffset = '0';
        UI.vibrate(20);
        UI.audio.play('ding');
        setTimeout(startPaying, 260);
      }

      function tick() {
        if (!pressing) return;
        const p = GG.clamp((performance.now() - startAt) / 1050, 0, 1);
        arc.style.strokeDashoffset = String(CIRC * (1 - p));
        if (p >= 1) { finish(); return; }
        raf = requestAnimationFrame(tick);
      }

      function cancelPress() {
        if (!pressing || done) return;
        pressing = false;
        cancelAnimationFrame(raf);
        wrap.classList.remove('pressing');
        arc.style.strokeDashoffset = String(CIRC);
        UI.toast('再按住久一点点');
      }

      wrap.addEventListener('pointerdown', (e) => {
        e.preventDefault();
        if (done || pressing) return;
        pressing = true;
        startAt = performance.now();
        wrap.classList.add('pressing');
        UI.audio.play('tap');
        const up = () => {
          document.removeEventListener('pointerup', up);
          cancelPress();
        };
        document.addEventListener('pointerup', up, { once: true });
        tick();
      });
      wrap.addEventListener('pointercancel', cancelPress);
      wrap.addEventListener('pointerleave', cancelPress);
    }

    overlay.addEventListener('click', (e) => {
      if (e.target.closest('[data-close-pay]')) { closePay(); return; }
      const methodRow = e.target.closest('[data-method]');
      if (methodRow) {
        method = methodRow.getAttribute('data-method');
        paint();
        return;
      }
      if (e.target.closest('[data-confirm-pay]')) {
        stage = 'auth';
        pin = '';
        paint();
        return;
      }
      if (e.target.closest('[data-auth-back]')) {
        stage = 'cashier';
        paint();
        return;
      }
      if (e.target.closest('[data-to-password]')) {
        stage = 'password';
        pin = '';
        paint();
        return;
      }
      if (e.target.closest('[data-to-fingerprint]')) {
        stage = 'auth';
        paint();
        return;
      }
      const key = e.target.closest('[data-key]');
      if (key && stage === 'password') {
        if (pin.length >= 6) return;
        pin += key.getAttribute('data-key');
        UI.audio.play('tap');
        UI.vibrate(4);
        paint();
        if (pin.length === 6) {
          setTimeout(() => { if (stage === 'password') startPaying(); }, 260);
        }
        return;
      }
      if (e.target.closest('[data-del]') && stage === 'password') {
        pin = pin.slice(0, -1);
        paint();
      }
    });

    paint();
    return overlay;
  }

  window.openPayment = openPayment;
})();
