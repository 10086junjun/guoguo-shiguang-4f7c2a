/* ============================================================
   果果食光 · 商家数据 4 / 6
   张亮麻辣烫 · 李连贵 · 老边饺子 · 马家烧麦
   西塔大冷面 · 韩都烤肉 · 川味小馆 · 小龙坎火锅菜
   ============================================================ */
window.MERCHANTS = window.MERCHANTS || [];

window.MERCHANTS.push(
  {
    id: 'm15',
    name: '张亮麻辣烫',
    branch: '中街店',
    cats: ['mlt', 'fast'],
    rating: 4.7,
    rateCount: 6820,
    monthSales: 5280,
    dist: 1.9,
    eta: 29,
    fee: 2.5,
    min: 20,
    pack: 1,
    service: '美团专送',
    brand: true,
    emojis: ['🍲', '🌶️', '🥬', '🍜'],
    art: ['#ffd6c0', '#e8663a'],
    promoTiers: [{ need: 30, off: 8 }, { need: 50, off: 15 }, { need: 80, off: 28 }],
    tags: ['满30减8', '神券', '自选麻辣烫', '美团专送'],
    coupons: [{ amount: 5, min: 38, title: '麻辣烫自由券' }],
    notice: '骨汤每天现熬，麻酱是二八酱。不能吃辣可以选番茄或菌汤，备注都会看。',
    address: '沈阳市沈河区中街路 128 号 商业城 B1',
    facets: ['月售 5000+', '骨汤现熬', '自选称重'],
    menu: [
      {
        cat: '招牌麻辣烫', hint: '自选才叫麻辣烫',
        items: [
          window.D('zlm-custom', '自选麻辣烫', '🍲', 18.8, 620, {
            desc: '6 样自选 + 主食，骨汤打底', tag: '招牌', sales: 3860, orig: 22.8,
            specs: [
              window.SP.taste(['经典麻辣', '番茄浓汤', '菌菇清汤', '酸辣金汤'], 1),
              window.SP.spicy(['不辣', '微辣', '中辣', '重辣'], 1),
              window.SP.single('staple', '主食', [['宽粉', 0], ['牛筋面', 0], ['方便面', 0], ['米饭', 0]], 0)
            ]
          }),
          window.D('zlm-single', '单人解馋套餐', '🍱', 29.9, 820, { desc: '自选 8 样 + 饮品，一个人也丰盛', tag: '热销', sales: 1620, orig: 36 }),
          window.D('zlm-double', '双人麻辣烫套餐', '🥘', 58, 1560, { desc: '自选 16 样 + 双主食 + 2 饮品', tag: '超值', sales: 680, orig: 72 })
        ]
      },
      {
        cat: '自选加菜', hint: '想吃什么加什么',
        items: [
          window.D('zlm-kuanfen', '宽粉', '🍥', 5, 180, { desc: '东北宽粉，吸汤', sales: 1260 }),
          window.D('zlm-tudou', '土豆片', '🥔', 4, 120, { desc: '厚切，煮久一点更绵', sales: 1100 }),
          window.D('zlm-ou', '藕片', '🪷', 5, 90, { desc: '脆藕', sales: 860 }),
          window.D('zlm-doupi', '豆皮', '🟨', 4, 150, { desc: '吸满汤汁', sales: 980 }),
          window.D('zlm-yuwan', '鱼丸', '⚪', 6, 160, { desc: '手打鱼丸', sales: 760 }),
          window.D('zlm-lunch', '午餐肉', '🥓', 8, 240, { desc: '厚切午餐肉', sales: 920 }),
          window.D('zlm-beef', '肥牛卷', '🥩', 12, 320, { desc: '雪花肥牛', sales: 680 }),
          window.D('zlm-greens', '青菜拼盘', '🥬', 6, 60, { desc: '三种时令青菜', sales: 720 }),
          window.D('zlm-noodle', '牛筋面', '🍜', 3, 210, { desc: '筋道，建议加一份', sales: 1380 })
        ]
      },
      {
        cat: '饮品', hint: '',
        items: [
          window.D('zlm-drink', '冰镇酸梅汤', '🥤', 5, 120, { desc: '解辣神器', sales: 1120 })
        ]
      }
    ]
  },

  {
    id: 'm16',
    name: '李连贵熏肉大饼',
    branch: '沈阳老店',
    cats: ['db'],
    rating: 4.8,
    rateCount: 4260,
    monthSales: 3180,
    dist: 2.4,
    eta: 30,
    fee: 3,
    min: 20,
    pack: 1,
    service: '美团专送',
    brand: true,
    emojis: ['🥙', '🥩', '🧅', '🥣'],
    art: ['#f0d6a8', '#b87a3d'],
    promoTiers: [{ need: 25, off: 5 }, { need: 50, off: 12 }, { need: 80, off: 20 }],
    tags: ['满25减5', '老字号', '沈阳必吃', '美团专送'],
    coupons: [{ amount: 4, min: 30, title: '老味道专享券' }],
    notice: '熏肉是老汤熏的，大饼现烙。饼和肉分装，回家把肉夹进饼里，趁热吃。',
    address: '沈阳市沈河区中街路 58 号 老字号一条街',
    facets: ['百年老店', '现烙大饼', '沈阳人的早午餐'],
    menu: [
      {
        cat: '招牌套餐', hint: '一张饼夹二两肉',
        items: [
          window.D('llg-bing', '熏肉大饼', '🥙', 18.9, 680, {
            desc: '熏肉 100g + 现烙大饼 + 葱丝面酱', tag: '招牌', sales: 2860, orig: 22.9,
            specs: [
              window.SP.size([['标准（100g肉）', 0], ['加肉（150g）', 8], ['双人份', 18]]),
              window.SP.multi('add', '加料', [['加饼', 2], ['加葱丝', 1], ['加熏肚', 8]])
            ]
          }),
          window.D('llg-platter', '熏肉拼盘', '🥩', 32.9, 780, { desc: '熏肉 + 熏肚 + 熏肠，配大饼', tag: '满足', sales: 960 }),
          window.D('llg-set', '熏肉大饼套餐', '🍱', 32.9, 980, { desc: '熏肉大饼 + 蛋花汤 + 拍黄瓜', tag: '划算', sales: 1200, orig: 38.9 })
        ]
      },
      {
        cat: '单点', hint: '',
        items: [
          window.D('llg-meat', '熏肉（150g）', '🥩', 24.9, 520, { desc: '老汤熏制，肥瘦相间', sales: 860 }),
          window.D('llg-dabing', '现烙大饼', '🫓', 4, 280, { desc: '外酥里软，层次分明', sales: 1680 }),
          window.D('llg-soup', '蛋花汤', '🥣', 5, 90, { desc: '清淡，配饼刚好', sales: 1120 }),
          window.D('llg-cucumber', '拍黄瓜', '🥒', 8, 60, { desc: '蒜香，解腻', sales: 760 }),
          window.D('llg-tripe', '熏肚（150g）', '🍢', 26.9, 380, { desc: '脆嫩，越嚼越香', sales: 420 })
        ]
      }
    ]
  },

  {
    id: 'm17',
    name: '老边饺子',
    branch: '中街店',
    cats: ['db'],
    rating: 4.8,
    rateCount: 3980,
    monthSales: 2710,
    dist: 1.7,
    eta: 29,
    fee: 2.5,
    min: 20,
    pack: 1,
    service: '美团专送',
    brand: true,
    emojis: ['🥟', '🍲', '🥢', '🍚'],
    art: ['#f3e2b8', '#b8a35a'],
    promoTiers: [{ need: 30, off: 7 }, { need: 60, off: 15 }, { need: 90, off: 25 }],
    tags: ['满30减7', '百年老字号', '现包现煮', '美团专送'],
    coupons: [{ amount: 5, min: 40, title: '饺子就酒券' }],
    notice: '饺子现包现煮，皮薄馅大。锅包肉是现炸的，收到如果不脆，空气炸锅 3 分钟救一下。',
    address: '沈阳市沈河区中街路 88 号 老边饺子馆',
    facets: ['百年老字号', '现包现煮', '东北人的乡愁'],
    menu: [
      {
        cat: '手工水饺', hint: '20 个一份',
        items: [
          window.D('lb-jz', '猪肉白菜水饺（20 个）', '🥟', 18.9, 620, {
            desc: '猪肉白菜，经典中的经典', tag: '招牌', sales: 2160,
            specs: [window.SP.taste(['水煮', '煎饺'], 0)]
          }),
          window.D('lb-sanxian', '三鲜水饺（20 个）', '🦐', 24.9, 600, { desc: '虾仁 + 猪肉 + 韭菜', sales: 1120 }),
          window.D('lb-suancai', '酸菜猪肉水饺（20 个）', '🥬', 19.9, 610, { desc: '东北酸菜，油滋啦一拌', sales: 1460 }),
          window.D('lb-set', '饺子套餐', '🍱', 36.9, 960, { desc: '猪肉白菜 + 三鲜各半份 + 拍黄瓜 + 酸梅汤', tag: '划算', sales: 620, orig: 44 })
        ]
      },
      {
        cat: '东北硬菜', hint: '',
        items: [
          window.D('lb-guobaorou', '锅包肉', '🍖', 32.9, 880, { desc: '老式糖醋汁，外酥里嫩', tag: '必点', sales: 1680 }),
          window.D('lb-xunji', '熏鸡（半只）', '🐔', 28.9, 620, { desc: '果木熏，皮亮肉嫩', sales: 520 }),
          window.D('lb-dagu', '酱大骨（2 块）', '🍖', 26.9, 680, { desc: '骨髓都香', sales: 740 }),
          window.D('lb-liangcai', '拌菜拼盘', '🥗', 12.9, 120, { desc: '拍黄瓜 + 拉皮 + 花生米', sales: 860 })
        ]
      }
    ]
  },

  {
    id: 'm18',
    name: '马家烧麦',
    branch: '清真老店',
    cats: ['qz', 'db'],
    rating: 4.8,
    rateCount: 2260,
    monthSales: 1800,
    dist: 2.0,
    eta: 28,
    fee: 3,
    min: 18,
    pack: 1,
    service: '美团专送',
    brand: true,
    emojis: ['🥟', '🐑', '🥣', '🫓'],
    art: ['#e9ddb8', '#a78b4e'],
    promoTiers: [{ need: 25, off: 5 }, { need: 45, off: 10 }],
    tags: ['满25减5', '清真老字号', '烧麦', '美团专送'],
    coupons: [{ amount: 4, min: 28, title: '清真老味道' }],
    notice: '牛肉烧麦现包现蒸，皮薄得能看见馅。羊汤每天熬，喝完胃里暖。',
    address: '沈阳市沈河区小北街 60 号 马家烧麦馆',
    facets: ['清真', '现包现蒸', '羊汤每天熬'],
    menu: [
      {
        cat: '烧麦', hint: '皮薄馅足',
        items: [
          window.D('mj-shaomai', '牛肉烧麦', '🥟', 18.9, 520, {
            desc: '8 个一笼，牛肉大葱馅', tag: '招牌', sales: 1860,
            specs: [window.SP.size([['8 个', 0], ['12 个', 6], ['16 个', 12]])]
          }),
          window.D('mj-yang', '羊肉烧麦', '🐑', 22.9, 560, { desc: '羊肉胡萝卜馅，不膻', sales: 980 }),
          window.D('mj-beef', '酱牛肉（150g）', '🥩', 29.9, 320, { desc: '牛腱子，切片装', sales: 760 }),
          window.D('mj-set', '烧麦套餐', '🍱', 32.9, 900, { desc: '牛肉烧麦 8 个 + 羊汤 + 小菜', tag: '划算', sales: 640, orig: 36.8 })
        ]
      },
      {
        cat: '汤和小菜', hint: '',
        items: [
          window.D('mj-tang', '羊汤', '🥣', 12.9, 260, { desc: '奶白汤底，撒香菜', sales: 1120 }),
          window.D('mj-beizi', '焙子', '🫓', 4, 240, { desc: '配羊汤，泡着吃', sales: 880 }),
          window.D('mj-xiaocai', '小菜', '🥗', 6, 60, { desc: '拌萝卜丝，解腻', sales: 760 })
        ]
      }
    ]
  },

  {
    id: 'm19',
    name: '西塔大冷面',
    branch: '西塔街店',
    cats: ['han', 'mian'],
    rating: 4.7,
    rateCount: 4680,
    monthSales: 2100,
    dist: 3.8,
    eta: 35,
    fee: 4,
    min: 25,
    pack: 1.5,
    service: '美团专送',
    brand: true,
    emojis: ['🍜', '🥩', '🌶️', '🍶'],
    art: ['#d8e3f0', '#7a93b5'],
    promoTiers: [{ need: 30, off: 6 }, { need: 60, off: 15 }, { need: 90, off: 25 }],
    tags: ['满30减6', '西塔老店', '朝鲜族', '美团专送'],
    coupons: [{ amount: 5, min: 40, title: '冷面配烤肉券' }],
    notice: '冷面现压，汤是冰镇的。烤肉和冷面分装，回家先喝一口汤，整个人都醒了。',
    address: '沈阳市和平区西塔街 88 号 西塔大冷面',
    facets: ['西塔老店', '现压冷面', '冰镇汤底'],
    menu: [
      {
        cat: '冷面', hint: '汤是冰的',
        items: [
          window.D('xt-lengmian', '现压冷面', '🍜', 18.9, 580, {
            desc: '荞麦冷面 + 牛肉片 + 苹果 + 鸡蛋', tag: '招牌', sales: 2680,
            specs: [
              window.SP.taste(['酸甜口', '咸鲜口'], 0),
              window.SP.multi('add', '加料', [['牛肉', 8], ['鸡蛋', 2], ['黄瓜', 1], ['辣白菜', 3]])
            ]
          }),
          window.D('xt-ban', '拌冷面', '🥢', 20.9, 620, { desc: '没有汤，辣酱拌开，更够味', sales: 980 }),
          window.D('xt-set', '冷面套餐', '🍱', 39.9, 1080, { desc: '冷面 + 烤牛肉 + 辣白菜', tag: '热销', sales: 640, orig: 48 })
        ]
      },
      {
        cat: '西塔特色', hint: '',
        items: [
          window.D('xt-beef', '烤牛肉', '🥩', 42.9, 720, { desc: '现烤，配洋葱和生菜', sales: 860 }),
          window.D('xt-mingtai', '明太鱼', '🐟', 28.9, 320, { desc: '手撕明太鱼，配啤酒', sales: 420 }),
          window.D('xt-paocai', '辣白菜', '🌶️', 8.9, 80, { desc: '自家腌的，酸辣脆', sales: 1120 }),
          window.D('xt-mijiu', '延边米酒', '🍶', 12.9, 180, { desc: '酸甜，冰镇', sales: 560 })
        ]
      }
    ]
  },

  {
    id: 'm20',
    name: '韩都烤肉',
    branch: '西塔店',
    cats: ['han'],
    rating: 4.6,
    rateCount: 2880,
    monthSales: 1600,
    dist: 4.0,
    eta: 38,
    fee: 4.5,
    min: 40,
    pack: 2,
    service: '美团专送',
    brand: true,
    emojis: ['🥘', '🥩', '🧅', '🍶'],
    art: ['#f6d0b8', '#b8503c'],
    promoTiers: [{ need: 60, off: 15 }, { need: 100, off: 30 }, { need: 150, off: 50 }],
    tags: ['满60减15', '西塔烤肉', '夜宵', '美团专送'],
    coupons: [{ amount: 10, min: 88, title: '烤肉聚会券' }],
    notice: '烤肉是腌制好的生肉，回家用平底锅煎就能吃。生菜和蘸料都配好，别煎太久。',
    address: '沈阳市和平区西塔街 120 号 韩都烤肉',
    facets: ['西塔老牌', '肉品腌制', '营业到凌晨'],
    menu: [
      {
        cat: '招牌烤肉', hint: '回家煎一下就能吃',
        items: [
          window.D('hd-pork', '秘制五花肉', '🥓', 38.9, 820, { desc: '厚切五花，腌了 12 小时', tag: '招牌', sales: 1680 }),
          window.D('hd-rib', '牛肋条', '🥩', 48.9, 680, { desc: '雪花纹理，烤到七分熟', sales: 980 }),
          window.D('hd-set', '烤肉套餐', '🍱', 88, 1680, { desc: '五花 + 牛肋条 + 生菜 + 蘸料 + 2 米饭', tag: '满足', sales: 560, orig: 108 }),
          window.D('hd-double', '双人聚会套餐', '🥘', 128, 2380, { desc: '三种肉 + 部队锅 + 冷面 + 2 饮料', tag: '超值', sales: 320, orig: 158 })
        ]
      },
      {
        cat: '主食小菜', hint: '',
        items: [
          window.D('hd-bibimbap', '石锅拌饭', '🍚', 22.9, 680, { desc: '现做，锅巴很香', sales: 760 }),
          window.D('hd-coldnoodle', '冷面', '🍜', 18.9, 520, { desc: '酸甜冰爽', sales: 680 }),
          window.D('hd-kimchi', '辣白菜', '🌶️', 8.9, 80, { desc: '解腻', sales: 980 }),
          window.D('hd-lettuce', '生菜拼盘', '🥬', 6.9, 40, { desc: '包肉吃', sales: 860 })
        ]
      }
    ]
  },

  {
    id: 'm21',
    name: '川味小馆',
    branch: '水煮鱼',
    cats: ['cx'],
    rating: 4.7,
    rateCount: 3860,
    monthSales: 2400,
    dist: 2.9,
    eta: 34,
    fee: 3.5,
    min: 30,
    pack: 2,
    service: '美团专送',
    brand: true,
    emojis: ['🌶️', '🐟', '🥘', '🍚'],
    art: ['#ffcfc0', '#d6452f'],
    promoTiers: [{ need: 40, off: 10 }, { need: 80, off: 22 }, { need: 120, off: 35 }],
    tags: ['满40减10', '川菜', '水煮鱼', '美团专送'],
    coupons: [{ amount: 8, min: 68, title: '下饭红包' }],
    notice: '水煮鱼是现片现做，辣椒和花椒单独装，回家泼热油更香。辣度可选，微辣也很下饭。',
    address: '沈阳市沈河区朝阳街 66 号 川味小馆',
    facets: ['现片活鱼', '辣椒花椒单装', '米饭杀手'],
    menu: [
      {
        cat: '招牌川菜', hint: '米饭要备足',
        items: [
          window.D('cw-fish', '水煮鱼', '🐟', 48.9, 880, {
            desc: '草鱼片 + 豆芽 + 辣椒花椒，热油一泼', tag: '招牌', sales: 1860,
            specs: [
              window.SP.taste(['草鱼', '黑鱼（+10）'], 0),
              window.SP.spicy(['微辣', '中辣', '特辣'], 1)
            ]
          }),
          window.D('cw-maoxuewang', '毛血旺', '🥘', 42.9, 760, { desc: '鸭血 + 毛肚 + 午餐肉 + 黄喉', sales: 1120 }),
          window.D('cw-huiguo', '回锅肉', '🥓', 29.9, 680, { desc: '二刀肉 + 蒜苗，肥而不腻', sales: 980 }),
          window.D('cw-mapotofu', '麻婆豆腐', '🌶️', 19.9, 420, { desc: '麻、辣、烫、香', sales: 1460 }),
          window.D('cw-yuxiang', '鱼香肉丝', '🥢', 26.9, 520, { desc: '酸甜微辣，很下饭', sales: 1260 })
        ]
      },
      {
        cat: '主食饮品', hint: '',
        items: [
          window.D('cw-rice', '米饭', '🍚', 2, 230, { desc: '东北大米', sales: 2680 }),
          window.D('cw-drink', '冰镇酸梅汤', '🥤', 6, 120, { desc: '解辣', sales: 980 }),
          window.D('cw-set', '双人套餐', '🍱', 108, 1780, { desc: '水煮鱼 + 回锅肉 + 麻婆豆腐 + 2 米饭', tag: '超值', sales: 380, orig: 128 })
        ]
      }
    ]
  },

  {
    id: 'm22',
    name: '小龙坎火锅菜',
    branch: '外卖店',
    cats: ['hotpot', 'cx'],
    rating: 4.8,
    rateCount: 2620,
    monthSales: 1500,
    dist: 3.6,
    eta: 36,
    fee: 5,
    min: 50,
    pack: 3,
    service: '美团专送',
    brand: true,
    emojis: ['🫕', '🌶️', '🥩', '🍢'],
    art: ['#ffc9b0', '#c62e1d'],
    promoTiers: [{ need: 80, off: 20 }, { need: 150, off: 45 }],
    tags: ['满80减20', '火锅菜', '夜宵', '美团专送'],
    coupons: [{ amount: 12, min: 128, title: '火锅菜红包' }],
    notice: '牛油锅底单独装，回家加热就能涮。菜品洗净切好，毛肚和鸭肠建议最后下。',
    address: '沈阳市沈河区中街路 168 号 大悦城 5F',
    facets: ['牛油锅底', '菜品洗净切好', '夜宵到 2 点'],
    menu: [
      {
        cat: '火锅菜套餐', hint: '锅底 + 菜 + 蘸料',
        items: [
          window.D('xlk-set', '牛油火锅菜套餐', '🫕', 68, 1280, {
            desc: '锅底 + 毛肚 + 肥牛 + 鸭肠 + 宽粉 + 油碟', tag: '招牌', sales: 1120, orig: 86,
            specs: [window.SP.spicy(['微辣', '中辣', '特辣'], 1)]
          }),
          window.D('xlk-double', '双人火锅菜', '🍲', 128, 2380, {
            desc: '锅底 + 6 荤 6 素 + 2 油碟', tag: '超值', sales: 460, orig: 168,
            specs: [window.SP.spicy(['微辣', '中辣', '特辣'], 1)]
          }),
          window.D('xlk-maodu', '毛肚', '🥬', 25, 180, { desc: '七上八下，脆', sales: 980 }),
          window.D('xlk-yachang', '鸭肠', '🍜', 22, 200, { desc: '处理得很干净', sales: 860 }),
          window.D('xlk-beef', '肥牛卷', '🥩', 32, 320, { desc: '雪花肥牛', sales: 760 }),
          window.D('xlk-shrimp', '虾滑', '🦐', 28, 220, { desc: '手打虾滑', sales: 560 }),
          window.D('xlk-kuanfen', '宽粉', '🍥', 6, 180, { desc: '吸锅底', sales: 1120 }),
          window.D('xlk-oil', '油碟', '🥣', 3, 80, { desc: '香油 + 蒜泥', sales: 1280 })
        ]
      }
    ]
  }
);
