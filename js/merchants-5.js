/* ============================================================
   果果食光 · 商家数据 5 / 6
   阿香米线 · 兰州牛肉面 · 黄焖鸡 · 沙县小吃
   广式煲仔饭 · 好轻沙拉 · 瑞幸咖啡
   ============================================================ */
window.MERCHANTS = window.MERCHANTS || [];

window.MERCHANTS.push(
  {
    id: 'm23',
    name: '阿香米线',
    branch: '沈阳店',
    cats: ['mian'],
    rating: 4.6,
    rateCount: 3680,
    monthSales: 1800,
    dist: 2.2,
    eta: 30,
    fee: 3,
    min: 20,
    pack: 1.5,
    service: '美团专送',
    brand: true,
    emojis: ['🍜', '🥚', '🌶️', '🥬'],
    art: ['#f5dfb4', '#c08a45'],
    promoTiers: [{ need: 25, off: 5 }, { need: 45, off: 12 }, { need: 70, off: 20 }],
    tags: ['满25减5', '云南米线', '砂锅', '美团专送'],
    coupons: [{ amount: 4, min: 28, title: '嗦粉红包' }],
    notice: '米线是云南干米线泡发，汤底每天熬。砂锅很烫，打开的时候小心蒸汽。',
    address: '沈阳市沈河区中街路 100 号 新玛特 6F',
    facets: ['云南直发米线', '骨汤现熬', '砂锅保温'],
    menu: [
      {
        cat: '招牌米线', hint: '砂锅端上来还在滚',
        items: [
          window.D('ax-guogiao', '过桥米线', '🍜', 22.9, 680, {
            desc: '骨汤 + 鸡片 + 鹌鹑蛋 + 豆皮 + 青菜', tag: '招牌', sales: 1680,
            specs: [
              window.SP.taste(['米线', '饵丝', '米线 + 饵丝'], 0),
              window.SP.multi('add', '加料', [['加肉', 6], ['鹌鹑蛋', 3], ['豆皮', 2], ['青菜', 2]])
            ]
          }),
          window.D('ax-suanla', '酸辣米线', '🌶️', 19.9, 620, { desc: '酸辣开胃，汤也好喝', sales: 980, specs: [window.SP.spicy(['微辣', '中辣', '特辣'], 1)] }),
          window.D('ax-fanqie', '番茄米线', '🍅', 20.9, 600, { desc: '番茄浓汤，不辣', sales: 760 }),
          window.D('ax-xiaoguo', '小锅米线', '🥘', 23.9, 660, { desc: '现煮小锅，肉酱很香', sales: 540 }),
          window.D('ax-set', '米线套餐', '🍱', 29.9, 880, { desc: '过桥米线 + 炸土豆 + 酸角汁', tag: '划算', sales: 620, orig: 36.7 })
        ]
      },
      {
        cat: '小食饮品', hint: '',
        items: [
          window.D('ax-potato', '炸土豆', '🥔', 8, 260, { desc: '外脆里糯，撒辣椒面', sales: 980 }),
          window.D('ax-egg', '卤蛋', '🥚', 3, 90, { desc: '卤得很入味', sales: 760 }),
          window.D('ax-drink', '酸角汁', '🥤', 6, 100, { desc: '云南特色，酸甜解腻', sales: 520 })
        ]
      }
    ]
  },

  {
    id: 'm24',
    name: '兰州牛肉面',
    branch: '清真店',
    cats: ['mian', 'qz'],
    rating: 4.7,
    rateCount: 4860,
    monthSales: 3100,
    dist: 2.6,
    eta: 30,
    fee: 3,
    min: 18,
    pack: 1,
    service: '美团专送',
    brand: true,
    emojis: ['🍜', '🥩', '🌶️', '🫓'],
    art: ['#f3e5c8', '#b99a5e'],
    promoTiers: [{ need: 25, off: 4 }, { need: 50, off: 10 }],
    tags: ['满25减4', '清真', '手工拉面', '美团专送'],
    coupons: [{ amount: 3, min: 25, title: '一碗面红包' }],
    notice: '面是现拉的，汤是牛骨熬的。面汤分装，回家再合，避免坨。',
    address: '沈阳市沈河区大西路 88 号 清真美食街',
    facets: ['手工拉面', '牛骨清汤', '清真'],
    menu: [
      {
        cat: '牛肉面', hint: '面型可选',
        items: [
          window.D('lz-noodle', '牛肉面', '🍜', 15.9, 560, {
            desc: '一清二白三红四绿，面型可选', tag: '招牌', sales: 2680,
            specs: [
              window.SP.single('noodle', '面型', [['毛细', 0], ['细面', 0], ['二细', 0], ['韭叶', 0], ['宽面', 0]], 1),
              window.SP.taste(['少辣', '正常辣', '多辣'], 1)
            ]
          }),
          window.D('lz-extra', '加肉', '🥩', 12, 180, { desc: '一份牛肉，加进面里', sales: 1120 }),
          window.D('lz-set', '牛肉面套餐', '🍱', 24.9, 760, { desc: '牛肉面 + 小菜 + 茶蛋', tag: '划算', sales: 980, orig: 28.4 }),
          window.D('lz-cold', '凉面', '🥢', 16.9, 520, { desc: '夏天限定，酸辣爽口', sales: 620 })
        ]
      },
      {
        cat: '小菜主食', hint: '',
        items: [
          window.D('lz-side', '小菜', '🥗', 5, 40, { desc: '拌萝卜丝 / 海带丝', sales: 1320 }),
          window.D('lz-bing', '烤饼', '🫓', 3, 220, { desc: '泡汤吃很香', sales: 980 }),
          window.D('lz-egg', '茶蛋', '🥚', 2.5, 80, { desc: '茶叶卤蛋', sales: 1460 })
        ]
      }
    ]
  },

  {
    id: 'm25',
    name: '黄焖鸡米饭',
    branch: '老饭盒店',
    cats: ['fast'],
    rating: 4.5,
    rateCount: 6820,
    monthSales: 3600,
    dist: 1.2,
    eta: 24,
    fee: 2,
    min: 15,
    pack: 1,
    service: '美团专送',
    brand: false,
    emojis: ['🍗', '🍚', '🌶️', '🥔'],
    art: ['#ffe0b0', '#c98a3c'],
    promoTiers: [{ need: 20, off: 4 }, { need: 35, off: 8 }],
    tags: ['满20减4', '快餐', '下饭', '美团专送'],
    coupons: [{ amount: 3, min: 20, title: '打工人饭票' }],
    notice: '鸡腿肉现焖，汤汁多，记得拌饭。不能吃辣选微辣，也有一点辣味。',
    address: '沈阳市沈河区小西路 18 号 快餐一条街',
    facets: ['月售 3000+', '鸡腿肉现焖', '汤多拌饭'],
    menu: [
      {
        cat: '招牌焖锅', hint: '米饭管饱',
        items: [
          window.D('hmj-chicken', '黄焖鸡米饭', '🍗', 18.9, 780, {
            desc: '鸡腿肉 + 土豆 + 青椒，汤汁拌饭', tag: '招牌', sales: 2860,
            specs: [
              window.SP.spicy(['微辣', '中辣', '特辣'], 0),
              window.SP.multi('add', '加菜', [['土豆', 2], ['香菇', 3], ['豆皮', 2], ['金针菇', 3], ['加鸡腿', 8]])
            ]
          }),
          window.D('hmj-rib', '黄焖排骨米饭', '🍖', 22.9, 820, { desc: '肋排焖得很烂', sales: 1260 }),
          window.D('hmj-pig', '黄焖猪蹄米饭', '🍖', 26.9, 880, { desc: '胶质满满', sales: 620 }),
          window.D('hmj-set', '焖锅套餐', '🍱', 23.9, 900, { desc: '黄焖鸡 + 米饭 + 酸梅汤', tag: '划算', sales: 1120, orig: 25.9 })
        ]
      },
      {
        cat: '单点', hint: '',
        items: [
          window.D('hmj-rice', '米饭', '🍚', 2, 230, { desc: '东北大米', sales: 3680 }),
          window.D('hmj-drink', '冰镇酸梅汤', '🥤', 5, 120, { desc: '解辣', sales: 980 })
        ]
      }
    ]
  },

  {
    id: 'm26',
    name: '沙县小吃',
    branch: '三好街店',
    cats: ['fast'],
    rating: 4.5,
    rateCount: 5260,
    monthSales: 2900,
    dist: 1.0,
    eta: 22,
    fee: 2,
    min: 15,
    pack: 1,
    service: '美团专送',
    brand: false,
    emojis: ['🍜', '🥟', '🥣', '🥚'],
    art: ['#f5e2c2', '#bf9755'],
    promoTiers: [{ need: 20, off: 3 }, { need: 35, off: 7 }],
    tags: ['满20减3', '平价', '拌面', '美团专送'],
    coupons: [{ amount: 2, min: 18, title: '打工人的一顿' }],
    notice: '拌面是花生酱的，趁热拌开。扁肉汤很清，喜欢辣的可以备注加辣。',
    address: '沈阳市和平区三好街 72 号 数码广场旁',
    facets: ['平价', '出餐快', '学生党最爱'],
    menu: [
      {
        cat: '经典小吃', hint: '',
        items: [
          window.D('sx-noodle', '飘香拌面', '🍜', 8.9, 480, { desc: '花生酱 + 葱油，拌匀吃', tag: '招牌', sales: 2680 }),
          window.D('sx-wonton', '扁肉', '🥟', 8.9, 360, { desc: '皮薄肉香，汤很清', sales: 1980 }),
          window.D('sx-dumpling', '蒸饺（8 个）', '🥟', 10.9, 420, { desc: '现蒸，皮软', sales: 1460 }),
          window.D('sx-soup', '炖罐', '🥣', 12.9, 380, { desc: '排骨 / 乌鸡，炖得很烂', sales: 980, specs: [window.SP.taste(['排骨', '乌鸡'], 0)] }),
          window.D('sx-peanut', '花生酱拌面', '🥜', 9.9, 520, { desc: '花生酱更浓', sales: 760 }),
          window.D('sx-set', '沙县套餐', '🍱', 19.9, 780, { desc: '拌面 + 扁肉 + 卤蛋', tag: '划算', sales: 1260, orig: 22.7 })
        ]
      },
      {
        cat: '汤水', hint: '',
        items: [
          window.D('sx-egg', '卤蛋', '🥚', 2, 80, { desc: '卤得很透', sales: 1680 }),
          window.D('sx-green', '绿豆汤', '🥣', 5, 160, { desc: '冰镇，解腻', sales: 760 })
        ]
      }
    ]
  },

  {
    id: 'm27',
    name: '广式煲仔饭',
    branch: '茶餐厅',
    cats: ['yue'],
    rating: 4.6,
    rateCount: 1860,
    monthSales: 1200,
    dist: 3.0,
    eta: 36,
    fee: 4,
    min: 25,
    pack: 2,
    service: '美团专送',
    brand: true,
    emojis: ['🍚', '🦆', '🥢', '🥣'],
    art: ['#f2ddc0', '#b97742'],
    promoTiers: [{ need: 35, off: 8 }, { need: 65, off: 18 }],
    tags: ['满35减8', '粤菜', '锅巴', '美团专送'],
    coupons: [{ amount: 5, min: 45, title: '煲仔饭红包' }],
    notice: '煲仔饭现煲，锅巴是灵魂。酱汁单独装，吃前淋上去，再焖两分钟更香。',
    address: '沈阳市和平区太原街 30 号 广式茶餐厅',
    facets: ['现煲锅巴', '腊味从广州来', '例汤每天换'],
    menu: [
      {
        cat: '煲仔饭', hint: '锅巴是灵魂',
        items: [
          window.D('yue-larou', '腊味煲仔饭', '🍚', 26.9, 780, { desc: '腊肠 + 腊肉 + 青菜 + 锅巴', tag: '招牌', sales: 1260 }),
          window.D('yue-chicken', '滑鸡煲仔饭', '🍗', 25.9, 740, { desc: '鸡肉很嫩，酱汁香', sales: 860 }),
          window.D('yue-duck', '烧鸭拼饭', '🦆', 29.9, 820, { desc: '烧鸭皮脆，配酸梅酱', sales: 640 }),
          window.D('yue-double', '双拼煲仔饭', '🍱', 34.9, 980, { desc: '腊味 + 滑鸡，两种都吃到', tag: '满足', sales: 420 })
        ]
      },
      {
        cat: '点心小食', hint: '',
        items: [
          window.D('yue-bun', '流沙包（3 个）', '🥟', 9.9, 320, { desc: '咸蛋黄流心', sales: 980 }),
          window.D('yue-baiqie', '白切鸡（半只）', '🐔', 32.9, 620, { desc: '皮爽肉滑，姜葱蘸料', sales: 380 }),
          window.D('yue-soup', '例汤', '🥣', 6, 120, { desc: '每天不一样，今天是冬瓜排骨', sales: 760 })
        ]
      }
    ]
  },

  {
    id: 'm28',
    name: '好轻沙拉',
    branch: '轻食店',
    cats: ['light'],
    rating: 4.8,
    rateCount: 1260,
    monthSales: 900,
    dist: 2.8,
    eta: 28,
    fee: 3,
    min: 25,
    pack: 1.5,
    service: '美团专送',
    brand: false,
    emojis: ['🥗', '🥑', '🍤', '🥤'],
    art: ['#dff0d4', '#8fbd72'],
    promoTiers: [{ need: 30, off: 6 }, { need: 55, off: 14 }],
    tags: ['满30减6', '低卡', '健身餐', '美团专送'],
    coupons: [{ amount: 5, min: 40, title: '轻食自律券' }],
    notice: '沙拉菜每天现洗，酱汁单独装。鸡胸肉是低温慢煮的，不柴。',
    address: '沈阳市和平区青年大街 288 号 万象城 B1',
    facets: ['低卡', '现洗蔬菜', '每份标注热量'],
    menu: [
      {
        cat: '沙拉', hint: '酱汁单独装',
        items: [
          window.D('light-chicken', '鸡胸肉沙拉', '🥗', 28.9, 320, {
            desc: '低温鸡胸 + 生菜 + 小番茄 + 玉米', tag: '招牌', sales: 860,
            specs: [
              window.SP.taste(['油醋汁', '千岛酱', '芝麻酱', '不加酱'], 0),
              window.SP.multi('add', '加料', [['鸡胸', 6], ['牛油果', 8], ['溏心蛋', 3], ['坚果', 4]])
            ]
          }),
          window.D('light-avocado', '牛油果虾仁沙拉', '🥑', 36.9, 380, { desc: '牛油果 + 虾仁 + 藜麦', sales: 520 }),
          window.D('light-sandwich', '全麦三明治', '🥪', 19.9, 360, { desc: '鸡胸 / 金枪鱼，二选一', sales: 640, specs: [window.SP.taste(['鸡胸', '金枪鱼'], 0)] }),
          window.D('light-wrap', '全麦卷', '🌯', 22.9, 400, { desc: '鸡胸 + 生菜 + 紫甘蓝', sales: 380 }),
          window.D('light-set', '轻食套餐', '🍱', 39.9, 680, { desc: '沙拉 + 全麦三明治 + 无糖酸奶', tag: '划算', sales: 260, orig: 48.7 })
        ]
      },
      {
        cat: '饮品', hint: '',
        items: [
          window.D('light-yogurt', '无糖酸奶', '🥛', 8, 120, { desc: '浓稠，配沙拉刚好', sales: 520 }),
          window.D('light-soda', '青柠气泡水', '🥤', 8, 10, { desc: '0 糖 0 卡', sales: 620 })
        ]
      }
    ]
  },

  {
    id: 'm29',
    name: '瑞幸咖啡',
    branch: '中街店',
    cats: ['coffee'],
    rating: 4.8,
    rateCount: 9800,
    monthSales: 5600,
    dist: 0.5,
    eta: 20,
    fee: 2,
    min: 15,
    pack: 0.5,
    service: '美团专送',
    brand: true,
    emojis: ['☕', '🥤', '🥐', '🧊'],
    art: ['#d9c7b2', '#8d6e52'],
    promoTiers: [{ need: 20, off: 3 }, { need: 35, off: 6 }],
    tags: ['满20减3', '咖啡', '生椰拿铁', '美团专送'],
    coupons: [{ amount: 3, min: 20, title: '咖啡搭子券' }],
    notice: '咖啡现做，冰饮建议尽快喝。生椰拿铁默认半糖，想更甜可以备注。',
    address: '沈阳市沈河区中街路 66 号 盾安新一城 1F',
    facets: ['现磨咖啡', '月售 5000+', '出餐快'],
    menu: [
      {
        cat: '咖啡', hint: '冰热可选',
        items: [
          window.D('lk-coco', '生椰拿铁', '🥥', 14.9, 260, {
            desc: '椰乳 + 浓缩，招牌中的招牌', tag: '招牌', sales: 2860,
            specs: [
              window.SP.temp(['冰', '热'], 0),
              window.SP.sweet(['全糖', '半糖', '不另外加糖'], 1)
            ]
          }),
          window.D('lk-americano', '美式', '☕', 9.9, 10, { desc: '清爽，提神', sales: 1680, specs: [window.SP.temp(['冰', '热'], 0)] }),
          window.D('lk-latte', '拿铁', '🥛', 12.9, 220, { desc: '奶香浓郁', sales: 1460, specs: [window.SP.temp(['冰', '热'], 0)] }),
          window.D('lk-thick', '厚乳拿铁', '🍼', 16.9, 320, { desc: '厚乳更香', sales: 860, specs: [window.SP.temp(['冰', '热'], 0), window.SP.sweet(['全糖', '半糖', '不另外加糖'], 1)] }),
          window.D('lk-frappe', '瑞纳冰', '🧊', 16.9, 380, { desc: '冰沙口感，夏天快乐', sales: 640 })
        ]
      },
      {
        cat: '小食套餐', hint: '',
        items: [
          window.D('lk-croissant', '可颂', '🥐', 7.9, 280, { desc: '黄油可颂，配咖啡', sales: 980 }),
          window.D('lk-set', '咖啡套餐', '🍱', 22.9, 540, { desc: '生椰拿铁 + 可颂', tag: '划算', sales: 620, orig: 22.8 })
        ]
      }
    ]
  }
);
