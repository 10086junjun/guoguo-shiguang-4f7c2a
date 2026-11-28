/* ============================================================
   果果食光 · 商家数据 2 / 3
   卤味张 · 新疆炒米粉 · 冰糖葫芦 · 老铁烧烤 · 东北饺子王
   ============================================================ */
window.MERCHANTS = window.MERCHANTS || [];

window.MERCHANTS.push(
  {
    id: 'm6',
    name: '卤味张',
    branch: '老汤卤菜',
    cats: ['ya', 'db'],
    rating: 4.6,
    rateCount: 2340,
    monthSales: 982,
    dist: 1.8,
    eta: 30,
    fee: 2,
    min: 18,
    pack: 1,
    service: '商家配送',
    brand: false,
    emojis: ['🍖', '🥚', '🟫', '🍚'],
    art: ['#e8c9a0', '#a8703d'],
    promoTiers: [{ need: 25, off: 5 }, { need: 45, off: 10 }, { need: 70, off: 18 }],
    tags: ['满25减5', '老汤卤味', '神券', '商家配送'],
    coupons: [{ amount: 3, min: 25, title: '卤味尝鲜券' }],
    notice: '老汤每天续，卤味当天卖完为止；猪蹄建议回家加热 2 分钟，胶质更糯。',
    address: '沈阳市沈河区大西路 23 号 便民市场 12 号铺',
    facets: ['二十年的老汤', '当天现卤', '不卖隔夜'],
    menu: [
      {
        cat: '招牌卤味', hint: '老汤慢卤',
        items: [
          window.D('lu-zhuti', '卤猪蹄', '🍖', 22.9, 520, {
            desc: '软糯脱骨，满满胶质', tag: '招牌', sales: 760,
            specs: [window.SP.size([['半只', 0], ['整只', 20]]), window.SP.spicy(['不辣', '微辣'], 0)]
          }),
          window.D('lu-jizhua', '卤鸡爪（4 只）', '🍗', 15.9, 380, { desc: '一嗦脱骨，追剧神器', sales: 980, tag: '热销' }),
          window.D('lu-beef', '卤牛肉（150g）', '🥩', 29.9, 320, { desc: '牛腱子，切片装', sales: 420 }),
          window.D('lu-feichang', '卤肥肠（150g）', '🍢', 24.9, 460, { desc: '处理得很干净，肥而不腻', sales: 360 }),
          window.D('lu-xunji', '熏鸡（半只）', '🐔', 24.9, 520, { desc: '果木熏的，皮很香', sales: 280 }),
          window.D('lu-platter', '卤味拼盘', '🍱', 45.9, 980, { desc: '猪蹄 + 鸡爪 + 豆干 + 藕片 + 卤蛋', tag: '超值', sales: 240 })
        ]
      },
      {
        cat: '素卤小菜', hint: '',
        items: [
          window.D('lu-egg', '卤蛋（2 个）', '🥚', 5, 140, { desc: '卤到入味', sales: 860 }),
          window.D('lu-tofu', '卤豆干', '🟫', 7.9, 210, { desc: '有嚼劲，越嚼越香', sales: 640 }),
          window.D('lu-ou', '卤藕片', '🪷', 8.9, 150, { desc: '脆爽，微辣', sales: 520 }),
          window.D('lu-rice', '米饭', '🍚', 2, 230, { desc: '东北大米，管饱', sales: 1200 })
        ]
      }
    ]
  },

  {
    id: 'm7',
    name: '阿凡提新疆炒米粉',
    branch: '中街店',
    cats: ['xj'],
    rating: 4.7,
    rateCount: 3180,
    monthSales: 2109,
    dist: 2.7,
    eta: 33,
    fee: 3.5,
    min: 20,
    pack: 1.5,
    service: '美团专送',
    brand: true,
    emojis: ['🍝', '🌶️', '🫓', '🥛'],
    art: ['#ffd39a', '#e86e2c'],
    promoTiers: [{ need: 30, off: 8 }, { need: 55, off: 15 }, { need: 88, off: 25 }],
    tags: ['满30减8', '神券', '新疆风味', '美团专送'],
    coupons: [{ amount: 5, min: 38, title: '炒米粉专享券' }],
    notice: '米粉是新疆直发的干米粉，泡发后现炒。爆辣真的很辣，第一次建议微辣。',
    address: '沈阳市沈河区中街路 122 号 商业城 6F',
    facets: ['新疆直发米粉', '现点现炒', '辣度可选'],
    menu: [
      {
        cat: '炒米粉', hint: '酱香浓郁，越辣越香',
        items: [
          window.D('xj-chicken', '鸡肉炒米粉', '🍝', 19.9, 760, {
            desc: '鸡腿肉 + 芹菜 + 秘制酱，经典款', tag: '招牌', sales: 1560,
            specs: [
              window.SP.spicy(['微辣', '中辣', '爆辣'], 1),
              window.SP.size([['标准份', 0], ['大份', 4]]),
              window.SP.multi('add', '加料', [['馕', 3], ['宽粉', 3], ['煎蛋', 3], ['换成牛肉', 5]])
            ]
          }),
          window.D('xj-beef', '牛肉炒米粉', '🥩', 25.9, 820, { desc: '牛肉粒给得足', sales: 980, specs: [window.SP.spicy(['微辣', '中辣', '爆辣'], 1)] }),
          window.D('xj-all', '全家福炒米粉', '🍲', 32.9, 980, { desc: '鸡肉 + 牛肉 + 蟹棒 + 宽粉', tag: '满足', sales: 520, specs: [window.SP.spicy(['中辣', '爆辣'], 0)] }),
          window.D('xj-dry', '干煸炒米粉', '🥢', 22.9, 780, { desc: '不带汤，酱全裹在粉上', sales: 460, specs: [window.SP.spicy(['微辣', '中辣', '爆辣'], 1)] })
        ]
      },
      {
        cat: '新疆硬菜', hint: '',
        items: [
          window.D('xj-dapanji', '新疆大盘鸡（小份）', '🍗', 38.9, 880, { desc: '土豆 + 鸡块 + 皮带面，两个人够吃', sales: 320 }),
          window.D('xj-jiaoma', '椒麻鸡', '🌶️', 32.9, 620, { desc: '麻香清爽，越吃越上头', sales: 260 }),
          window.D('xj-nang', '馕', '🫓', 6, 280, { desc: '现烤的，掰开蘸汤汁', sales: 780 }),
          window.D('xj-samosa', '烤包子（2 个）', '🥟', 10, 360, { desc: '羊肉洋葱馅，皮很脆', sales: 520 })
        ]
      },
      {
        cat: '新疆饮品', hint: '',
        items: [
          window.D('xj-yogurt', '新疆酸奶', '🥛', 8, 180, { desc: '浓稠，微酸，解辣', sales: 640 })
        ]
      }
    ]
  },

  {
    id: 'm8',
    name: '老沈阳冰糖葫芦',
    branch: '故宫店',
    cats: ['thl', 'db'],
    rating: 4.9,
    rateCount: 5600,
    monthSales: 1520,
    dist: 0.4,
    eta: 18,
    fee: 2,
    min: 10,
    pack: 0.5,
    service: '商家配送',
    brand: false,
    emojis: ['🍡', '🍓', '🍇', '🍠'],
    art: ['#ffc9c9', '#e5373c'],
    promoTiers: [{ need: 15, off: 3 }, { need: 25, off: 6 }, { need: 40, off: 10 }],
    tags: ['满15减3', '月售1500+', '手工现蘸', '商家配送'],
    coupons: [{ amount: 2, min: 18, title: '小时候的味道' }],
    notice: '糖壳是现熬现蘸的，收到后建议当天吃。冬天糖壳更脆，夏天会有一点点化，属于正常现象。',
    address: '沈阳市沈河区沈阳路 171 号 故宫东门旁',
    facets: ['手工现蘸', '山楂去核', '东北孩子童年'],
    menu: [
      {
        cat: '经典糖葫芦', hint: '山楂都是去了核的',
        items: [
          window.D('thl-shanzha', '经典山楂糖葫芦', '🍡', 6, 180, {
            desc: '冰糖壳薄脆，山楂酸甜', tag: '招牌', sales: 2160,
            specs: [
              window.SP.size([['小串 6 颗', 0], ['大串 9 颗', 3]]),
              window.SP.taste(['纯冰糖', '芝麻糖壳'], 0)
            ]
          }),
          window.D('thl-strawberry', '草莓糖葫芦', '🍓', 12, 210, { desc: '整颗草莓，咬开爆汁', sales: 980, tag: '热销' }),
          window.D('thl-grape', '葡萄糖葫芦', '🍇', 10, 190, { desc: '无籽葡萄，一口一个', sales: 760 }),
          window.D('thl-mix', '什锦糖葫芦', '🍡', 12, 220, { desc: '山楂 + 草莓 + 葡萄 + 橘子', sales: 860 }),
          window.D('thl-snowball', '山楂糖雪球', '❄️', 8, 260, { desc: '糖霜裹山楂，酸甜绵密', sales: 640 }),
          window.D('thl-box', '糖葫芦礼盒（6 串）', '🎁', 39.9, 1080, { desc: '六种口味，送人很体面', sales: 220 })
        ]
      },
      {
        cat: '东北冬天', hint: '',
        items: [
          window.D('thl-sweetpotato', '烤红薯', '🍠', 9.9, 320, { desc: '流蜜的黄心红薯', sales: 980 }),
          window.D('thl-pear', '热梨汤', '🍐', 8, 120, { desc: '冰糖炖雪梨，热乎的', sales: 420 }),
          window.D('thl-set', '糖葫芦 + 烤红薯套餐', '🍱', 18.9, 480, { desc: '一根山楂 + 一个烤红薯', tag: '套餐', sales: 380 })
        ]
      }
    ]
  },

  {
    id: 'm9',
    name: '老铁烧烤',
    branch: '铁西店',
    cats: ['bbq', 'db'],
    rating: 4.7,
    rateCount: 4200,
    monthSales: 3300,
    dist: 3.2,
    eta: 38,
    fee: 4,
    min: 30,
    pack: 2,
    service: '美团专送',
    brand: true,
    emojis: ['🍖', '🍢', '🍆', '🍺'],
    art: ['#ffcf9f', '#c85a22'],
    promoTiers: [{ need: 50, off: 12 }, { need: 100, off: 28 }, { need: 150, off: 45 }],
    tags: ['满50减12', '夜宵', '炭火现烤', '美团专送'],
    coupons: [{ amount: 8, min: 70, title: '撸串红包' }],
    notice: '炭火现烤，高峰期出餐约 25 分钟。默认微辣，想要多孜然多辣椒请备注。',
    address: '沈阳市铁西区兴华街 58 号 铁西万达 3F',
    facets: ['炭火现烤', '营业到凌晨 2 点', '老铁回头客'],
    menu: [
      {
        cat: '烤串', hint: '10 串起点才像话',
        items: [
          window.D('bbq-lamb', '羊肉串（10 串）', '🍢', 20, 480, {
            desc: '内蒙羔羊肉，肥瘦相间', tag: '招牌', sales: 2860,
            specs: [window.SP.spicy(['不辣', '微辣', '中辣', '重辣'], 1), window.SP.multi('add', '加料', [['多孜然', 0], ['多辣椒', 0], ['烤馒头片', 5]])]
          }),
          window.D('bbq-beef', '牛肉串（10 串）', '🥩', 25, 520, { desc: '鲜牛肉，烤得嫩', sales: 1680 }),
          window.D('bbq-jijia', '烤鸡架', '🍗', 12.9, 380, {
            desc: '沈阳人的快乐，撒糖撒孜然', sales: 1980,
            specs: [window.SP.taste(['烤鸡架', '炸鸡架', '甜辣鸡架'], 1)]
          }),
          window.D('bbq-ban', '板筋（5 串）', '🍢', 12, 240, { desc: '越嚼越香', sales: 1260 }),
          window.D('bbq-oyster', '烤生蚝（3 只）', '🦪', 15, 180, { desc: '蒜蓉粉丝，鲜', sales: 640 })
        ]
      },
      {
        cat: '烤菜主食', hint: '',
        items: [
          window.D('bbq-eggplant', '烤茄子', '🍆', 9.9, 260, { desc: '蒜蓉满满，软糯', sales: 1120 }),
          window.D('bbq-chive', '烤韭菜', '🌿', 6, 60, { desc: '一把，烤得刚刚好', sales: 760 }),
          window.D('bbq-mantou', '烤馒头片（4 片）', '🍞', 5, 240, { desc: '刷酱烤，外脆里软', sales: 980 }),
          window.D('bbq-lengmian', '烤冷面', '🍳', 8, 340, { desc: '加蛋加肠才完整', sales: 1560, specs: [window.SP.multi('add', '加料', [['加鸡蛋', 2], ['加烤肠', 3], ['加金针菇', 2]])] }),
          window.D('bbq-peanut', '花毛一体', '🥜', 9.9, 220, { desc: '花生毛豆，冰镇的', sales: 860 })
        ]
      },
      {
        cat: '酒水套餐', hint: '',
        items: [
          window.D('bbq-beer', '老雪啤酒', '🍺', 6, 150, { desc: '沈阳人自己的啤酒', sales: 1980 }),
          window.D('bbq-set', '双人烧烤套餐', '🍱', 88, 1980, { desc: '羊肉 20 串 + 牛肉 10 串 + 鸡架 + 茄子 + 馒头片 + 2 啤酒', tag: '超值', sales: 360, orig: 112 })
        ]
      }
    ]
  },

  {
    id: 'm10',
    name: '东北饺子王',
    branch: '三好街店',
    cats: ['db'],
    rating: 4.8,
    rateCount: 2860,
    monthSales: 2710,
    dist: 1.6,
    eta: 29,
    fee: 2.5,
    min: 20,
    pack: 1,
    service: '美团专送',
    brand: true,
    emojis: ['🥟', '🍲', '🥢', '🍚'],
    art: ['#f3e2b8', '#b8a35a'],
    promoTiers: [{ need: 30, off: 7 }, { need: 60, off: 15 }, { need: 90, off: 25 }],
    tags: ['满30减7', '现包现煮', '神券', '美团专送'],
    coupons: [{ amount: 4, min: 35, title: '饺子就酒券' }],
    notice: '饺子现包现煮，皮薄馅大。锅包肉是现炸的，收到如果不够脆，空气炸锅 3 分钟救一下。',
    address: '沈阳市和平区三好街 90 号 诚大数码广场 1F',
    facets: ['现包现煮', '东北大米', '分量实在'],
    menu: [
      {
        cat: '手工水饺', hint: '20 个一份',
        items: [
          window.D('jz-suancai', '酸菜猪肉水饺（20 个）', '🥟', 18.9, 620, {
            desc: '东北酸菜，油滋啦一拌，香', tag: '招牌', sales: 1860,
            specs: [window.SP.taste(['水煮', '煎饺'], 0), window.SP.multi('add', '蘸料', [['蒜泥', 0], ['辣椒油', 0], ['陈醋', 0]])]
          }),
          window.D('jz-jiucai', '韭菜鸡蛋水饺（20 个）', '🥬', 16.9, 540, { desc: '素馅，清爽', sales: 1120 }),
          window.D('jz-sanxian', '三鲜水饺（20 个）', '🦐', 22.9, 600, { desc: '虾仁 + 猪肉 + 韭菜', sales: 980 }),
          window.D('jz-dagu', '酱大骨（2 块）', '🍖', 25.9, 680, { desc: '骨髓都香，配吸管', sales: 640 })
        ]
      },
      {
        cat: '东北硬菜', hint: '',
        items: [
          window.D('jz-guobaorou', '锅包肉', '🍖', 32.9, 880, { desc: '老式糖醋汁，外酥里嫩', tag: '必点', sales: 1560, specs: [window.SP.taste(['老式糖醋', '番茄酱版'], 0)] }),
          window.D('jz-liurou', '溜肉段', '🍗', 29.9, 860, { desc: '咸香下饭，东北人的乡愁', sales: 980 }),
          window.D('jz-disanxian', '地三鲜', '🍆', 18.9, 420, { desc: '土豆茄子青椒，过油才香', sales: 860 }),
          window.D('jz-dalapi', '东北大拉皮', '🥗', 16.9, 280, { desc: '麻酱蒜泥，筋道爽滑', sales: 760 }),
          window.D('jz-chicken', '熏鸡（半只）', '🐔', 24.9, 520, { desc: '果木熏，皮亮肉嫩', sales: 320 })
        ]
      },
      {
        cat: '主食', hint: '',
        items: [
          window.D('jz-rice', '米饭', '🍚', 2, 230, { desc: '东北五常大米', sales: 2100 })
        ]
      }
    ]
  }
);
