/* ============================================================
   果果食光 · 商家数据 6 / 6
   好利来 · 鲜果捞 · 炸串研究所 · 兴顺夜市 · 鲜目录寿司 · 老饭盒
   ============================================================ */
window.MERCHANTS = window.MERCHANTS || [];

window.MERCHANTS.push(
  {
    id: 'm30',
    name: '好利来',
    branch: '中街店',
    cats: ['dessert'],
    rating: 4.8,
    rateCount: 3820,
    monthSales: 1400,
    dist: 1.3,
    eta: 25,
    fee: 3,
    min: 20,
    pack: 1,
    service: '美团专送',
    brand: true,
    emojis: ['🍰', '🧁', '🍞', '🥧'],
    art: ['#ffe2ef', '#e78aa8'],
    promoTiers: [{ need: 30, off: 5 }, { need: 60, off: 12 }],
    tags: ['满30减5', '甜品', '半熟芝士', '美团专送'],
    coupons: [{ amount: 5, min: 40, title: '甜一点红包' }],
    notice: '蛋糕冷藏配送，收到尽快吃。生日蛋糕需要提前 2 小时预约。',
    address: '沈阳市沈河区中街路 88 号 商业城 1F',
    facets: ['冷藏配送', '当日现做', '甜品脑袋'],
    menu: [
      {
        cat: '招牌甜点', hint: '甜一点，心情好一点',
        items: [
          window.D('hl-halfcheese', '半熟芝士', '🧀', 29.9, 260, { desc: '入口即化，冷藏后更好吃', tag: '招牌', sales: 1680 }),
          window.D('hl-cake', '北海道蛋糕', '🍰', 18.9, 320, { desc: '奶油轻盈，蛋糕体很软', sales: 980 }),
          window.D('hl-puff', '奶油泡芙（4 个）', '🥧', 9.9, 280, { desc: '一口爆浆', sales: 1260 }),
          window.D('hl-set', '甜品套餐', '🍱', 39.9, 760, { desc: '半熟芝士 + 北海道蛋糕 + 蛋挞 2 个', tag: '划算', sales: 520, orig: 48.6 })
        ]
      },
      {
        cat: '面包小食', hint: '',
        items: [
          window.D('hl-tart', '蛋挞', '🥚', 4.9, 180, { desc: '现烤，酥皮很脆', sales: 1680 }),
          window.D('hl-toast', '吐司', '🍞', 12.9, 420, { desc: '早餐好搭档', sales: 760 }),
          window.D('hl-birthday', '生日蛋糕（6 寸）', '🎂', 128, 980, { desc: '需要预约', sales: 120 })
        ]
      }
    ]
  },

  {
    id: 'm31',
    name: '鲜果捞',
    branch: '水果店',
    cats: ['fruit'],
    rating: 4.7,
    rateCount: 2380,
    monthSales: 1600,
    dist: 1.1,
    eta: 22,
    fee: 2,
    min: 18,
    pack: 1,
    service: '美团专送',
    brand: false,
    emojis: ['🍉', '🥭', '🍓', '🥛'],
    art: ['#e4f5d0', '#9acb70'],
    promoTiers: [{ need: 25, off: 5 }, { need: 45, off: 10 }],
    tags: ['满25减5', '鲜切水果', '酸奶', '美团专送'],
    coupons: [{ amount: 3, min: 22, title: '水果自由券' }],
    notice: '水果每天现切，当天卖完。水果捞的酸奶是无糖的，想甜一点可以备注加蜂蜜。',
    address: '沈阳市沈河区中街路 32 号 水果批发市场旁',
    facets: ['每日鲜切', '无糖酸奶', '坏果包赔'],
    menu: [
      {
        cat: '水果捞', hint: '酸奶是灵魂',
        items: [
          window.D('fruit-bowl', '招牌水果捞', '🍉', 22.9, 320, {
            desc: '西瓜 + 芒果 + 草莓 + 酸奶', tag: '招牌', sales: 1260,
            specs: [window.SP.taste(['无糖酸奶', '椰奶', '酸奶 + 椰奶'], 0)]
          }),
          window.D('fruit-yogurt', '酸奶水果捞', '🥛', 24.9, 360, { desc: '酸奶更多，浓稠', sales: 860 }),
          window.D('fruit-platter', '双人果盘', '🍱', 39.9, 520, { desc: '5 种水果，切好摆盘', tag: '划算', sales: 420, orig: 48 })
        ]
      },
      {
        cat: '鲜切水果', hint: '',
        items: [
          window.D('fruit-mango', '芒果切', '🥭', 16.9, 120, { desc: '台农芒，甜', sales: 980 }),
          window.D('fruit-watermelon', '西瓜切', '🍉', 12.9, 80, { desc: '冰镇，很解渴', sales: 1260 }),
          window.D('fruit-strawberry', '草莓（250g）', '🍓', 22.9, 90, { desc: '奶油草莓', sales: 760 }),
          window.D('fruit-juice', '鲜榨果汁', '🥤', 12.9, 140, { desc: '西瓜 / 橙子 / 芒果', sales: 860, specs: [window.SP.taste(['西瓜', '橙子', '芒果'], 0)] })
        ]
      }
    ]
  },

  {
    id: 'm32',
    name: '炸串研究所',
    branch: '夜市店',
    cats: ['night', 'bbq'],
    rating: 4.6,
    rateCount: 3280,
    monthSales: 2200,
    dist: 1.5,
    eta: 26,
    fee: 2.5,
    min: 20,
    pack: 1,
    service: '美团专送',
    brand: false,
    emojis: ['🍢', '🍗', '🍄', '🥤'],
    art: ['#ffd9a3', '#e56b2a'],
    promoTiers: [{ need: 25, off: 5 }, { need: 50, off: 12 }],
    tags: ['满25减5', '炸串', '夜市', '美团专送'],
    coupons: [{ amount: 4, min: 25, title: '放学别走券' }],
    notice: '炸串现点现炸，撒料可选。鸡架是甜辣口，炸豆皮要趁热吃。',
    address: '沈阳市沈河区中街夜市 12 号摊',
    facets: ['现点现炸', '小时候的味道', '夜市人气'],
    menu: [
      {
        cat: '招牌炸串', hint: '',
        items: [
          window.D('zha-select', '自选炸串（10 串）', '🍢', 15.9, 380, {
            desc: '鸡肉串 + 豆皮 + 香肠 + 蘑菇，随机搭配', tag: '招牌', sales: 1680,
            specs: [
              window.SP.spicy(['不辣', '微辣', '中辣', '重辣'], 1),
              window.SP.size([['10 串', 0], ['20 串', 14], ['30 串', 26]])
            ]
          }),
          window.D('zha-jijia', '炸鸡架', '🍗', 13.9, 420, {
            desc: '甜辣口，撒孜然', tag: '热销', sales: 1260,
            specs: [window.SP.taste(['原味', '甜辣', '孜然'], 1)]
          }),
          window.D('zha-doupi', '炸豆皮', '🟨', 8.9, 260, { desc: '脆脆的，刷酱', sales: 980 }),
          window.D('zha-mushroom', '炸蘑菇', '🍄', 9.9, 240, { desc: '外酥里嫩', sales: 860 }),
          window.D('zha-sausage', '炸香肠', '🌭', 6.9, 300, { desc: '开花肠，撒辣椒面', sales: 1120 }),
          window.D('zha-lengmian', '炸冷面', '🍜', 8.9, 340, { desc: '刷酱，卷起来吃', sales: 960 }),
          window.D('zha-set', '炸串套餐', '🍱', 29.9, 980, { desc: '鸡架 + 10 串 + 豆皮 + 饮料', tag: '划算', sales: 620, orig: 38.6 })
        ]
      },
      {
        cat: '饮品', hint: '',
        items: [
          window.D('zha-drink', '冰镇大白梨', '🥤', 5, 120, { desc: '东北孩子小时候的汽水', sales: 1260 })
        ]
      }
    ]
  },

  {
    id: 'm33',
    name: '兴顺夜市铁板鱿鱼',
    branch: '铁西店',
    cats: ['night', 'bbq'],
    rating: 4.7,
    rateCount: 1980,
    monthSales: 1800,
    dist: 4.5,
    eta: 40,
    fee: 4,
    min: 20,
    pack: 1,
    service: '美团专送',
    brand: false,
    emojis: ['🦑', '🍢', '🥤', '🌶️'],
    art: ['#ffd6b0', '#c95a2a'],
    promoTiers: [{ need: 30, off: 6 }, { need: 50, off: 12 }],
    tags: ['满30减6', '夜市', '铁板', '美团专送'],
    coupons: [{ amount: 4, min: 28, title: '夜市逛逛券' }],
    notice: '鱿鱼现烤，刷酱撒料。铁板味重，建议开窗吃，别问为什么。',
    address: '沈阳市铁西区兴顺街 夜市 6 号摊',
    facets: ['铁板现烤', '夜市老摊', '酱料足'],
    menu: [
      {
        cat: '铁板海鲜', hint: '',
        items: [
          window.D('night-squid', '铁板鱿鱼', '🦑', 15.9, 320, {
            desc: '整只鱿鱼，刷甜辣酱', tag: '招牌', sales: 1680,
            specs: [window.SP.spicy(['不辣', '微辣', '中辣', '重辣'], 1), window.SP.multi('add', '加料', [['加孜然', 0], ['加辣酱', 0]])]
          }),
          window.D('night-tentacle', '鱿鱼须', '🦑', 18.9, 280, { desc: '更有嚼劲', sales: 860 }),
          window.D('night-takoyaki', '章鱼小丸子（6 个）', '🐙', 12.9, 360, { desc: '木鱼花 + 沙拉酱', sales: 760 })
        ]
      },
      {
        cat: '夜市小吃', hint: '',
        items: [
          window.D('night-gluten', '烤面筋', '🍢', 5, 220, { desc: '刷酱撒芝麻', sales: 1260 }),
          window.D('night-tofu', '臭豆腐', '🟫', 10.9, 280, { desc: '闻着臭，吃着香', sales: 980 }),
          window.D('night-lengmian', '烤冷面', '🍳', 8.9, 340, { desc: '加蛋加肠', sales: 1120 }),
          window.D('night-set', '夜市套餐', '🍱', 32.9, 980, { desc: '鱿鱼 + 臭豆腐 + 面筋 + 大白梨', tag: '划算', sales: 420, orig: 41.7 })
        ]
      }
    ]
  },

  {
    id: 'm34',
    name: '鲜目录寿司',
    branch: '日料店',
    cats: ['jp'],
    rating: 4.7,
    rateCount: 1280,
    monthSales: 800,
    dist: 3.3,
    eta: 35,
    fee: 4,
    min: 30,
    pack: 2,
    service: '美团专送',
    brand: true,
    emojis: ['🍣', '🍱', '🍤', '🥢'],
    art: ['#dbe8f7', '#7e9fc9'],
    promoTiers: [{ need: 40, off: 8 }, { need: 80, off: 20 }],
    tags: ['满40减8', '日料', '现做寿司', '美团专送'],
    coupons: [{ amount: 6, min: 48, title: '一人食日料券' }],
    notice: '寿司现做，三文鱼是当天到货。生食建议尽快吃，收到后不要放太久。',
    address: '沈阳市和平区太原街 86 号 日料街 2F',
    facets: ['当日到货', '现做寿司', '一人食友好'],
    menu: [
      {
        cat: '寿司刺身', hint: '现做，尽快吃',
        items: [
          window.D('jp-salmon', '三文鱼寿司（8 贯）', '🍣', 38.9, 420, { desc: '厚切三文鱼，油脂很足', tag: '招牌', sales: 760 }),
          window.D('jp-tempura', '天妇罗拼盘', '🍤', 28.9, 520, { desc: '虾 + 蔬菜，蘸天汁', sales: 420 }),
          window.D('jp-seaweed', '海草沙拉', '🥗', 8, 80, { desc: '酸甜爽口', sales: 860 })
        ]
      },
      {
        cat: '主食锅物', hint: '',
        items: [
          window.D('jp-eel', '鳗鱼饭', '🍱', 42.9, 760, { desc: '蒲烧鳗鱼，酱汁很香', sales: 640 }),
          window.D('jp-sukiyaki', '寿喜锅', '🍲', 58, 920, { desc: '肥牛 + 白菜 + 豆腐 + 魔芋丝', sales: 320 }),
          window.D('jp-miso', '味增汤', '🥣', 5, 80, { desc: '海带豆腐味增汤', sales: 980 }),
          window.D('jp-set', '双人套餐', '🍱', 98, 1560, { desc: '寿司 16 贯 + 鳗鱼饭 + 天妇罗 + 2 味增汤', tag: '超值', sales: 260, orig: 128 })
        ]
      }
    ]
  },

  {
    id: 'm35',
    name: '老饭盒',
    branch: '东北盒饭',
    cats: ['db', 'fast'],
    rating: 4.6,
    rateCount: 3860,
    monthSales: 2600,
    dist: 1.8,
    eta: 25,
    fee: 2,
    min: 15,
    pack: 1,
    service: '美团专送',
    brand: false,
    emojis: ['🍱', '🍖', '🍆', '🍚'],
    art: ['#f2e2bc', '#b89758'],
    promoTiers: [{ need: 20, off: 4 }, { need: 35, off: 8 }],
    tags: ['满20减4', '东北盒饭', '家常菜', '美团专送'],
    coupons: [{ amount: 3, min: 20, title: '干饭人红包' }],
    notice: '盒饭是现炒的，米饭管够。锅包肉和溜肉段都是沈阳做法，酸甜口。',
    address: '沈阳市沈河区小西路 44 号 老饭盒',
    facets: ['现炒', '米饭管够', '打工人食堂'],
    menu: [
      {
        cat: '招牌盒饭', hint: '一荤一素，米饭管够',
        items: [
          window.D('box-guobaorou', '锅包肉盒饭', '🍱', 20.9, 820, { desc: '锅包肉 + 时蔬 + 米饭', tag: '招牌', sales: 1860, specs: [window.SP.multi('add', '加菜', [['加鸡腿', 8], ['加卤蛋', 2], ['加米饭', 2]])] }),
          window.D('box-liurou', '溜肉段盒饭', '🍖', 19.9, 800, { desc: '溜肉段 + 地三鲜 + 米饭', sales: 1460 }),
          window.D('box-disandian', '地三鲜盒饭', '🍆', 16.9, 620, { desc: '地三鲜 + 米饭，素的也香', sales: 980 }),
          window.D('box-tomato', '西红柿鸡蛋盒饭', '🍅', 15.9, 560, { desc: '家常味道', sales: 1260 }),
          window.D('box-double', '双拼盒饭', '🍱', 22.9, 900, { desc: '锅包肉 + 溜肉段，两种都吃到', tag: '满足', sales: 760 })
        ]
      },
      {
        cat: '加菜汤水', hint: '',
        items: [
          window.D('box-chicken', '加鸡腿', '🍗', 8, 260, { desc: '卤鸡腿，很大一只', sales: 1680 }),
          window.D('box-soup', '酸菜汤', '🥣', 5, 80, { desc: '解腻，热乎的', sales: 1120 })
        ]
      }
    ]
  }
);
