/* ============================================================
   果果食光 · 商家数据 7 / 7
   茶百道 · 库迪咖啡 · 中街冰点 · 百果园 · 米村拌饭
   ============================================================ */
window.MERCHANTS = window.MERCHANTS || [];

window.MERCHANTS.push(
  {
    id: 'm36',
    name: '茶百道',
    branch: '中街店',
    cats: ['nc'],
    rating: 4.7,
    rateCount: 7200,
    monthSales: 3800,
    dist: 0.8,
    eta: 21,
    fee: 2,
    min: 15,
    pack: 0.5,
    service: '美团专送',
    brand: true,
    emojis: ['🧋', '🍓', '🥭', '🧊'],
    art: ['#f7e0c8', '#c98a67'],
    promoTiers: [{ need: 18, off: 3 }, { need: 30, off: 6 }, { need: 45, off: 10 }],
    tags: ['满18减3', '奶茶', '杨枝甘露', '美团专送'],
    coupons: [{ amount: 2, min: 18, title: '奶茶搭子券' }],
    notice: '茶底现泡，水果现切。糖度冰量都可以选，想喝热的也可以备注。',
    address: '沈阳市沈河区中街路 100 号 新玛特 1F',
    facets: ['现泡茶底', '当日鲜果', '月售 3000+'],
    menu: [
      {
        cat: '招牌奶茶', hint: '糖度冰量可选',
        items: [
          window.D('cb-yangzhi', '杨枝甘露', '🥭', 15.9, 420, { desc: '芒果 + 西柚 + 椰奶，招牌', tag: '招牌', sales: 2860, specs: [window.SP.sweet(), window.SP.temp()] }),
          window.D('cb-grape', '多肉葡萄', '🍇', 16.9, 380, { desc: '巨峰葡萄 + 奶盖', tag: '热销', sales: 1860, specs: [window.SP.sweet(), window.SP.temp()] }),
          window.D('cb-milk', '珍珠奶茶', '🧋', 10.9, 360, { desc: '经典红茶 + 珍珠', sales: 2260, specs: [window.SP.sweet(), window.SP.temp()] }),
          window.D('cb-taro', '芋泥啵啵奶茶', '🍠', 14.9, 400, { desc: '芋泥很绵，底下有啵啵', sales: 1460, specs: [window.SP.sweet(), window.SP.temp()] }),
          window.D('cb-tea', '茉莉奶绿', '🍵', 11.9, 280, { desc: '茉莉花香，清爽', sales: 980 }),
          window.D('cb-lemon', '鲜柠茶', '🍋', 9.9, 180, { desc: '手打柠檬，很解腻', sales: 1680 }),
          window.D('cb-set', '双杯套餐', '🥤', 25.9, 720, { desc: '杨枝甘露 + 珍珠奶茶', tag: '划算', sales: 620, orig: 26.8 })
        ]
      }
    ]
  },

  {
    id: 'm37',
    name: '库迪咖啡',
    branch: '中街店',
    cats: ['coffee'],
    rating: 4.7,
    rateCount: 5600,
    monthSales: 2100,
    dist: 0.7,
    eta: 19,
    fee: 2,
    min: 15,
    pack: 0.5,
    service: '美团专送',
    brand: true,
    emojis: ['☕', '🥤', '🥐', '🧊'],
    art: ['#e3d2bd', '#8f6b4c'],
    promoTiers: [{ need: 18, off: 3 }, { need: 30, off: 6 }],
    tags: ['满18减3', '咖啡', '生椰拿铁', '美团专送'],
    coupons: [{ amount: 2, min: 18, title: '打工提神券' }],
    notice: '咖啡现磨，冰饮尽快喝。生椰拿铁默认半糖，喜欢甜可以备注。',
    address: '沈阳市沈河区中街路 58 号 恒隆广场 B1',
    facets: ['现磨咖啡', '出餐快', '便宜好喝'],
    menu: [
      {
        cat: '咖啡', hint: '',
        items: [
          window.D('cd-coco', '生椰拿铁', '🥥', 12.9, 260, { desc: '椰乳 + 浓缩，招牌', tag: '招牌', sales: 1860, specs: [window.SP.temp(['冰', '热'], 0), window.SP.sweet(['全糖', '半糖', '不加糖'], 1)] }),
          window.D('cd-americano', '美式', '☕', 8.9, 10, { desc: '清爽提神', sales: 1120, specs: [window.SP.temp(['冰', '热'], 0)] }),
          window.D('cd-latte', '拿铁', '🥛', 11.9, 220, { desc: '奶香浓郁', sales: 980, specs: [window.SP.temp(['冰', '热'], 0)] }),
          window.D('cd-fruit', '果咖', '🍊', 14.9, 180, { desc: '橙子 + 咖啡，清爽', sales: 520 }),
          window.D('cd-croissant', '可颂', '🥐', 7.9, 280, { desc: '黄油可颂，配咖啡', sales: 760 }),
          window.D('cd-set', '咖啡套餐', '🍱', 19.9, 500, { desc: '生椰拿铁 + 可颂', tag: '划算', sales: 460, orig: 20.8 })
        ]
      }
    ]
  },

  {
    id: 'm38',
    name: '中街冰点',
    branch: '中街老店',
    cats: ['dessert'],
    rating: 4.8,
    rateCount: 3200,
    monthSales: 1200,
    dist: 1.0,
    eta: 22,
    fee: 2,
    min: 15,
    pack: 1,
    service: '美团专送',
    brand: true,
    emojis: ['🍦', '🍧', '🍨', '🧊'],
    art: ['#ffe0ea', '#ec8aa8'],
    promoTiers: [{ need: 20, off: 4 }, { need: 35, off: 8 }],
    tags: ['满20减4', '中街老字号', '冰品', '美团专送'],
    coupons: [{ amount: 3, min: 22, title: '冰爽红包' }],
    notice: '冰品用保温袋配送，收到请尽快吃。中街大果是沈阳孩子从小吃到大的味道。',
    address: '沈阳市沈河区中街路 1 号 中街冰点城',
    facets: ['沈阳老字号', '保温配送', '童年味道'],
    menu: [
      {
        cat: '冰品', hint: '',
        items: [
          window.D('zb-icecream', '中街大果', '🍦', 5.9, 180, { desc: '奶油冰棍，经典原味', tag: '招牌', sales: 1680 }),
          window.D('zb-sundae', '圣代', '🍨', 8.9, 260, { desc: '草莓 / 巧克力', sales: 980, specs: [window.SP.taste(['草莓', '巧克力'], 0)] }),
          window.D('zb-mango', '芒果冰沙', '🥭', 12.9, 220, { desc: '芒果肉很多', sales: 860 }),
          window.D('zb-redbean', '红豆冰', '🫘', 9.9, 240, { desc: '红豆 + 炼乳', sales: 760 }),
          window.D('zb-snow', '雪糕礼盒（6 支）', '🎁', 29.9, 720, { desc: '六种口味，送人很合适', sales: 320 }),
          window.D('zb-set', '双人冰品套餐', '🍱', 22.9, 520, { desc: '中街大果 2 支 + 圣代 2 杯', tag: '划算', sales: 460, orig: 29.6 })
        ]
      }
    ]
  },

  {
    id: 'm39',
    name: '百果园',
    branch: '中街店',
    cats: ['fruit'],
    rating: 4.7,
    rateCount: 4200,
    monthSales: 2300,
    dist: 1.6,
    eta: 25,
    fee: 3,
    min: 20,
    pack: 1,
    service: '美团专送',
    brand: true,
    emojis: ['🍉', '🍇', '🍊', '🥝'],
    art: ['#e2f2d2', '#85b968'],
    promoTiers: [{ need: 30, off: 5 }, { need: 50, off: 10 }],
    tags: ['满30减5', '鲜切水果', '品质水果', '美团专送'],
    coupons: [{ amount: 4, min: 35, title: '水果自由券' }],
    notice: '水果每天现切，坏果包赔。果切收到后建议冷藏，当天吃完。',
    address: '沈阳市沈河区中街路 32 号 百果园',
    facets: ['每日鲜切', '坏果包赔', '水果自由'],
    menu: [
      {
        cat: '鲜切果盘', hint: '',
        items: [
          window.D('bg-fruit', '水果拼盘', '🍉', 29.9, 420, { desc: '西瓜 + 芒果 + 葡萄 + 火龙果', tag: '招牌', sales: 1260 }),
          window.D('bg-box', '果盒（4 种）', '🍱', 39.9, 520, { desc: '现切装盒，办公室分享', sales: 680 }),
          window.D('bg-grape', '阳光玫瑰（500g）', '🍇', 39.9, 320, { desc: '很甜，有玫瑰香', tag: '热销', sales: 520 }),
          window.D('bg-mango', '芒果（2 个）', '🥭', 19.9, 180, { desc: '台农芒，熟得刚好', sales: 860 }),
          window.D('bg-orange', '橙子（4 个）', '🍊', 15.9, 160, { desc: '赣南脐橙，汁水足', sales: 760 }),
          window.D('bg-kiwi', '猕猴桃（6 个）', '🥝', 19.9, 140, { desc: '黄心猕猴桃', sales: 520 }),
          window.D('bg-juice', '鲜榨果汁', '🥤', 12.9, 140, { desc: '西瓜 / 橙子', sales: 620, specs: [window.SP.taste(['西瓜', '橙子'], 0)] })
        ]
      }
    ]
  },

  {
    id: 'm40',
    name: '米村拌饭',
    branch: '中街店',
    cats: ['han', 'fast'],
    rating: 4.7,
    rateCount: 3800,
    monthSales: 2600,
    dist: 2.0,
    eta: 27,
    fee: 2.5,
    min: 20,
    pack: 1,
    service: '美团专送',
    brand: true,
    emojis: ['🍚', '🥘', '🍳', '🥢'],
    art: ['#ffd8b0', '#d97d3c'],
    promoTiers: [{ need: 25, off: 5 }, { need: 45, off: 10 }],
    tags: ['满25减5', '韩式拌饭', '打工人食堂', '美团专送'],
    coupons: [{ amount: 3, min: 25, title: '干饭人红包' }],
    notice: '拌饭现做，石锅很烫，打开小心。拌饭酱单独装，按口味自己加。',
    address: '沈阳市沈河区中街路 168 号 大悦城 B1',
    facets: ['石锅现做', '小菜免费', '出餐快'],
    menu: [
      {
        cat: '招牌拌饭', hint: '',
        items: [
          window.D('mc-bibimbap', '石锅拌饭', '🍚', 24.9, 680, { desc: '牛肉末 + 蔬菜 + 煎蛋 + 锅巴', tag: '招牌', sales: 1860, specs: [window.SP.spicy(['不辣', '微辣', '中辣'], 0)] }),
          window.D('mc-beef', '肥牛拌饭', '🥩', 29.9, 760, { desc: '肥牛卷 + 洋葱 + 拌饭酱', sales: 980 }),
          window.D('mc-chicken', '鸡腿拌饭', '🍗', 26.9, 720, { desc: '照烧鸡腿，甜咸口', sales: 760 }),
          window.D('mc-sundubu', '嫩豆腐汤', '🍲', 18.9, 320, { desc: '微辣，配米饭刚好', sales: 860 }),
          window.D('mc-coldnoodle', '冷面', '🍜', 18.9, 520, { desc: '酸甜冰爽', sales: 620 }),
          window.D('mc-rice', '米饭', '🍚', 2, 230, { desc: '东北大米', sales: 1680 }),
          window.D('mc-set', '拌饭套餐', '🍱', 35.9, 980, { desc: '石锅拌饭 + 嫩豆腐汤 + 小菜', tag: '划算', sales: 520, orig: 43.8 })
        ]
      }
    ]
  }
);
