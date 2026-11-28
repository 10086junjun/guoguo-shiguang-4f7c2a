/* ============================================================
   果果食光 · 自律账本 / 勋章 / 打卡海报
   ============================================================ */
(function () {
  const GG = window.GG;
  const $ = GG.$;
  const $$ = GG.$$;

  const MOOD_EMOJI = { '馋': '😋', '淡定': '😐', '爽': '😌' };

  function dayLabel(key) {
    const today = GG.todayKey();
    if (key === today) return '今天';
    const y = new Date();
    y.setDate(y.getDate() - 1);
    if (key === GG.todayKey(y.getTime())) return '昨天';
    const d = new Date(key + 'T00:00:00');
    return (d.getMonth() + 1) + '月' + d.getDate() + '日 · 周' + ['日', '一', '二', '三', '四', '五', '六'][d.getDay()];
  }

  function shopFor(entry) {
    return Store.merchant(entry.mid) || {
      id: entry.mid, name: entry.shopName, branch: '', emojis: [entry.shopEmoji || '🍱'],
      art: GG.pickColors(entry.mid)
    };
  }

  /* ---------- 勋章提示 ---------- */
  window.showAchievement = function (list) {
    if (!list || !list.length) return;
    const layer = document.getElementById('layer-root');
    list.forEach((a, i) => {
      setTimeout(() => {
        const el = document.createElement('div');
        el.className = 'ach-toast';
        el.innerHTML = '<div class="at-icon">' + a.icon + '</div>' +
          '<div class="at-title">解锁勋章 · ' + a.name + '</div>' +
          '<div class="at-desc">' + a.desc + '</div>';
        layer.appendChild(el);
        UI.audio.play('ding');
        setTimeout(() => {
          el.style.transition = 'opacity .3s';
          el.style.opacity = '0';
          setTimeout(() => el.remove(), 320);
        }, 2800);
      }, i * 900);
    });
  };

  /* ---------- 海报 ---------- */
  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + w, y, x + w, y + h, r);
    ctx.arcTo(x + w, y + h, x, y + h, r);
    ctx.arcTo(x, y + h, x, y, r);
    ctx.arcTo(x, y, x + w, y, r);
    ctx.closePath();
  }

  function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
    let line = '';
    let ly = y;
    for (let i = 0; i < text.length; i++) {
      const test = line + text[i];
      if (ctx.measureText(test).width > maxWidth && line) {
        ctx.fillText(line, x, ly);
        line = text[i];
        ly += lineHeight;
      } else {
        line = test;
      }
    }
    if (line) ctx.fillText(line, x, ly);
    return ly;
  }

  window.openPoster = function (order) {
    if (!order) {
      UI.toast('先完成一单，再来生成海报');
      return;
    }
    const layer = document.getElementById('layer-root');
    const dpr = 2;
    const W = 720, H = 1000;
    const canvas = document.createElement('canvas');
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);

    /* 背景 */
    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#fff8e1');
    bg.addColorStop(0.55, '#ffe9a3');
    bg.addColorStop(1, '#ffd23f');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    /* 装饰 */
    ctx.save();
    ctx.globalAlpha = 0.16;
    ctx.font = '76px "Apple Color Emoji","Noto Color Emoji","Segoe UI Emoji",sans-serif';
    ctx.fillText('🍜', 30, 130);
    ctx.fillText('🧋', 590, 90);
    ctx.fillText('🍡', 600, 950);
    ctx.fillText('🥟', 40, 920);
    ctx.restore();
    ctx.fillStyle = 'rgba(255,255,255,0.28)';
    ctx.beginPath(); ctx.arc(640, 180, 90, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(80, 760, 60, 0, Math.PI * 2); ctx.fill();

    /* 白色卡片 */
    ctx.save();
    ctx.shadowColor = 'rgba(150, 100, 0, 0.16)';
    ctx.shadowBlur = 40;
    ctx.shadowOffsetY = 18;
    ctx.fillStyle = 'rgba(255,255,255,0.96)';
    roundRect(ctx, 48, 132, 624, 700, 42);
    ctx.fill();
    ctx.restore();

    const cx = W / 2;
    ctx.textAlign = 'center';

    /* 品牌 */
    ctx.font = '74px "Apple Color Emoji","Noto Color Emoji","Segoe UI Emoji",sans-serif';
    ctx.fillText('🐱', cx, 250);
    ctx.fillStyle = '#2b2118';
    ctx.font = '900 42px "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif';
    ctx.fillText('果果食光', cx, 312);
    ctx.fillStyle = '#a08a4d';
    ctx.font = '20px "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif';
    ctx.fillText('点得到 · 吃不到', cx, 346);

    /* 分隔线 */
    ctx.strokeStyle = '#f2e6c6';
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(120, 380);
    ctx.lineTo(600, 380);
    ctx.stroke();

    /* 标题 */
    ctx.fillStyle = '#8a6200';
    ctx.font = '600 22px "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif';
    ctx.fillText('今日份自律打卡', cx, 430);

    /* 金额 */
    const saved = GG.money(order.total);
    ctx.fillStyle = '#b2a06d';
    ctx.font = '20px "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif';
    ctx.fillText('这一单，我省下了', cx, 480);
    ctx.fillStyle = '#e05300';
    ctx.font = '900 88px "DIN Alternate","Helvetica Neue","PingFang SC",sans-serif';
    ctx.fillText('¥' + saved, cx, 570);

    /* 热量 */
    ctx.fillStyle = '#2b2118';
    ctx.font = '700 30px "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif';
    ctx.fillText('也少摄入了 ' + order.kcal + ' kcal', cx, 625);

    const eq = Store.kcalEquivalents(order.kcal);
    ctx.fillStyle = '#8a7a55';
    ctx.font = '21px "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif';
    ctx.fillText('≈ 慢跑 ' + GG.durationText(eq.runMin) + ' · ' + eq.rice + ' 碗米饭', cx, 668);

    /* 语录 */
    const quote = window.QUOTES[window.hashStr(order.id) % window.QUOTES.length];
    ctx.fillStyle = '#a0916f';
    ctx.font = '20px "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif';
    const qy = wrapText(ctx, '“' + quote + '”', cx, 718, 480, 34);

    /* 日期 */
    const d = new Date(order.createdAt || order.startAt || Date.now());
    ctx.fillStyle = '#bfb190';
    ctx.font = '17px "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif';
    ctx.fillText(d.getFullYear() + ' 年 ' + (d.getMonth() + 1) + ' 月 ' + d.getDate() + ' 日 · ' + Store.streak() + ' 天连续自律', cx, 792);

    /* 底部 */
    ctx.fillStyle = '#7a5100';
    ctx.font = '800 24px "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif';
    ctx.fillText('把热量留给想象', cx, 900);
    ctx.fillStyle = 'rgba(122,81,0,0.6)';
    ctx.font = '17px "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif';
    ctx.fillText('果果食光 · 只想解馋，不想长胖', cx, 934);
    if (Store.state.profile.partner) {
      ctx.fillStyle = 'rgba(122,81,0,0.5)';
      ctx.font = '15px "PingFang SC","Microsoft YaHei","Noto Sans CJK SC",sans-serif';
      ctx.fillText('这份自律，也给 ' + Store.state.profile.partner + ' 留了一份', cx, 966);
    }

    const dataUrl = canvas.toDataURL('image/png');
    const overlay = document.createElement('div');
    overlay.className = 'poster-modal';
    overlay.innerHTML =
      '<button class="poster-close" type="button" data-close-poster>' + GG.icon('close') + '</button>' +
      '<img class="poster-preview" src="' + dataUrl + '" alt="打卡海报">' +
      '<div class="poster-actions">' +
        '<button class="btn btn-ghost" type="button" data-close-poster>关闭</button>' +
        '<button class="btn btn-primary" type="button" data-save-poster>保存图片</button>' +
      '</div>' +
      '<div class="poster-tip">如果没自动保存，长按图片 → 保存到相册</div>';
    layer.appendChild(overlay);

    const newAch = Store.markPoster();
    if (newAch.length) setTimeout(() => window.showAchievement(newAch), 500);
    UI.audio.play('ding');

    overlay.addEventListener('click', (e) => {
      if (e.target.closest('[data-close-poster]')) {
        overlay.remove();
        return;
      }
      if (e.target.closest('[data-save-poster]')) {
        const a = document.createElement('a');
        a.href = dataUrl;
        a.download = '果果食光-打卡-' + GG.todayKey() + '.png';
        document.body.appendChild(a);
        a.click();
        a.remove();
        UI.toast('海报已生成，去相册看看', 'ok');
        UI.vibrate(12);
      }
    });
  };

  /* ---------- 账本页 ---------- */
  Pages.ledger = function () {
    const state = Store.state;
    const stats = Store.statsSnapshot();
    const streak = Store.streak();
    const will = Store.willLevel();
    const last7 = Store.last7();
    const maxSaved = Math.max(1, ...last7.map((d) => d.saved));
    const entries = state.ledger;
    const unlocked = state.achievements || [];

    const chart = entries.length
      ? '<div class="chart-bars">' + last7.map((d) =>
          '<div class="chart-col ' + (d.isToday ? 'today' : '') + '">' +
            '<div class="bar-wrap"><div class="bar" style="height:' + Math.max(5, d.saved / maxSaved * 90) + '%">' +
              (d.saved ? '<span class="bar-val">¥' + GG.money(d.saved) + '</span>' : '') +
            '</div></div>' +
            '<span class="bar-label">' + d.label + '</span>' +
          '</div>'
        ).join('') + '</div>' +
        '<div class="tiny muted" style="text-align:center;margin-top:8px">近 7 天 · 共省下 ¥' + GG.money(last7.reduce((n, d) => n + d.saved, 0)) + '</div>'
      : '<div class="chart-empty">点第一单，这里就会亮起来 🐱</div>';

    const groups = {};
    entries.forEach((e) => {
      const k = GG.todayKey(e.at);
      if (!groups[k]) groups[k] = [];
      groups[k].push(e);
    });

    const entryHTML = Object.keys(groups).map((k) =>
      '<div class="ledger-day-label">' + dayLabel(k) + '</div>' +
      groups[k].map((e) => {
        const m = shopFor(e);
        return '<div class="ledger-entry" data-go="/order/' + e.orderId + '">' +
          UI.shopArt(m, { fs: '20px' }) +
          '<div class="le-main"><h4>' + GG.esc(e.shopName) + '</h4>' +
            '<p>' + GG.clock(e.at) + ' · 少摄入 ' + (e.kcal || 0) + ' kcal</p></div>' +
          '<div class="le-right"><div class="le-money">+ ¥' + GG.money(e.total) + '</div>' +
            '<div class="le-kcal">省下' + (e.mood ? ' · ' + MOOD_EMOJI[e.mood] : '') + '</div></div>' +
        '</div>';
      }).join('')
    ).join('');

    const achievementsHTML = window.ACHIEVEMENTS.map((a) => {
      const on = unlocked.indexOf(a.id) >= 0;
      return '<div class="ach ' + (on ? '' : 'locked') + '">' +
        (on ? '<span class="a-new">已解锁</span>' : '') +
        '<div class="a-icon">' + a.icon + '</div>' +
        '<div class="a-name">' + a.name + '</div>' +
        '<div class="a-desc">' + a.desc + '</div>' +
      '</div>';
    }).join('');

    const html =
      '<div class="page with-tabbar ledger-page">' +
        '<header class="ledger-head">' +
          '<div class="lh-top"><span>🍊</span><span>果果食光 · 自律账本</span></div>' +
          '<div class="ledger-title">把热量留给想象</div>' +
          '<div class="ledger-sub">每一单都算数 · 你没有真的吃</div>' +
          '<div class="ledger-total"><span class="cur">¥</span><span class="num">' + GG.money(stats.saved) + '</span><span class="unit">累计省下</span></div>' +
          '<div class="ledger-mini">' +
            '<div><b>' + stats.kcal + '</b>少摄入 kcal</div>' +
            '<div><b>' + stats.orders + '</b>完成订单</div>' +
            '<div><b>' + streak + '</b>连续自律天</div>' +
          '</div>' +
          '<div style="margin-top:16px;position:relative;z-index:2">' +
            '<div style="display:flex;align-items:center;gap:6px;font-size:9.5px;color:rgba(255,255,255,.55)">' +
              '<span>意志力 Lv.' + will.level + ' · ' + will.cur.emoji + ' ' + will.cur.name + '</span>' +
              '<span style="margin-left:auto">' + will.wp + (will.next ? ' / ' + will.next.min : '') + '</span>' +
            '</div>' +
            '<div style="height:5px;border-radius:3px;background:rgba(255,255,255,.14);margin-top:6px;overflow:hidden">' +
              '<div style="height:100%;width:' + will.pct + '%;background:linear-gradient(90deg,#ffd100,#ffe98a);border-radius:3px"></div>' +
            '</div>' +
          '</div>' +
        '</header>' +

        '<section class="chart-card">' +
          '<div class="chart-head"><h3>省下的钱</h3><span class="ch-sub">近 7 天</span></div>' +
          chart +
        '</section>' +

        '<section class="ach-card">' +
          '<div class="ach-head"><h3>自律勋章</h3><span>' + unlocked.length + ' / ' + window.ACHIEVEMENTS.length + '</span></div>' +
          '<div class="ach-grid">' + achievementsHTML + '</div>' +
        '</section>' +

        '<div class="ledger-actions">' +
          '<button class="btn btn-outline" type="button" data-poster>生成打卡海报</button>' +
          '<button class="btn btn-primary" type="button" data-go="/home">再去点一单</button>' +
        '</div>' +

        '<div class="ledger-list">' +
          (entries.length ? '<div class="ledger-day-label" style="padding-left:4px;font-weight:600;color:#6d737b">全部记录</div>' + entryHTML : '') +
        '</div>' +

        (entries.length ? '' : '<div class="ledger-empty">' +
          UI.empty('🍽️', '账本还是空的', '去点一单吧，反正也不吃。省下的钱和热量，都会记在这里。',
            '<button class="btn btn-primary" data-go="/home">去点一单</button>') + '</div>') +

        '<div class="me-version">果果食光 v' + GG.APP.version + ' · <b>每一口忍住，都值得被记住</b></div>' +
      '</div>';

    return {
      html,
      bind: function () {
        const page = $('.ledger-page');
        page.addEventListener('click', (e) => {
          if (e.target.closest('[data-poster]')) {
            const latest = Store.state.orders[0];
            if (!latest) { UI.toast('先完成一单，再来生成海报'); return; }
            window.openPoster(latest);
          }
        });

        // 柱状图入场
        $$('.chart-col .bar', page).forEach((bar, i) => {
          const h = bar.style.height;
          bar.style.height = '0%';
          setTimeout(() => { bar.style.height = h; }, 60 + i * 45);
        });
      }
    };
  };
})();
