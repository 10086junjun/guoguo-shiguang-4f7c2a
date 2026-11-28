/* ============================================================
   果果食光 · 订单跟踪 / 送达仪式
   ============================================================ */
(function () {
  const GG = window.GG;
  const $ = GG.$;
  const $$ = GG.$$;

  function fmtDistance(km) {
    if (km >= 1) return km.toFixed(1) + 'km';
    return Math.max(0, Math.round(km * 1000)) + 'm';
  }

  function timeForMark(order, mark) {
    return new Date(order.startAt + (mark - (order.boost || 0)) / (order.speed || 1) * 1000).getTime();
  }

  function stateTitle(idx) {
    return ['等待商家接单', '商家已接单', '商家出餐完成', '骑手已取餐', '骑手配送中', '已送达'][idx] || '';
  }

  function stateDesc(idx, ph) {
    if (idx === 0) return '已通知商家，正在等待确认';
    if (idx === 1) return '商家正在备餐，预计 ' + Math.max(1, Math.ceil((ph.marks[2] - ph.elapsed) / 60)) + ' 分钟出餐';
    if (idx === 2) return '餐已打包，骑手正在赶往商家';
    if (idx === 3) return '骑手已取餐，正在赶来';
    if (idx === 4) return '骑手距您 ' + fmtDistance(ph.distanceKm) + '，请留意来电';
    return '餐已放至取餐点，请及时取餐';
  }

  /* ---------- 页面 ---------- */
  Pages.order = function (route) {
    const order = Store.order(route.parts[1]);
    if (!order) {
      return {
        html: '<div class="page">' + UI.subpageNav('订单跟踪') + UI.empty('🛵', '订单不存在', '可能已经被清理了，回首页再点一单吧。',
          '<button class="btn btn-primary" data-go="/home">回首页</button>') + '</div>',
        bind: function () {}
      };
    }

    const merchant = Store.merchant(order.mid) || {
      name: order.shopName, branch: order.shopBranch, emojis: [order.shopEmoji], art: ['#ffe0b2', '#ffb74d']
    };
    let phase = Store.orderPhase(order);
    if (phase.arrived && !order.settled) Store.settleOrder(order);

    const totalQty = order.items.reduce((n, i) => n + i.qty, 0);
    const addr = order.address || {};
    const timelineHTML = Store.orderStages().map((s, i) => {
      const done = i < phase.idx;
      const current = i === phase.idx;
      return '<div class="tl-item ' + (done ? 'done' : '') + ' ' + (current ? 'current' : '') + '" data-tl="' + i + '">' +
        '<span class="tl-dot"></span>' +
        '<div class="tl-main"><div class="tl-title">' + s.title + '</div>' +
          '<div class="tl-desc">' + s.desc + '</div></div>' +
        '<span class="tl-time">' + GG.clock(timeForMark(order, phase.marks[i])) + '</span>' +
      '</div>';
    }).join('');

    const html =
      '<div class="page order-page" data-oid="' + order.id + '">' +
        '<div class="order-topbar">' +
          '<button class="nav-side" type="button" data-back style="width:34px;height:34px;display:grid;place-items:center">' + GG.icon('back') + '</button>' +
          '<span class="ot-title">订单跟踪</span>' +
          '<button class="boost-chip" type="button" data-boost>⏩ 加速</button>' +
        '</div>' +

        '<section class="order-status-card ' + (phase.arrived ? 'done' : '') + '" id="statusCard">' +
          '<div class="os-top">' +
            '<div class="grow">' +
              '<div class="os-title" id="statusTitle">' + stateTitle(phase.idx) + '</div>' +
              '<div class="os-sub" id="statusDesc">' + stateDesc(phase.idx, phase) + '</div>' +
            '</div>' +
            '<div class="os-count"><div class="time" id="countdown">' + (phase.arrived ? '完成' : GG.mmss(phase.remaining)) + '</div>' +
              '<div class="label" id="countLabel">' + (phase.arrived ? '已送达' : '配送倒计时') + '</div></div>' +
          '</div>' +
          '<div class="os-eta"><span class="eta-pill" id="etaPill">' + (phase.arrived ? '已送达 · ' + GG.clock(Date.now()) : '预计 ' + order.eta + ' 分钟送达') + '</span>' +
            '<span id="etaNote">' + (phase.arrived ? '辛苦了，记得取餐' : '骑手正在赶来') + '</span></div>' +
          '<div class="stage-dots" id="stageDots">' +
            [0, 1, 2, 3, 4].map((i) => '<span class="stage-dot ' + (phase.idx > i + 1 ? 'done' : phase.idx === i + 1 ? 'live' : '') + '"></span>').join('') +
          '</div>' +
        '</section>' +

        '<div class="arrived-banner" id="arrivedBanner" style="' + (phase.arrived ? '' : 'display:none') + '">' +
          '<span class="ab-emoji">🎉</span><div class="ab-main"><h4>外卖已送达</h4><p>放在门口了，闻一闻就好，别吃。</p></div>' +
          '<button class="btn btn-primary" type="button" data-show-ritual>查看结算</button>' +
        '</div>' +

        '<section class="map-card">' +
          '<div class="map-head"><h3>骑手位置</h3><span class="map-tag" id="mapTag">' + (phase.arrived ? '已送达' : '实时更新') + '</span></div>' +
          '<div class="map-stage">' +
            '<svg class="map-svg" viewBox="0 0 360 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">' +
              '<rect width="360" height="200" fill="#eef4ec"/>' +
              '<rect class="map-park" x="10" y="10" width="94" height="55" rx="7"/>' +
              '<rect class="map-block" x="128" y="10" width="76" height="40" rx="5"/>' +
              '<rect class="map-block deep" x="246" y="10" width="104" height="34" rx="5"/>' +
              '<rect class="map-block" x="10" y="96" width="76" height="46" rx="5"/>' +
              '<rect class="map-building" x="130" y="98" width="72" height="42" rx="4"/>' +
              '<rect class="map-block deep" x="246" y="92" width="104" height="48" rx="5"/>' +
              '<rect class="map-water" x="12" y="178" width="330" height="20" rx="8"/>' +
              '<path class="map-road" d="M0 80 H360"/>' +
              '<path class="map-road slim" d="M110 0 V200"/>' +
              '<path class="map-road slim" d="M234 0 V200"/>' +
              '<path class="map-road" d="M0 162 H360"/>' +
              '<path class="map-road edge" d="M0 80 H360"/>' +
              '<text class="map-street-label" x="16" y="74">中街</text>' +
              '<text class="map-street-label" x="250" y="74">大悦城</text>' +
              '<text class="map-street-label" x="118" y="155">小西路</text>' +
              '<text class="map-street-label" x="238" y="53">朝阳街</text>' +
              '<circle cx="42" cy="31" r="7" fill="#a9d39a"/><circle cx="72" cy="42" r="5" fill="#a9d39a"/><circle cx="30" cy="52" r="4" fill="#a9d39a"/>' +
              '<path id="routePath" class="map-route" d="M52 162 L110 162 L110 80 L234 80 L234 34 L316 34"/>' +
              '<g transform="translate(52,162)">' +
                '<circle class="map-pin-circle" r="12"/>' +
                '<text text-anchor="middle" y="4" font-size="11">🏪</text>' +
                '<text class="map-pin-label" text-anchor="middle" y="-17">商家</text>' +
              '</g>' +
              '<g transform="translate(316,34)">' +
                '<circle class="map-pin-circle" r="12"/>' +
                '<text text-anchor="middle" y="4" font-size="11">🏠</text>' +
                '<text class="map-pin-label" text-anchor="middle" y="-17">家</text>' +
              '</g>' +
              '<g id="riderMarker" class="rider-marker" style="transform:translate(52px,162px)">' +
                '<circle class="rider-halo" r="13" cx="0" cy="0" style="transform-box:fill-box;transform-origin:center"/>' +
                '<circle class="rider-core" r="8.5" cx="0" cy="0"/>' +
                '<text class="rider-emoji" text-anchor="middle" y="3.5">🛵</text>' +
              '</g>' +
            '</svg>' +
            '<div class="map-eta">距您 <b id="mapDist">' + fmtDistance(phase.distanceKm) + '</b>' +
              '<span class="dist" id="mapState">' + (phase.arrived ? '已送达' : phase.idx >= 4 ? '配送中' : '取餐中') + '</span></div>' +
            '<div class="map-rider-tag">🛵 ' + GG.esc(order.rider ? order.rider.name : '骑手') + '</div>' +
          '</div>' +
        '</section>' +

        '<section class="rider-card">' +
          '<div class="rider-avatar">' + (order.rider ? order.rider.emoji : '🧑') + '<span class="verified">✓</span></div>' +
          '<div class="rider-main"><h4>' + (order.rider ? order.rider.name : '骑手') + ' <span class="tag tag-yellow">' + (order.rider ? order.rider.tag : '骑手') + '</span></h4>' +
            '<p id="riderStatus">已安全配送 ' + (order.rider ? order.rider.orders : 3000) + ' 单 · 正在赶来</p></div>' +
          '<div class="rider-actions">' +
            '<button class="rider-act primary" type="button" data-call aria-label="联系骑手">' + GG.icon('phone') + '</button>' +
            '<button class="rider-act" type="button" data-msg-rider aria-label="发消息">' + GG.icon('message') + '</button>' +
            '<button class="rider-act" type="button" data-tip-rider aria-label="打赏骑手">' + GG.icon('gift') + '</button>' +
          '</div>' +
        '</section>' +

        '<section class="timeline-card">' +
          '<div class="tc-head"><h3>订单进度</h3><span class="order-time">下单 ' + GG.clock(order.createdAt || order.startAt) + '</span></div>' +
          '<div class="timeline" id="timeline">' + timelineHTML + '</div>' +
        '</section>' +

        '<section class="order-card">' +
          '<div class="oc-head">' +
            UI.shopArt(merchant, { fs: '15px' }) +
            '<h4>' + GG.esc(order.shopName) + '</h4>' +
            '<button class="oc-more" type="button" data-go="/shop/' + order.mid + '">进店 ›</button>' +
          '</div>' +
          '<div class="oc-goods">' + order.items.map((i) =>
            '<div><span class="qty">x' + i.qty + '</span> ' + GG.esc(i.name) + (i.specText ? '<span style="color:#b2b7bd;font-size:9.5px"> · ' + GG.esc(i.specText) + '</span>' : '') + '</div>'
          ).join('') + '</div>' +
          '<div class="oc-divider"></div>' +
          '<div class="oc-row"><span>收货地址</span><span class="v">' + GG.esc(Store.addressLine(addr)) + '</span></div>' +
          '<div class="oc-row"><span>收货人</span><span class="v">' + GG.esc(addr.name || '') + ' ' + '· ' + (addr.gender || '') + '</span></div>' +
          (order.note ? '<div class="oc-row"><span>备注</span><span class="v">' + GG.esc(order.note) + '</span></div>' : '') +
          '<div class="oc-row"><span>餐具</span><span class="v">' + GG.esc(order.tableware || '无需餐具') + '</span></div>' +
          '<div class="oc-row"><span>号码保护</span><span class="v">' + (order.privacy === false ? '已关闭' : '已开启') + '</span></div>' +
          '<div class="oc-row"><span>支付方式</span><span class="v">' + GG.esc(order.payMethod || '微信支付') + '</span></div>' +
          '<div class="oc-row"><span>发票</span><span class="v">' + GG.esc(order.invoice || '不需要') + '</span></div>' +
          (order.memberFree ? '<div class="oc-row"><span>果果会员</span><span class="v" style="color:#c9a227">免配送费 ¥' + GG.money(order.memberFree) + '</span></div>' : '') +
          '<div class="oc-row"><span>订单编号</span><span class="v">' + order.id + ' <button type="button" data-copy="' + order.id + '" style="display:inline-flex;vertical-align:-3px;margin-left:2px;color:#b2b7bd">' + GG.icon('copy', 'icon sm') + '</button></span></div>' +
          '<div class="oc-total">共 ' + totalQty + ' 件，实付 <span class="price"><i class="yen">¥</i>' + GG.money(order.total) + '</span></div>' +
        '</section>' +

        '<div class="order-actions" id="activeActions" style="' + (phase.arrived ? 'display:none' : '') + '">' +
          '<button class="btn btn-outline" type="button" data-contact-shop>联系商家</button>' +
          '<button class="btn btn-primary" type="button" data-urge>催一催</button>' +
        '</div>' +
        '<div class="order-actions" id="arrivedActions" style="' + (phase.arrived ? '' : 'display:none') + '">' +
          '<button class="btn btn-primary" type="button" data-reorder>再来一单</button>' +
          '<button class="btn btn-outline" type="button" data-review>' + (order.review ? '已评价' : '评价一下') + '</button>' +
          '<button class="btn btn-ghost" type="button" data-show-ritual>结算</button>' +
        '</div>' +
        '<div class="order-help">' +
          '<span data-contact-shop>' + GG.icon('message', 'icon sm') + '联系商家</span>' +
          '<span data-rider-chat>' + GG.icon('phone', 'icon sm') + '联系骑手</span>' +
          '<span data-share-order>' + GG.icon('share', 'icon sm') + '分享订单</span>' +
          '<span data-kefu>' + GG.icon('shield', 'icon sm') + '客服</span>' +
        '</div>' +
      '</div>';

    return {
      html,
      bind: function () {
        const page = $('.order-page');
        const view = document.getElementById('view');
        const layer = document.getElementById('layer-root');
        let ritualEl = null;
        let ritualOpened = false;
        let reviewSheet = null;

        const countdownEl = $('#countdown', page);
        const countLabel = $('#countLabel', page);
        const statusTitle = $('#statusTitle', page);
        const statusDesc = $('#statusDesc', page);
        const statusCard = $('#statusCard', page);
        const etaPill = $('#etaPill', page);
        const etaNote = $('#etaNote', page);
        const mapDist = $('#mapDist', page);
        const mapState = $('#mapState', page);
        const mapTag = $('#mapTag', page);
        const riderStatus = $('#riderStatus', page);
        const arrivedBanner = $('#arrivedBanner', page);
        const activeActions = $('#activeActions', page);
        const arrivedActions = $('#arrivedActions', page);
        const timeline = $('#timeline', page);
        const boostChip = $('[data-boost]', page);
        const riderMarker = $('#riderMarker', page);
        const routePath = $('#routePath', page);
        const pathLen = routePath ? routePath.getTotalLength() : 0;

        function setRider(progress) {
          if (!routePath || !riderMarker || !pathLen) return;
          const pt = routePath.getPointAtLength(pathLen * GG.clamp(progress, 0, 1));
          riderMarker.style.transform = 'translate(' + pt.x + 'px,' + pt.y + 'px)';
        }
        setRider(phase.progress);

        function syncTimeline(ph) {
          $$('.tl-item', timeline).forEach((el, i) => {
            el.classList.toggle('done', i < ph.idx || ph.idx === 5);
            el.classList.toggle('current', i === ph.idx && ph.idx < 5);
            if (i === ph.idx && ph.idx < 5) el.classList.add('just');
            else el.classList.remove('just');
          });
        }

        function syncArrived() {
          if (!arrivedBanner) return;
          arrivedBanner.style.display = '';
          activeActions.style.display = 'none';
          arrivedActions.style.display = 'flex';
          statusCard.classList.add('done');
          statusTitle.textContent = '已送达';
          statusDesc.textContent = '餐已放至取餐点，请及时取餐';
          mapTag.textContent = '已送达';
          countLabel.textContent = '已送达';
          countdownEl.textContent = '完成';
          etaPill.textContent = '已送达 · ' + GG.clock(Date.now());
          etaNote.textContent = '辛苦了，记得取餐';
          boostChip.style.display = 'none';
          mapState.textContent = '已送达';
          mapDist.textContent = '0m';
          riderStatus.textContent = '订单已完成 · 谢谢你的自律' + (order.tip ? ' · 已打赏 ¥' + GG.money(order.tip) : '');
          $$('.stage-dot', page).forEach((d) => { d.classList.add('done'); d.classList.remove('live'); });
          $$('.tl-item', timeline).forEach((el) => el.classList.add('done'));
          setRider(1);
        }

        function update(now) {
          const ph = Store.orderPhase(order, now);
          phase = ph;
          if (ph.arrived) {
            if (!order.settled) {
              const newAch = Store.settleOrder(order);
              if (newAch && window.showAchievement) setTimeout(() => window.showAchievement(newAch), 800);
            }
            syncArrived();
            if (!order.ritualShown && !ritualOpened) {
              ritualOpened = true;
              setTimeout(() => openRitual(), 700);
            }
            return;
          }
          countdownEl.textContent = GG.mmss(ph.remaining);
          statusTitle.textContent = stateTitle(ph.idx);
          statusDesc.textContent = stateDesc(ph.idx, ph);
          etaPill.textContent = '预计 ' + Math.max(1, Math.ceil(ph.remaining / 60)) + ' 分钟送达';
          etaNote.textContent = (order.speed || 1) > 1
            ? '请保持电话畅通'
            : '预计 ' + GG.clock(timeForMark(order, order.eta * 60)) + ' 送达';
          const dist = fmtDistance(ph.distanceKm);
          mapDist.textContent = dist;
          mapState.textContent = ph.idx >= 4 ? '配送中' : ph.idx >= 3 ? '已取餐' : '取餐中';
          mapTag.textContent = ph.idx >= 4 ? '实时更新' : '骑手前往商家';
          riderStatus.textContent = '已安全配送 ' + (order.rider ? order.rider.orders : 3000) + ' 单 · ' +
            (ph.idx >= 4 ? '正在配送，距您 ' + dist : ph.idx >= 3 ? '已取餐，正在赶来' : '正在前往商家') +
            (order.tip ? ' · 已打赏 ¥' + GG.money(order.tip) : '');
          $$('.stage-dot', page).forEach((d, i) => {
            d.classList.toggle('done', ph.idx > i + 1);
            d.classList.toggle('live', ph.idx === i + 1);
          });
          syncTimeline(ph);
          if (ph.idx >= 4) setRider(ph.progress);
          else setRider(0);
        }

        update(Date.now());
        const timer = setInterval(() => update(Date.now()), 1000);
        Cleanup.add(() => clearInterval(timer));

        /* ---------- 交互 ---------- */
        page.addEventListener('click', (e) => {
          if (e.target.closest('[data-boost]')) {
            Store.boostOrder(order.id, 300);
            UI.toast('已加速 5 分钟', 'ok');
            UI.vibrate(10);
            update(Date.now());
            return;
          }
          if (e.target.closest('[data-show-ritual]')) {
            openRitual();
            return;
          }
          if (e.target.closest('[data-urge]')) {
            UI.toast('已帮您催单：商家说马上就好');
            UI.audio.play('ding');
            return;
          }
          if (e.target.closest('[data-contact-shop]')) {
            UI.toast('正在联系商家');
            return;
          }
          if (e.target.closest('[data-call]')) {
            if (order.rider && order.rider.phone) window.location.href = 'tel:' + order.rider.phone;
            else UI.toast('正在呼叫骑手');
            return;
          }
          if (e.target.closest('[data-rider-chat]')) {
            riderChat();
            return;
          }
          if (e.target.closest('[data-msg-rider]')) {
            riderChat();
            return;
          }
          if (e.target.closest('[data-tip-rider]')) {
            tipRider();
            return;
          }
          if (e.target.closest('[data-share-order]')) {
            const txt = '我在果果食光点了「' + order.shopName + '」，一共 ¥' + GG.money(order.total) +
              '、' + order.kcal + ' kcal。我一口没吃，热量留给想象。';
            if (navigator.share) {
              navigator.share({ title: '果果食光 · 点得到，吃不到', text: txt }).catch(() => {});
            } else {
              UI.copy(txt);
            }
            return;
          }
          if (e.target.closest('[data-kefu]')) {
            UI.toast('客服小果：这单没有真的扣钱，放心');
            return;
          }
          const copy = e.target.closest('[data-copy]');
          if (copy) {
            UI.copy(copy.getAttribute('data-copy'));
            return;
          }
          if (e.target.closest('[data-reorder]')) {
            reorder();
            return;
          }
          if (e.target.closest('[data-review]')) {
            openReview();
          }
        });

        /* 骑手聊天 */
        function riderChat() {
          const phrases = ['师傅，放门口就行', '辛苦了，不着急', '到楼下了给我打电话'];
          const body = '<div style="font-size:11px;color:#9aa0a6;text-align:center;margin-bottom:12px">' +
            (order.rider ? order.rider.name : '骑手') + ' · 在线</div>' +
            '<div style="display:flex;flex-direction:column;gap:8px">' +
              '<div style="align-self:flex-start;max-width:80%;background:#f4f5f7;border-radius:12px 12px 12px 3px;padding:8px 10px;font-size:11.5px;color:#4b4f56">您好，餐已取到，马上给您送过去～</div>' +
            '</div>' +
            '<div class="note-chips" style="margin-top:14px">' + phrases.map((p) =>
              '<button class="note-chip" type="button" data-phrase="' + p + '">' + p + '</button>'
            ).join('') + '</div>';
          const inst = UI.sheet({
            title: '联系骑手', body,
            onMount: function (inst) {
              inst.body.querySelectorAll('[data-phrase]').forEach((b) => {
                b.addEventListener('click', () => {
                  const t = b.getAttribute('data-phrase');
                  inst.close();
                  UI.toast('已发送：' + t);
                  setTimeout(() => UI.toast('骑手：好嘞，您放心～'), 900);
                });
              });
            }
          });
        }

        /* 打赏骑手 */
        function tipRider() {
          const amounts = [1, 2, 5];
          const body = '<div class="option-list">' +
            amounts.map((a) =>
              '<div class="option-row" data-tip-amount="' + a + '">' +
                '<div class="or-main"><div>打赏 ¥' + a + '</div><div class="or-sub">' +
                  (a === 1 ? '一瓶水的心意' : a === 2 ? '一袋小零食的心意' : '一顿早饭的心意') +
                '</div></div><span class="or-right">¥' + a + '</span>' +
              '</div>'
            ).join('') +
            '<div class="option-row" data-tip-amount="0"><div class="or-main"><div>这次就不打赏了</div><div class="or-sub">心意到了就行</div></div><span class="radio"></span></div>' +
          '</div>' +
          '<div class="address-tip">打赏会记在这单里</div>';
          const inst = UI.sheet({
            title: '给骑手一点心意',
            sub: (order.rider ? order.rider.name : '骑手') + ' · 已安全配送 ' + (order.rider ? order.rider.orders : 3000) + ' 单',
            body,
            onMount: function (inst) {
              inst.body.querySelectorAll('[data-tip-amount]').forEach((row) => {
                row.addEventListener('click', () => {
                  const a = Number(row.getAttribute('data-tip-amount'));
                  inst.close();
                  if (!a) { UI.toast('心意收到了，骑手会感谢你的'); return; }
                  Store.tipRider(order.id, a);
                  UI.audio.play('ding');
                  UI.vibrate(10);
                  UI.toast('已打赏 ' + (order.rider ? order.rider.name : '骑手') + ' ¥' + a, 'ok');
                  if (phase.arrived) syncArrived();
                  else update(Date.now());
                });
              });
            }
          });
        }

        /* 再来一单 */
        function reorder() {
          const m = Store.merchant(order.mid);
          if (!m) { Router.go('/home'); return; }
          const items = order.items.map((i, idx) => Object.assign({}, i, {
            key: [order.mid, i.dishId, i.specText || '', idx].join('|')
          }));
          Store.state.cart = { mid: order.mid, items };
          Store.save();
          Router.go('/shop/' + order.mid);
          setTimeout(() => UI.toast('上次的菜已经加回购物车'), 260);
        }

        /* 评价 */
        function openReview() {
          if (order.review) {
            UI.alert('已经评过啦', '你给这家店打了 ' + order.review.stars + ' 星，谢谢你的温柔。', '💛');
            return;
          }
          let stars = 5;
          let tags = [];
          const body =
            '<div style="text-align:center;padding:4px 0 12px">' +
              '<div id="reviewStars" style="font-size:30px;letter-spacing:6px;color:#ffb400;cursor:pointer">' +
                [1, 2, 3, 4, 5].map((n) => '<span data-star="' + n + '" style="color:' + (n <= stars ? '#ffb400' : '#e5e7eb') + '">★</span>').join('') +
              '</div>' +
              '<div style="font-size:10px;color:#b2b7bd;margin-top:4px" id="reviewStarsText">非常满意</div>' +
            '</div>' +
            '<div class="note-chips" id="reviewTags">' +
              ['味道没得说', '分量很足', '包装很好', '送得很快', '看着就开心'].map((t) =>
                '<button class="note-chip" type="button" data-rtag="' + t + '">' + t + '</button>'
              ).join('') +
            '</div>' +
            '<div class="field" style="margin-top:12px"><textarea class="textarea" id="reviewText" maxlength="80" placeholder="说点什么吧，反正也没真的吃（选填）"></textarea></div>';
          const inst = UI.sheet({
            title: '评价这一单',
            sub: '你的评价会留在这家店的记忆里',
            body,
            footer: '<button class="btn btn-primary btn-block" id="reviewSubmit">提交评价</button>',
            onMount: function (inst) {
              const starEls = $$('#reviewStars [data-star]', inst.sheet);
              const txt = $('#reviewStarsText', inst.sheet);
              starEls.forEach((el) => {
                el.addEventListener('click', () => {
                  stars = Number(el.getAttribute('data-star'));
                  starEls.forEach((s) => {
                    s.style.color = Number(s.getAttribute('data-star')) <= stars ? '#ffb400' : '#e5e7eb';
                  });
                  txt.textContent = ['', '不太满意', '一般般', '还不错', '很满意', '非常满意'][stars];
                });
              });
              $$('#reviewTags [data-rtag]', inst.sheet).forEach((b) => {
                b.addEventListener('click', () => {
                  const t = b.getAttribute('data-rtag');
                  const at = tags.indexOf(t);
                  if (at >= 0) tags.splice(at, 1);
                  else tags.push(t);
                  b.classList.toggle('on');
                });
              });
              $('#reviewSubmit', inst.sheet).addEventListener('click', () => {
                Store.setReview(order.id, {
                  stars, tags,
                  text: $('#reviewText', inst.sheet).value.trim(),
                  at: Date.now()
                });
                inst.close();
                const btn = $('[data-review]', page);
                if (btn) btn.textContent = '已评价';
                UI.toast('评价已提交', 'ok');
                UI.audio.play('success');
              });
            }
          });
          reviewSheet = inst;
        }

        /* ---------- 送达仪式 ---------- */
        function openRitual() {
          if (ritualEl) return;
          Store.settleOrder(order);
          Store.markRitualShown(order.id);
          const eq = Store.kcalEquivalents(order.kcal);
          const partner = Store.state.profile.partner;
          const quote = window.QUOTES[window.hashStr(order.id) % window.QUOTES.length];
          const runText = GG.durationText(eq.runMin);
          const mood = order.mood || '';
          const will = Store.willLevel();

          ritualEl = document.createElement('div');
          ritualEl.className = 'ritual-overlay';
          ritualEl.innerHTML =
            '<div class="confetti" id="ritualConfetti"></div>' +
            '<button class="ritual-close" type="button" data-close-ritual aria-label="关闭">' + GG.icon('close', 'icon sm') + '</button>' +
            '<div class="ritual-inner">' +
              '<div class="ritual-kicker">DELIVERY ARRIVED</div>' +
              '<h1 class="ritual-title">餐到了，但你没吃<small>这一单，你又赢了自己一次。</small></h1>' +
              '<div class="ritual-dish">' +
                '<div class="steam"><i></i><i></i><i></i></div>' +
                '<div class="ritual-plate">' + (order.items[0] ? order.items[0].emoji : order.shopEmoji || '🍱') + '</div>' +
              '</div>' +
              '<div class="ritual-arrived-tip">已放至 <b>' + GG.esc(addr.detail || '取餐点') + '</b> · 骑手 ' + (order.rider ? order.rider.name : '师傅') + '</div>' +

              '<div class="ritual-stats">' +
                '<div class="rs-label">本单热量 · 你一口没吃</div>' +
                '<div class="rs-kcal"><span class="num" id="ritualKcal">0</span><span class="unit">kcal</span></div>' +
                '<div class="rs-equal">≈ 慢跑 <b>' + runText + '</b>，或者快走 <b>' + eq.walkMin + ' 分钟</b></div>' +
                '<div class="rs-compare">' +
                  '<span><b>' + eq.rice + '</b>碗米饭</span>' +
                  '<span><b>' + eq.milkTea + '</b>杯奶茶</span>' +
                  '<span><b>' + eq.runMin + '</b>分钟慢跑</span>' +
                '</div>' +
                '<div class="rs-saved">' +
                  '<div><div class="label">这一单，你省下了</div><div class="value"><span class="yen">¥</span>' + GG.money(order.total) + '</div>' +
                    '<div class="tip">已自动记入自律账本 · 意志力 +25</div></div>' +
                  '<div style="font-size:32px">🐱</div>' +
                '</div>' +
              '</div>' +

              '<div class="ritual-quote">“' + quote + '”</div>' +
              (partner ? '<div style="text-align:center;font-size:10px;color:#b09b72;margin-top:2px">这份自律，也给 ' + GG.esc(partner) + ' 留了一份。</div>' : '') +

              '<div class="ritual-mood"><p>现在的心情是？</p><div class="mood-row">' +
                [['馋', '😋 还是很馋'], ['淡定', '😐 还行吧'], ['爽', '😌 很爽']].map((m) =>
                  '<button class="mood-btn ' + (mood === m[0] ? 'on' : '') + '" type="button" data-mood="' + m[0] + '">' + m[1] + '</button>'
                ).join('') +
              '</div></div>' +

              '<div class="ritual-actions">' +
                '<button class="btn btn-primary" type="button" data-go-ledger>记入账本 · 看看今天省了多少</button>' +
                '<div class="ritual-sub-actions">' +
                  '<button class="btn btn-ghost" type="button" data-poster>生成打卡海报</button>' +
                  '<button class="btn btn-ghost" type="button" data-cloud-bite>云吃一口（0 kcal）</button>' +
                '</div>' +
              '</div>' +
              '<div class="ritual-foot">这份外卖不会真的送达，但自律是真的<br>你还有 ' + will.wp + ' 点意志力 · ' + will.cur.name + '</div>' +
            '</div>';

          layer.appendChild(ritualEl);
          UI.confetti($('#ritualConfetti', ritualEl), 34);
          UI.audio.play('success');
          UI.vibrate([20, 60, 20]);

          const kcalEl = $('#ritualKcal', ritualEl);
          const target = order.kcal || 0;
          const start = performance.now();
          const tick = () => {
            if (!ritualEl) return;
            const p = GG.clamp((performance.now() - start) / 900, 0, 1);
            kcalEl.textContent = String(Math.round(target * (1 - Math.pow(1 - p, 3))));
            if (p < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);

          ritualEl.addEventListener('click', (e) => {
            if (e.target.closest('[data-close-ritual]')) {
              closeRitual();
              return;
            }
            const moodBtn = e.target.closest('[data-mood]');
            if (moodBtn) {
              const m = moodBtn.getAttribute('data-mood');
              Store.setMood(order.id, m);
              $$('.mood-btn', ritualEl).forEach((b) => b.classList.toggle('on', b === moodBtn));
              UI.toast('已记下现在的心情');
              return;
            }
            if (e.target.closest('[data-cloud-bite]')) {
              const newAch = Store.cloudBite(order.id);
              const fly = document.createElement('span');
              fly.className = 'cloud-bite';
              fly.textContent = '0 kcal · 真香';
              fly.style.left = (35 + Math.random() * 30) + '%';
              ritualEl.appendChild(fly);
              setTimeout(() => fly.remove(), 1200);
              UI.toast('闻过了，就等于吃过了（意志力 +2）', 'ok');
              UI.audio.play('ding');
              if (newAch && window.showAchievement) window.showAchievement(newAch);
              return;
            }
            if (e.target.closest('[data-poster]')) {
              if (window.openPoster) window.openPoster(order);
              else UI.toast('海报功能加载中');
              return;
            }
            if (e.target.closest('[data-go-ledger]')) {
              closeRitual();
              Router.go('/ledger');
            }
          });
        }

        function closeRitual() {
          if (!ritualEl) return;
          ritualEl.remove();
          ritualEl = null;
          syncArrived();
        }
      }
    };
  };
})();
