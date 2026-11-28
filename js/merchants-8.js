/* ============================================================
   果果食光 · 商家数据 8 / 8
   小胖麻辣拌 · 螺霸王 · 三养火鸡面 · 马路边边
   疆味炒米粉 · 老北市糖葫芦 · 周黑鸭 · 紫燕百味鸡
   ============================================================ */
window.MERCHANTS = window.MERCHANTS || [];

window.MERCHANTS.push(
  {
    id: 'm41',
    name: '小胖麻辣拌',
    branch: '铁西店',
    cats: ['mabn'],
    rating: 4.7,
    rateCount: 1860,
    monthSales: 1680,
    dist: 2.8,
    eta: 31,
    fee: 3,
    min: 18,
    pack: 1,
    service: '美团专送',
    brand: false,
    emojis: ['🥘', '🌶️', '🍗', '🥬'],
    art: ['#ffddb5', '#e87538'],
    promoTiers: [{ need: 25, off: 6 }, { need: 45, off: 12 }],
    tags: ['满25减6', '铁西老店', '麻辣拌', '美团专送'],
    coupons: [{ amount: 4, min: 30, title: '铁西老铁券' }],
    notice: '小胖家的麻酱是秘制的，偏甜口。默认微辣，重辣请备注。',
    address: '沈阳市铁西区兴华街 44 号 小胖麻辣拌',
    facets: ['铁西老店', '秘制麻酱', '分量大'],
    menu: [
      {
        cat: '招牌必点', hint: '沈阳人自己的沙拉',
        items: [
          window.D('xp-custom', '自选麻辣拌（8 样）', '🥘', 17.8, 660, {
            desc: '8 样自选 + 秘制麻酱，偏甜口', tag: '招牌', sales: 980,
            specs: [
              window.SP.taste(['经典麻辣', '酸甜微辣', '麻酱浓香', '甜辣'], 1),
              window.SP.spicy(['不辣', '微辣', '中辣', '重辣'], 1),
              window.SP.multi('add', '加料', [['鸡架', 8], ['午餐肉', 6], ['蟹棒', 4], ['宽粉', 2]])
            ]
          }),
          window.D('xp-jijia', '拌鸡架', '🍗', 12.9, 380, { desc: '沈阳人的下酒菜，甜辣口', sales: 760, specs: [window.SP.spicy(['微辣', '中辣', '重辣'], 1)] }),
          window.D('xp-set', '单人豪华套餐', '🍱', 29.9, 980, { desc: '自选 10 样 + 鸡架 + 酸梅汤', tag: '满足', sales: 520, orig: 36.8 }),
          window.D('xp-kuanfen', '宽粉', '🍥', 5, 180, { desc: '吸满麻酱', sales: 760 }),
          window.D('xp-tudou', '土豆片', '🥔', 4, 120, { desc: '脆土豆片', sales: 620 }),
          window.D('xp-doupi', '豆皮', '🟨', 4, 150, { desc: '吸汁', sales: 560 }),
          window.D('xp-drink', '冰镇酸梅汤', '🥤', 5, 120, { desc: '解辣', sales: 680 })
        ]
      }
    ]
  },

  {
    id: 'm42',
    name: '螺霸王螺蛳粉',
    branch: '太原街店',
    cats: ['lsf'],
    rating: 4.6,
    rateCount: 4260,
    monthSales: 3200,
    dist: 2.6,
    eta: 32,
    fee: 3,
    min: 20,
    pack: 1,
    service: '美团专送',
    brand: true,
    emojis: ['🍜', '🌶️', '🥚', '🎋'],
    art: ['#f2d6a0', '#bd873e'],
    promoTiers: [{ need: 30, off: 8 }, { need: 55, off: 16 }],
    tags: ['满30减8', '螺蛳粉', '加臭加辣', '美团专送'],
    coupons: [{ amount: 5, min: 35, title: '嗦粉快乐券' }],
    notice: '汤底是螺蛳和猪骨熬的，酸笋独立包装。加臭加辣请备注，骑手会感谢你的体谅。',
    address: '沈阳市和平区太原街 88 号 万达广场 3F',
    facets: ['柳州直供', '酸笋独立装', '汤底现熬'],
    menu: [
      {
        cat: '螺蛳粉', hint: '闻着上头',
        items: [
          window.D('lbw-classic', '经典螺蛳粉', '🍜', 15.9, 760, {
            desc: '酸笋 + 腐竹 + 花生 + 木耳', tag: '招牌', sales: 1860,
            specs: [
              window.SP.spicy(['微辣', '中辣', '特辣'], 1),
              window.SP.multi('add', '加料', [['炸蛋', 4], ['鸭脚', 7], ['酸笋', 3], ['腐竹', 3]])
            ]
          }),
          window.D('lbw-smelly', '加臭加辣螺蛳粉', '🌶️', 18.9, 820, { desc: '双倍酸笋，勇者限定', sales: 980, specs: [window.SP.spicy(['中辣', '特辣', '变态辣'], 1)] }),
          window.D('lbw-tomato', '番茄螺蛳粉', '🍅', 19.9, 740, { desc: '不臭的螺蛳粉，入门友好', sales: 640 }),
          window.D('lbw-dry', '干捞螺蛳粉', '🥢', 20.9, 780, { desc: '没有汤，更浓', sales: 420 }),
          window.D('lbw-set', '双人嗦粉套餐', '🍲', 38.9, 1560, { desc: '2 碗经典 + 2 炸蛋 + 2 豆奶', tag: '划算', sales: 320, orig: 46.8 }),
          window.D('lbw-egg', '炸蛋', '🥚', 4, 160, { desc: '吸满汤汁', sales: 1260 }),
          window.D('lbw-milk', '冰豆奶', '🥛', 5, 130, { desc: '解辣', sales: 860 })
        ]
      }
    ]
  },

  {
    id: 'm43',
    name: '三养火鸡面',
    branch: '深夜食堂',
    cats: ['hjm'],
    rating: 4.6,
    rateCount: 1680,
    monthSales: 1200,
    dist: 2.2,
    eta: 25,
    fee: 2.5,
    min: 18,
    pack: 1,
    service: '美团专送',
    brand: true,
    emojis: ['🌶️', '🍜', '🧀', '🍗'],
    art: ['#ffc9b8', '#e84f34'],
    promoTiers: [{ need: 25, off: 5 }, { need: 45, off: 12 }],
    tags: ['满25减5', '火鸡面', '深夜食堂', '美团专送'],
    coupons: [{ amount: 4, min: 30, title: '辣哭别找我券' }],
    notice: '辣度真的会辣哭，牛奶请自备。芝士可以救命，建议加一份。',
    address: '沈阳市和平区南京南街 22 号 深夜食堂 1F',
    facets: ['韩国原装面饼', '辣度分级', '深夜营业'],
    menu: [
      {
        cat: '火鸡面', hint: '辣度自选',
        items: [
          window.D('sy-origin', '经典火鸡面', '🌶️', 13.9, 650, { desc: '甜辣，越吃越上头', tag: '招牌', sales: 860, specs: [window.SP.spicy(['1x 温柔', '2x 中辣', '3x 变态辣'], 0), window.SP.multi('add', '加料', [['芝士', 4], ['煎蛋', 3], ['年糕', 5]])] }),
          window.D('sy-cheese', '芝士火鸡面', '🧀', 18.9, 820, { desc: '厚芝士，辣度被温柔化解', sales: 640 }),
          window.D('sy-cream', '奶油火鸡面', '🍼', 17.9, 780, { desc: '奶油白酱，奶香很足', sales: 420 }),
          window.D('sy-jjajang', '炸酱火鸡面', '🍝', 17.9, 720, { desc: '炸酱 + 火鸡面，黑乎乎的香', sales: 320 }),
          window.D('sy-chicken', '火鸡面 + 炸鸡', '🍗', 32.9, 1180, { desc: '一碗面 + 半只炸鸡', tag: '套餐', sales: 260 }),
          window.D('sy-coke', '冰可乐', '🥤', 4, 140, { desc: '解辣', sales: 760 })
        ]
      }
    ]
  },

  {
    id: 'm44',
    name: '马路边边串串香',
    branch: '中街店',
    cats: ['cc'],
    rating: 4.7,
    rateCount: 2880,
    monthSales: 1600,
    dist: 2.9,
    eta: 35,
    fee: 4,
    min: 30,
    pack: 2,
    service: '美团专送',
    brand: true,
    emojis: ['🍢', '🌶️', '🥘', '🥛'],
    art: ['#ffcf9a', '#d85a2a'],
    promoTiers: [{ need: 50, off: 12 }, { need: 80, off: 24 }],
    tags: ['满50减12', '成都串串', '夜宵', '美团专送'],
    coupons: [{ amount: 8, min: 68, title: '撸串红包' }],
    notice: '锅底和串串分装，回家煮 3 分钟。蘸碟是干碟 + 油碟双拼。',
    address: '沈阳市沈河区中街路 120 号 马路边边',
    facets: ['成都风味', '牛油锅底', '串串现穿'],
    menu: [
      {
        cat: '锅底串串', hint: '',
        items: [
          window.D('mlb-pot', '红油锅底', '🌶️', 12, 280, { desc: '牛油现炒', tag: '必点', sales: 860, specs: [window.SP.spicy(['微辣', '中辣', '特辣'], 1)] }),
          window.D('mlb-set', '双人串串套餐', '🍲', 68, 1380, { desc: '锅底 + 30 签 + 毛肚 + 鸭肠 + 2 豆奶', tag: '超值', sales: 320, orig: 88 }),
          window.D('mlb-jun', '小郡肝 20 签', '🍢', 30, 520, { desc: '一把一把才过瘾', sales: 520 }),
          window.D('mlb-beef', '牛肉 10 签', '🥩', 22, 420, { desc: '鲜牛肉现穿', sales: 460 }),
          window.D('mlb-maodu', '毛肚', '🥬', 18, 260, { desc: '七上八下', sales: 380 }),
          window.D('mlb-kuanfen', '宽粉', '🍥', 6, 180, { desc: '吸满红油', sales: 620 }),
          window.D('mlb-milk', '唯怡豆奶', '🥛', 6, 150, { desc: '解辣标配', sales: 720 })
        ]
      }
    ]
  },

  {
    id: 'm45',
    name: '疆味炒米粉',
    branch: '西塔店',
    cats: ['xj'],
    rating: 4.7,
    rateCount: 1260,
    monthSales: 860,
    dist: 3.9,
    eta: 36,
    fee: 4,
    min: 25,
    pack: 1.5,
    service: '美团专送',
    brand: false,
    emojis: ['🍝', '🌶️', '🫓', '🥛'],
    art: ['#ffd39a', '#df6a2a'],
    promoTiers: [{ need: 35, off: 8 }, { need: 60, off: 16 }],
    tags: ['满35减8', '新疆风味', '爆辣', '美团专送'],
    coupons: [{ amount: 5, min: 40, title: '新疆丫头子券' }],
    notice: '米粉是新疆直发，酱是秘制的。爆辣会辣到冒汗，第一次建议微辣。',
    address: '沈阳市和平区西塔街 66 号 疆味小馆',
    facets: ['新疆直发', '秘制酱料', '分量扎实'],
    menu: [
      {
        cat: '炒米粉', hint: '',
        items: [
          window.D('jw-chicken', '鸡肉炒米粉', '🍝', 21.9, 780, { desc: '鸡腿肉 + 芹菜 + 秘制酱', tag: '招牌', sales: 640, specs: [window.SP.spicy(['微辣', '中辣', '爆辣'], 1), window.SP.size([['标准份', 0], ['大份', 4]])] }),
          window.D('jw-beef', '牛肉炒米粉', '🥩', 27.9, 820, { desc: '牛肉粒给得足', sales: 420 }),
          window.D('jw-all', '全家福炒米粉', '🍲', 34.9, 980, { desc: '鸡肉 + 牛肉 + 宽粉', sales: 220 }),
          window.D('jw-dry', '干煸炒米粉', '🥢', 23.9, 760, { desc: '锅气很足', sales: 180 }),
          window.D('jw-nang', '馕', '🫓', 6, 280, { desc: '蘸酱吃', sales: 460 }),
          window.D('jw-yogurt', '新疆酸奶', '🥛', 8, 180, { desc: '解辣', sales: 380 }),
          window.D('jw-samosa', '烤包子（2 个）', '🥟', 10, 360, { desc: '羊肉洋葱馅', sales: 260 })
        ]
      }
    ]
  },

  {
    id: 'm46',
    name: '老北市糖葫芦',
    branch: '夜市摊',
    cats: ['thl'],
    rating: 4.8,
    rateCount: 2860,
    monthSales: 980,
    dist: 2.4,
    eta: 26,
    fee: 2.5,
    min: 12,
    pack: 0.5,
    service: '商家配送',
    brand: false,
    emojis: ['🍡', '🍓', '🍇', '🍠'],
    art: ['#ffd0d2', '#d93a42'],
    promoTiers: [{ need: 18, off: 3 }, { need: 30, off: 6 }],
    tags: ['满18减3', '老北市', '手工现蘸', '商家配送'],
    coupons: [{ amount: 2, min: 18, title: '小时候的甜' }],
    notice: '糖壳是现熬的，山楂去核。收到当天吃，糖壳最脆。',
    address: '沈阳市和平区老北市 夜市 18 号摊',
    facets: ['老北市夜市', '山楂去核', '手工现蘸'],
    menu: [
      {
        cat: '糖葫芦', hint: '',
        items: [
          window.D('lbs-shanzha', '山楂糖葫芦', '🍡', 6, 180, { desc: '经典款，糖壳薄脆', tag: '招牌', sales: 1260, specs: [window.SP.size([['小串 6 颗', 0], ['大串 9 颗', 3]])] }),
          window.D('lbs-strawberry', '草莓糖葫芦', '🍓', 12, 210, { desc: '整颗草莓', sales: 760 }),
          window.D('lbs-grape', '葡萄糖葫芦', '🍇', 10, 190, { desc: '无籽葡萄', sales: 420 }),
          window.D('lbs-mix', '什锦糖葫芦', '🍡', 12, 220, { desc: '山楂 + 草莓 + 葡萄', sales: 380 }),
          window.D('lbs-snowball', '糖雪球', '❄️', 8, 260, { desc: '糖霜山楂', sales: 320 }),
          window.D('lbs-sweetpotato', '烤红薯', '🍠', 9.9, 320, { desc: '流蜜黄心', sales: 520 }),
          window.D('lbs-pear', '热梨汤', '🍐', 8, 120, { desc: '热乎的，润嗓子', sales: 260 })
        ]
      }
    ]
  },

  {
    id: 'm47',
    name: '周黑鸭',
    branch: '中街店',
    cats: ['ya'],
    rating: 4.8,
    rateCount: 6800,
    monthSales: 3860,
    dist: 0.7,
    eta: 21,
    fee: 2.5,
    min: 20,
    pack: 1,
    service: '美团专送',
    brand: true,
    emojis: ['🦆', '🌶️', '🍢', '🥤'],
    art: ['#f0cf9f', '#a8502b'],
    promoTiers: [{ need: 25, off: 5 }, { need: 45, off: 12 }],
    tags: ['满25减5', '周黑鸭', '甜辣', '美团专送'],
    coupons: [{ amount: 4, min: 30, title: '追剧必备券' }],
    notice: '甜辣口，越啃越上头。鸭脖都是当天卤的，真空装。',
    address: '沈阳市沈河区中街路 88 号 新玛特 B1',
    facets: ['当天现卤', '甜辣口', '真空锁鲜'],
    menu: [
      {
        cat: '招牌鸭货', hint: '',
        items: [
          window.D('zh-neck', '甜辣鸭脖（200g）', '🦆', 19.9, 460, { desc: '肉厚，甜辣', tag: '招牌', sales: 1860, specs: [window.SP.spicy(['微辣', '中辣', '特辣'], 0)] }),
          window.D('zh-lock', '鸭锁骨（200g）', '🍗', 17.9, 430, { desc: '啃着很爽', sales: 980 }),
          window.D('zh-foot', '鸭掌（150g）', '🦶', 20.9, 390, { desc: '脱骨，胶质满满', sales: 760 }),
          window.D('zh-intestine', '鸭肠（100g）', '🍜', 16.9, 260, { desc: '脆爽', sales: 520 }),
          window.D('zh-head', '鸭头（2 个）', '🦆', 13.9, 300, { desc: '老饕最爱', sales: 320 }),
          window.D('zh-maodu', '素毛肚（150g）', '🥬', 9.9, 180, { desc: '魔芋做的，脆', sales: 860 }),
          window.D('zh-platter', '甜辣拼盘', '🍱', 42.9, 980, { desc: '鸭脖 + 锁骨 + 鸭掌 + 藕片', tag: '超值', sales: 260, orig: 52.6 }),
          window.D('zh-drink', '酸梅汤', '🥤', 5, 120, { desc: '解辣', sales: 680 })
        ]
      }
    ]
  },

  {
    id: 'm48',
    name: '紫燕百味鸡',
    branch: '卤味店',
    cats: ['ya', 'db'],
    rating: 4.7,
    rateCount: 3260,
    monthSales: 1800,
    dist: 1.5,
    eta: 26,
    fee: 2.5,
    min: 20,
    pack: 1,
    service: '美团专送',
    brand: true,
    emojis: ['🍗', '🌶️', '🥬', '🍚'],
    art: ['#f0d3aa', '#a96b34'],
    promoTiers: [{ need: 25, off: 5 }, { need: 50, off: 12 }],
    tags: ['满25减5', '紫燕', '夫妻肺片', '美团专送'],
    coupons: [{ amount: 4, min: 32, title: '卤味拼盘券' }],
    notice: '夫妻肺片是现拌的，红油很香。藤椒鸡麻味足，不能吃麻请备注。',
    address: '沈阳市沈河区大西路 20 号 紫燕百味鸡',
    facets: ['现拌夫妻肺片', '卤味老店', '下饭'],
    menu: [
      {
        cat: '招牌卤味', hint: '',
        items: [
          window.D('zy-feipian', '夫妻肺片', '🥩', 29.9, 460, { desc: '牛肉 + 牛杂 + 红油花生', tag: '招牌', sales: 1260, specs: [window.SP.spicy(['微辣', '中辣', '重辣'], 1)] }),
          window.D('zy-tengjiao', '藤椒鸡', '🌶️', 32.9, 520, { desc: '麻香清爽', sales: 860 }),
          window.D('zy-beef', '卤牛肉（150g）', '🥩', 29.9, 320, { desc: '牛腱子，切片', sales: 620 }),
          window.D('zy-wing', '卤鸭翅（4 个）', '🍗', 15.9, 380, { desc: '卤得很透', sales: 760 }),
          window.D('zy-seaweed', '海带结', '🌿', 8.9, 80, { desc: '脆爽，解腻', sales: 520 }),
          window.D('zy-ou', '卤藕片', '🪷', 8.9, 150, { desc: '脆藕', sales: 460 }),
          window.D('zy-platter', '卤味拼盘', '🍱', 49.9, 980, { desc: '夫妻肺片 + 藤椒鸡 + 海带 + 藕片', tag: '超值', sales: 220, orig: 68.6 }),
          window.D('zy-rice', '米饭', '🍚', 2, 230, { desc: '下饭', sales: 860 })
        ]
      }
    ]
  }
);
