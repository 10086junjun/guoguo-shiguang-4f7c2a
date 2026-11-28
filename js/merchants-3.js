/* ============================================================
   果果食光 · 商家数据 3 / 3
   蜜雪冰城 · 华莱士 · 杨家吊炉饼 · 首尔深夜炸鸡
   ============================================================ */
window.MERCHANTS = window.MERCHANTS || [];

window.MERCHANTS.push(
  {
    id: 'm11',
    name: '蜜雪冰城',
    branch: '中街店',
    cats: ['nc'],
    rating: 4.8,
    rateCount: 15800,
    monthSales: 8900,
    dist: 0.3,
    eta: 20,
    fee: 2,
    min: 12,
    pack: 0.5,
    service: '美团专送',
    brand: true,
    emojis: ['🧋', '🍋', '🍦', '🥭'],
    art: ['#ffe3e9', '#f08a9e'],
    promoTiers: [{ need: 15, off: 2 }, { need: 25, off: 5 }, { need: 40, off: 8 }],
    tags: ['满15减2', '月售8000+', '冰淇淋', '美团专送'],
    coupons: [{ amount: 2, min: 15, title: '甜蜜立减券' }],
    notice: '冰块和糖度都可以选。柠檬水默认少冰，想更酸可以备注「多加柠檬」。',
    address: '沈阳市沈河区中街路 66 号 盾安新一城 1F',
    facets: ['月售 8000+', '现打冰淇淋', '便宜大杯'],
    menu: [
      {
        cat: '招牌奶茶', hint: '甜度冰量可选',
        items: [
          window.D('nc-pearl', '珍珠奶茶', '🧋', 7, 320, {
            desc: '经典款，珍珠给得很多', tag: '招牌', sales: 4680,
            specs: [
              window.SP.sweet(),
              window.SP.temp(['常温', '去冰', '少冰', '正常冰'], 2),
              window.SP.multi('add', '加料', [['珍珠', 1], ['椰果', 1], ['布丁', 2]])
            ]
          }),
          window.D('nc-taro', '芋泥波波奶茶', '🍠', 10, 380, {
            desc: '芋泥很绵，底下还有波波', sales: 2260,
            specs: [window.SP.sweet(), window.SP.temp()]
          }),
          window.D('nc-mango', '杨枝甘露', '🥭', 12, 420, { desc: '芒果 + 西柚 + 椰奶', sales: 1860, specs: [window.SP.sweet(), window.SP.temp()] }),
          window.D('nc-lemon', '冰鲜柠檬水', '🍋', 4, 160, { desc: '一整颗柠檬，酸得很爽', tag: '解辣', sales: 5200, specs: [window.SP.temp(['常温', '去冰', '少冰', '正常冰'], 2)] }),
          window.D('nc-passion', '满杯百香果', '🍹', 7, 180, { desc: '百香果籽很多，嚼着玩', sales: 1980 })
        ]
      },
      {
        cat: '冰淇淋', hint: '',
        items: [
          window.D('nc-icecream', '冰淇淋', '🍦', 3, 180, { desc: '现打的，化得很快', sales: 3200 }),
          window.D('nc-sundae', '圣代', '🍨', 6, 260, { desc: '草莓 / 巧克力二选一', sales: 1560, specs: [window.SP.taste(['草莓', '巧克力'], 0)] })
        ]
      },
      {
        cat: '套餐', hint: '',
        items: [
          window.D('nc-set', '双人套餐', '🥤', 18.9, 760, { desc: '2 杯招牌奶茶 + 1 个冰淇淋', tag: '划算', sales: 640, orig: 23 })
        ]
      }
    ]
  },

  {
    id: 'm12',
    name: '华莱士',
    branch: '大悦城店',
    cats: ['nc', 'db'],
    rating: 4.5,
    rateCount: 6200,
    monthSales: 4100,
    dist: 2.1,
    eta: 28,
    fee: 3,
    min: 20,
    pack: 1.5,
    service: '美团专送',
    brand: true,
    emojis: ['🍗', '🍔', '🍟', '🥤'],
    art: ['#ffd8a8', '#e2712a'],
    promoTiers: [{ need: 30, off: 8 }, { need: 50, off: 15 }, { need: 80, off: 25 }],
    tags: ['满30减8', '神券', '炸鸡汉堡', '美团专送'],
    coupons: [{ amount: 5, min: 40, title: '炸鸡快乐券' }],
    notice: '炸鸡现炸，高峰期出餐约 20 分钟。全鸡默认切块，想要整只请备注。',
    address: '沈阳市沈河区中街路 168 号 大悦城 C 馆 5F',
    facets: ['现炸', '出餐快', '学生党最爱'],
    menu: [
      {
        cat: '炸鸡', hint: '现炸才脆',
        items: [
          window.D('hl-full', '全鸡', '🍗', 29.9, 880, {
            desc: '一整只，外皮酥脆', tag: '招牌', sales: 1680,
            specs: [window.SP.taste(['原味', '香辣', '奥尔良'], 1)]
          }),
          window.D('hl-wings', '鸡翅（5 个）', '🍗', 16.9, 420, { desc: '腌得很入味', sales: 1260, specs: [window.SP.taste(['原味', '香辣'], 1)] }),
          window.D('hl-popcorn', '鸡米花', '🍿', 9.9, 380, { desc: '一口一个，追剧必备', sales: 1860 })
        ]
      },
      {
        cat: '汉堡主食', hint: '',
        items: [
          window.D('hl-burger', '香辣鸡腿堡', '🍔', 12.9, 520, { desc: '厚鸡腿排，辣得很温和', sales: 2160 }),
          window.D('hl-wrap', '鸡肉卷', '🌯', 11.9, 460, { desc: '沙拉酱 + 生菜 + 鸡条', sales: 980 }),
          window.D('hl-fries', '薯条', '🍟', 8, 320, { desc: '现炸，粗薯', sales: 1980 })
        ]
      },
      {
        cat: '套餐饮品', hint: '',
        items: [
          window.D('hl-set', '双人套餐', '🍱', 45.9, 1260, { desc: '2 个汉堡 + 半鸡 + 薯条 + 2 可乐', tag: '超值', sales: 760, orig: 58 }),
          window.D('hl-coke', '可乐', '🥤', 5, 150, { desc: '冰的', sales: 2680 })
        ]
      }
    ]
  },

  {
    id: 'm13',
    name: '杨家吊炉饼',
    branch: '早餐铺',
    cats: ['db'],
    rating: 4.7,
    rateCount: 1860,
    monthSales: 1100,
    dist: 1.4,
    eta: 25,
    fee: 2,
    min: 10,
    pack: 0.5,
    service: '商家配送',
    brand: false,
    emojis: ['🥞', '🥣', '🥚', '🥛'],
    art: ['#ffeccb', '#d9b05e'],
    promoTiers: [{ need: 15, off: 3 }, { need: 25, off: 6 }],
    tags: ['满15减3', '早餐', '现烙现卖', '商家配送'],
    coupons: [{ amount: 2, min: 15, title: '早起的人有券' }],
    notice: '吊炉饼每天现烙，卖完就收。早餐时段 05:30 开始出餐，豆浆是现磨的。',
    address: '沈阳市沈河区小西路 36 号 早市 8 号铺',
    facets: ['05:30 开灶', '现磨豆浆', '老街坊味道'],
    menu: [
      {
        cat: '吊炉饼', hint: '外酥里软，层多',
        items: [
          window.D('zc-bing', '吊炉饼', '🥞', 4, 260, { desc: '一层一层的，趁热吃', tag: '招牌', sales: 1980 }),
          window.D('zc-youtiao', '油条', '🥖', 3, 220, { desc: '现炸，泡豆浆一绝', sales: 1580 }),
          window.D('zc-cake', '鸡蛋糕', '🍮', 4, 180, { desc: '老式鸡蛋糕，甜度刚好', sales: 960 }),
          window.D('zc-buns', '小笼包（8 个）', '🥟', 10, 420, { desc: '皮薄汁多', sales: 760 })
        ]
      },
      {
        cat: '汤粥饮品', hint: '',
        items: [
          window.D('zc-doufunao', '豆腐脑', '🥣', 5, 120, {
            desc: '东北咸口，卤子很香', tag: '热销', sales: 1680,
            specs: [window.SP.taste(['咸口', '甜口'], 0)]
          }),
          window.D('zc-soymilk', '现磨豆浆', '🥛', 3, 120, { desc: '浓，有豆香', sales: 2200, specs: [window.SP.taste(['加糖', '不加糖'], 0)] }),
          window.D('zc-wonton', '馄饨', '🥟', 9, 380, { desc: '皮薄馅大，紫菜虾皮汤底', sales: 680 })
        ]
      },
      {
        cat: '早餐套餐', hint: '',
        items: [
          window.D('zc-set', '早餐套餐', '🍱', 12.9, 680, { desc: '吊炉饼 + 豆腐脑 + 鸡蛋糕', tag: '划算', sales: 980, orig: 13 })
        ]
      }
    ]
  },

  {
    id: 'm14',
    name: '首尔深夜炸鸡',
    branch: '西塔店',
    cats: ['nc', 'db'],
    rating: 4.6,
    rateCount: 980,
    monthSales: 860,
    dist: 4.2,
    eta: 40,
    fee: 4.5,
    min: 25,
    pack: 2,
    service: '美团专送',
    brand: false,
    emojis: ['🍗', '🍺', '🍲', '🧀'],
    art: ['#f9d6c0', '#c94a35'],
    promoTiers: [{ need: 40, off: 10 }, { need: 80, off: 22 }, { need: 120, off: 35 }],
    tags: ['满40减10', '深夜食堂', '韩式炸鸡', '美团专送'],
    coupons: [{ amount: 8, min: 60, title: '深夜放纵券' }],
    notice: '西塔老店，晚上八点后出餐会慢一点。炸鸡现炸，啤酒冰镇，餐具按需提供。',
    address: '沈阳市和平区西塔街 96 号 韩百商场 2F',
    facets: ['西塔老店', '营业到 3 点', '炸鸡现炸'],
    menu: [
      {
        cat: '韩式炸鸡', hint: '半只起点',
        items: [
          window.D('kr-chicken', '韩式炸鸡（半只）', '🍗', 32.9, 880, {
            desc: '外皮薄脆，酱汁可以另装', tag: '招牌', sales: 960,
            specs: [window.SP.taste(['原味', '甜辣', '蜂蜜黄油', '蒜香酱油'], 1)]
          }),
          window.D('kr-cheese', '芝士炸鸡', '🧀', 38.9, 980, { desc: '芝士粉 + 芝士酱，双重快乐', sales: 520, specs: [window.SP.taste(['原味', '甜辣'], 0)] })
        ]
      },
      {
        cat: '部队锅小食', hint: '',
        items: [
          window.D('kr-budae', '部队锅', '🍲', 45.9, 1200, { desc: '午餐肉 + 香肠 + 年糕 + 拉面', sales: 380, specs: [window.SP.spicy(['微辣', '中辣', '特辣'], 1)] }),
          window.D('kr-tteok', '炒年糕', '🍢', 16.9, 420, { desc: '甜辣酱，很糯', sales: 560 }),
          window.D('kr-radish', '腌萝卜', '🥗', 4, 40, { desc: '解腻，配炸鸡刚好', sales: 760 })
        ]
      },
      {
        cat: '酒水套餐', hint: '',
        items: [
          window.D('kr-beer', '韩式啤酒', '🍺', 8, 150, { desc: '冰镇', sales: 680 }),
          window.D('kr-set', '双人深夜套餐', '🍱', 79.9, 2200, { desc: '半只炸鸡 + 部队锅 + 炒年糕 + 2 啤酒', tag: '超值', sales: 240, orig: 105 })
        ]
      }
    ]
  }
);
