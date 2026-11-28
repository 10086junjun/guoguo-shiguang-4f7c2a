/* ============================================================
   果果食光 · 基础数据 / 分类 / 活动 / 勋章
   ============================================================ */
(function () {
  const GG = window.GG;

  GG.APP = {
    name: '果果食光',
    short: '果果',
    slogan: '点得到 · 吃不到',
    subtitle: '只点不吃，快乐不减',
    version: '1.0.0',
    city: '沈阳市',
    eta: 28,
    disclaimer: '这是小小俊做给果果的一份不会送达的外卖。'
  };

  /* ---------- 分类 ---------- */
  window.CATS = [
    { id: 'mabn', name: '麻辣拌', emoji: '🥘', bg: '#ffead1', words: ['麻辣拌', '拌菜', '宽粉'] },
    { id: 'lsf', name: '螺蛳粉', emoji: '🍜', bg: '#fff0d2', words: ['螺蛳粉', '酸笋', '腐竹'] },
    { id: 'hjm', name: '火鸡面', emoji: '🌶️', bg: '#ffe0d6', words: ['火鸡面', '辣', '芝士'] },
    { id: 'cc', name: '串串香', emoji: '🍢', bg: '#ffe6c7', words: ['串串', '火锅', '小郡肝'] },
    { id: 'ya', name: '鸭货卤味', emoji: '🦆', bg: '#f6e3d2', words: ['鸭脖', '鸭货', '卤味', '卤菜'] },
    { id: 'bbq', name: '烧烤', emoji: '🍖', bg: '#ffdfc4', words: ['烧烤', '烤串', '鸡架', '烤冷面'] },
    { id: 'xj', name: '新疆炒米粉', emoji: '🍝', bg: '#ffe8be', words: ['新疆', '炒米粉', '大盘鸡'] },
    { id: 'thl', name: '糖葫芦', emoji: '🍡', bg: '#ffdcdf', words: ['糖葫芦', '冰糖葫芦', '山楂'] },
    { id: 'db', name: '东北菜', emoji: '🥟', bg: '#fff3d0', words: ['东北菜', '饺子', '锅包肉', '抻面'] },
    { id: 'nc', name: '奶茶', emoji: '🧋', bg: '#e9e1d6', words: ['奶茶', '果茶', '柠檬水'] },
    { id: 'mlt', name: '麻辣烫', emoji: '🍲', bg: '#ffe6d0', words: ['麻辣烫', '自选', '麻酱'] },
    { id: 'hotpot', name: '火锅', emoji: '🫕', bg: '#ffdcd2', words: ['火锅', '锅底', '毛肚', '鸭肠'] },
    { id: 'mian', name: '面馆', emoji: '🍜', bg: '#f7e8cd', words: ['面馆', '拉面', '米线', '冷面'] },
    { id: 'fast', name: '快餐', emoji: '🍱', bg: '#fff0c9', words: ['快餐', '盒饭', '黄焖鸡', '沙县'] },
    { id: 'cx', name: '川湘菜', emoji: '🌶️', bg: '#ffd9d0', words: ['川菜', '湘菜', '水煮鱼', '毛血旺'] },
    { id: 'yue', name: '粤菜', emoji: '🥢', bg: '#e8f5e9', words: ['粤菜', '煲仔饭', '烧鸭'] },
    { id: 'han', name: '韩餐', emoji: '🥘', bg: '#ffe0d0', words: ['韩餐', '烤肉', '冷面', '西塔'] },
    { id: 'jp', name: '日料', emoji: '🍣', bg: '#e3f0fb', words: ['日料', '寿司', '鳗鱼', '寿喜锅'] },
    { id: 'light', name: '轻食', emoji: '🥗', bg: '#e5f6e0', words: ['轻食', '沙拉', '低卡', '健身'] },
    { id: 'coffee', name: '咖啡', emoji: '☕', bg: '#efe6da', words: ['咖啡', '拿铁', '美式'] },
    { id: 'dessert', name: '甜品', emoji: '🍰', bg: '#ffe4ef', words: ['甜品', '蛋糕', '面包'] },
    { id: 'fruit', name: '水果', emoji: '🍉', bg: '#e7f7d9', words: ['水果', '果切', '水果捞'] },
    { id: 'night', name: '夜市', emoji: '🍢', bg: '#ffe8c2', words: ['夜市', '炸串', '铁板鱿鱼', '臭豆腐'] },
    { id: 'qz', name: '清真', emoji: '🥩', bg: '#e9f0dc', words: ['清真', '烧麦', '牛肉面'] }
  ];

  window.HOT_WORDS = ['麻辣拌', '螺蛳粉', '火鸡面', '糖葫芦', '鸭脖', '东北烧烤', '新疆炒米粉', '奶茶'];

  window.BANNERS = [
    {
      kicker: '神抢手 · 限时秒杀',
      title: '9.9 元螺蛳粉',
      sub: '每天 10:00 / 15:00 / 20:00 开抢',
      emoji: '🍜',
      emoji2: '🔥',
      bg: 'linear-gradient(115deg, #fff0b8 0%, #ffd76a 55%, #ffb54d 100%)',
      go: '/shop/m2'
    },
    {
      kicker: '新人见面礼',
      title: '12 元红包已到账',
      sub: '点一单，省一笔，热量留给想象',
      emoji: '🧧',
      emoji2: '🍊',
      bg: 'linear-gradient(115deg, #ffe3d5 0%, #ffc7b0 55%, #ffb08f 100%)',
      go: '/coupons'
    },
    {
      kicker: '果果会员 · 专属权益',
      title: '全年免配送费',
      sub: '权益给足一点，配送费全免',
      emoji: '🐱',
      emoji2: '🛵',
      bg: 'linear-gradient(115deg, #e4f5e8 0%, #bfe6c8 55%, #a5d9b6 100%)',
      go: '/member'
    }
  ];

  window.FLASH_PICKS = [
    { mid: 'm2', did: 'lsf-classic', price: 9.9, orig: 16.9, sold: 72, label: '9.9 元' },
    { mid: 'm8', did: 'thl-shanzha', price: 3.9, orig: 6, sold: 64, label: '3.9 元' },
    { mid: 'm12', did: 'hl-full', price: 19.9, orig: 29.9, sold: 81, label: '半价' },
    { mid: 'm5', did: 'ya-neck', price: 12.9, orig: 18.9, sold: 58, label: '12.9 元' },
    { mid: 'm15', did: 'zlm-custom', price: 12.9, orig: 18.8, sold: 69, label: '12.9 元' },
    { mid: 'm30', did: 'hl-halfcheese', price: 19.9, orig: 29.9, sold: 55, label: '19.9 元' }
  ];

  /* ---------- 规格 / 菜品 构造器 ---------- */
  const SPEC_OPTS = (arr) => arr.map((o) => Array.isArray(o) ? { name: o[0], price: o[1] } : { name: o, price: 0 });

  window.SP = {
    single: function (id, name, options, def, required, tip) {
      return { id, name, type: 'single', required: required !== false, def: def || 0, tip: tip || '', options: SPEC_OPTS(options) };
    },
    multi: function (id, name, options, tip) {
      return { id, name, type: 'multi', required: false, def: -1, tip: tip || '', options: SPEC_OPTS(options) };
    },
    spicy: function (levels, def) {
      return { id: 'spicy', name: '辣度', type: 'single', required: true, def: def == null ? 1 : def, tip: '不能吃辣建议选不辣', options: SPEC_OPTS(levels || ['不辣', '微辣', '中辣', '重辣']) };
    },
    size: function (opts, def) {
      return { id: 'size', name: '份量', type: 'single', required: true, def: def || 0, tip: '', options: SPEC_OPTS(opts || [['标准份', 0], ['大份', 3], ['超大份', 6]]) };
    },
    temp: function (opts, def) {
      return { id: 'temp', name: '温度', type: 'single', required: true, def: def || 0, tip: '', options: SPEC_OPTS(opts || ['常温', '去冰', '少冰', '正常冰']) };
    },
    sweet: function (opts, def) {
      return { id: 'sweet', name: '甜度', type: 'single', required: true, def: def == null ? 2 : def, tip: '', options: SPEC_OPTS(opts || ['全糖', '七分糖', '半糖', '三分糖', '不另外加糖']) };
    },
    taste: function (opts, def) {
      return { id: 'taste', name: '口味', type: 'single', required: true, def: def || 0, tip: '', options: SPEC_OPTS(opts) };
    }
  };

  function hash(s) {
    let h = 0;
    for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0;
    return h;
  }
  window.hashStr = hash;

  window.D = function (id, name, emoji, price, kcal, opts) {
    opts = opts || {};
    return Object.assign({
      id, name, emoji, price, kcal,
      desc: opts.desc || '',
      orig: opts.orig || null,
      sales: opts.sales || (120 + (hash(id) % 1800)),
      good: opts.good || (95 + (hash(id) % 5)),
      tag: opts.tag || '',
      specs: opts.specs || null,
      soldOut: !!opts.soldOut,
      unit: opts.unit || '份',
      bg: opts.bg || null
    }, opts);
  };

  /* ---------- 默认资料 ---------- */
  window.DEFAULT_ADDRESSES = [
    {
      id: 'addr-home', name: '小馋猫', gender: '女士', phone: '13800008888',
      city: '沈阳市', area: '沈河区', detail: '中街大悦城 A 座 1203', tag: '家', short: '中街', isDefault: true
    },
    {
      id: 'addr-work', name: '小馋猫', gender: '女士', phone: '13900006666',
      city: '沈阳市', area: '和平区', detail: '太原街万达 3 号楼 806', tag: '公司', short: '太原街', isDefault: false
    }
  ];

  window.DEFAULT_COUPONS = [
    { id: 'cp-new12', title: '新人见面礼', amount: 12, min: 20, source: '新人专享', days: 7 },
    { id: 'cp-god5', title: '天天神券', amount: 5, min: 30, source: '平台红包', days: 30 },
    { id: 'cp-night8', title: '深夜解馋券', amount: 8, min: 50, source: '夜宵场', days: 15 }
  ];

  window.SIGN_REWARDS = [2, 3, 2, 5, 2, 3, 8];
  window.CLAIMABLE_COUPONS = [
    { id: 'claim-expand', title: '膨胀红包（可膨胀至 ¥8）', amount: 5, min: 30, source: '膨胀会场', days: 15 },
    { id: 'claim-8', title: '大额神券 · 满减红包', amount: 8, min: 50, source: '领券中心', days: 15 },
    { id: 'claim-9', title: '周末加码红包', amount: 9, min: 69, source: '领券中心', days: 15 }
  ];
  window.WILL_LEVELS = [
    { min: 0, name: '馋猫见习', emoji: '🐱' },
    { min: 100, name: '意志学徒', emoji: '🌱' },
    { min: 250, name: '定力小成', emoji: '🧘' },
    { min: 500, name: '心如止水', emoji: '🌊' },
    { min: 900, name: '望梅宗师', emoji: '🏆' }
  ];

  window.RIDERS = [
    { name: '小小小俊', emoji: '🧑', years: 1, orders: 1314, phone: '', tag: '专属骑手' }
  ];

  window.QUOTES = [
    '你不是饿，你只是想让今天有一点期待。',
    '胃没有满，但心被填上了一点点。',
    '这份香气归你，热量归风。',
    '忍住这一口，明天的你会轻一点。',
    '外卖到了，自律也到了。',
    '你赢下的不是一顿饭，是明天早上那个轻松的自己。',
    '闻过了，就等于吃过了。',
    '你把日子过成了喜欢的样子，还没长胖。'
  ];

  window.REVIEW_TEMPLATES = [
    { name: '小*猫', emoji: '🐱', text: '还是那个味儿！包装特别严实，汤一点没洒，闻着就满足了。', tags: ['味道赞', '包装精美'] },
    { name: '沈河区刘亦菲', emoji: '🐰', text: '分量很足，价格也合适，点完看着图片就很开心（虽然没吃）。', tags: ['分量足', '性价比高'] },
    { name: '爱吃辣的*子', emoji: '🦊', text: '辣度刚好，出餐很快，骑手小哥也很有礼貌，下次还点。', tags: ['出餐快', '骑手给力'] },
    { name: '中街土著', emoji: '🐻', text: '在外地待久了就馋这一口，看着图片都能想起沈阳的冬天。', tags: ['家乡味'] },
    { name: '深夜不睡', emoji: '🌙', text: '半夜点的，二十分钟就到了，忍住没吃，但快乐是真的。', tags: ['配送快'] }
  ];

  /* ---------- 勋章 ---------- */
  window.ACHIEVEMENTS = [
    { id: 'first', icon: '🐱', name: '初次解馋', desc: '完成第 1 单', test: (s) => s.orders >= 1, progress: (s) => Math.min(1, s.orders) },
    { id: 'save100', icon: '💰', name: '百元守门员', desc: '累计省下 ¥100', test: (s) => s.saved >= 100, progress: (s) => Math.min(1, s.saved / 100) },
    { id: 'kcal5000', icon: '🔥', name: '热量蒸发术', desc: '少摄入 5000 kcal', test: (s) => s.kcal >= 5000, progress: (s) => Math.min(1, s.kcal / 5000) },
    { id: 'streak3', icon: '📅', name: '三日之约', desc: '连续自律 3 天', test: (s) => s.maxStreak >= 3, progress: (s) => Math.min(1, s.maxStreak / 3) },
    { id: 'night', icon: '🌙', name: '深夜定力', desc: '在 22 点后忍住一单', test: (s) => !!s.hasNight, progress: (s) => s.hasNight ? 1 : 0 },
    { id: 'cloud10', icon: '☁️', name: '云吃十级', desc: '云吃一口 10 次', test: (s) => s.cloudBites >= 10, progress: (s) => Math.min(1, s.cloudBites / 10) },
    { id: 'poster', icon: '🖼️', name: '今日份自律', desc: '生成 1 张打卡海报', test: (s) => s.posters >= 1, progress: (s) => Math.min(1, s.posters) },
    { id: 'coupon3', icon: '🎟️', name: '羊毛收藏家', desc: '使用 3 张红包', test: (s) => s.couponsUsed >= 3, progress: (s) => Math.min(1, s.couponsUsed / 3) }
  ];

  /* ---------- 默认状态 ---------- */
  window.DEFAULT_STATE = function () {
    const now = Date.now();
    return {
      version: 2,
      onboarded: false,
      subscribed: {},
      profile: {
        nick: '小馋猫',
        avatar: '🐱',
        partner: '果果',
        anniversary: '',
        note: '把想吃的都点一遍，然后一口也不吃。',
        willpower: 0,
        joinAt: now
      },
      settings: { sound: true, vibrate: true, speed: 1 },
      member: false,
      memberSince: 0,
      noticesReadAt: 0,
      addresses: JSON.parse(JSON.stringify(window.DEFAULT_ADDRESSES)),
      activeAddressId: 'addr-home',
      coupons: window.DEFAULT_COUPONS.map((c) => ({
        id: c.id,
        title: c.title,
        amount: c.amount,
        min: c.min,
        source: c.source,
        claimedAt: now,
        expireAt: now + c.days * 86400000,
        used: false
      })),
      cart: { mid: null, items: [] },
      orders: [],
      ledger: [],
      favorites: [],
      stats: {
        orders: 0,
        saved: 0,
        kcal: 0,
        cloudBites: 0,
        posters: 0,
        couponsUsed: 0,
        checkIns: 0,
        lastCheckIn: null,
        maxStreak: 0,
        tips: 0
      },
      signIn: { days: [], lastKey: null },
      drafts: { note: '', tableware: '无需餐具' }
    };
  };
})();
