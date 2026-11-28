/* ============================================================
   果果食光 · 商家数据 1 / 3
   辽A麻辣拌 · 柳州阿婆螺蛳粉 · 火鸡面研究所 · 钢管厂五区串串 · 绝味鸭货
   ============================================================ */
window.MERCHANTS = window.MERCHANTS || [];

window.MERCHANTS.push(
  {
    id: 'm1',
    name: '辽A麻辣拌',
    branch: '太原街店',
    cats: ['mabn', 'db'],
    rating: 4.8,
    rateCount: 3421,
    monthSales: 2918,
    dist: 1.1,
    eta: 26,
    fee: 2.5,
    min: 18,
    pack: 1.5,
    service: '美团专送',
    brand: true,
    emojis: ['🥘', '🌶️', '🥬', '🍢'],
    art: ['#ffd9a3', '#ff8f5a'],
    promoTiers: [{ need: 25, off: 6 }, { need: 45, off: 13 }, { need: 68, off: 22 }],
    tags: ['满25减6', '神券', '新客立减10', '美团专送'],
    coupons: [{ amount: 5, min: 35, title: '门店新客券' }, { amount: 3, min: 20, title: '收藏有礼' }],
    notice: '本店麻辣拌现点现拌，默认微辣；不能吃辣请备注。出餐约 12 分钟，感谢等待～',
    address: '沈阳市和平区太原街 65 号 万达广场 B1',
    facets: ['回头客 3000+', '食材当天采购', '出餐快'],
    menu: [
      {
        cat: '招牌必点', hint: '沈阳人自己的沙拉',
        items: [
          window.D('mabn-custom', '自选麻辣拌（9 样）', '🥘', 16.8, 680, {
            desc: '9 样自选 + 秘制拌料，酸甜麻辣自己定', tag: '招牌', sales: 1860, orig: 19.8,
            specs: [
              window.SP.taste(['经典麻辣', '酸甜微辣', '麻酱浓香', '藤椒麻香'], 1),
              window.SP.size([['标准份', 0], ['加量 1.3 倍', 4], ['加量 1.6 倍', 7]]),
              window.SP.spicy(['不辣', '微辣', '中辣', '重辣'], 1),
              window.SP.multi('add', '加料', [['午餐肉', 6], ['蟹棒', 4], ['鱼豆腐', 4], ['芝士年糕', 5], ['肥牛卷', 8], ['溏心蛋', 3]], '可多选')
            ]
          }),
          window.D('mabn-single', '单人解馋套餐', '🍱', 26.9, 820, {
            desc: '6 样自选 + 宽粉 + 冰镇酸梅汤', tag: '热销', sales: 1320, orig: 32.9,
            specs: [
              window.SP.taste(['经典麻辣', '酸甜微辣', '麻酱浓香'], 1),
              window.SP.spicy(['不辣', '微辣', '中辣', '重辣'], 1)
            ]
          }),
          window.D('mabn-double', '双人嗨拌套餐', '🍲', 49.9, 1560, {
            desc: '12 样自选 + 双主食 + 2 杯酸梅汤', tag: '超值', sales: 620, orig: 62,
            specs: [window.SP.spicy(['不辣', '微辣', '中辣', '重辣'], 1)]
          })
        ]
      },
      {
        cat: '自选加菜', hint: '凑单刚刚好',
        items: [
          window.D('mabn-kuanfen', '宽粉', '🍥', 5, 180, { desc: '东北宽粉，拌起来最挂汁', sales: 980 }),
          window.D('mabn-tudou', '土豆片', '🥔', 4, 120, { desc: '脆生生，多泡一会儿更入味', sales: 760 }),
          window.D('mabn-ou', '藕片', '🪷', 5, 90, { desc: '脆藕，酸甜口很搭', sales: 640 }),
          window.D('mabn-doupi', '豆皮', '🟨', 4, 150, { desc: '吸汁担当', sales: 890 }),
          window.D('mabn-yuwan', '鱼丸', '⚪', 6, 160, { desc: '手打鱼丸，Q 弹', sales: 580 }),
          window.D('mabn-lunch', '午餐肉', '🥓', 8, 240, { desc: '厚切，煎过更香', sales: 720 }),
          window.D('mabn-niangao', '芝士年糕', '🧀', 9, 280, { desc: '拉丝芝士年糕', sales: 410 }),
          window.D('mabn-beef', '肥牛卷', '🥩', 12, 320, { desc: '雪花肥牛，涮拌都行', sales: 530 }),
          window.D('mabn-noodle', '牛筋面', '🍜', 3, 210, { desc: '筋道，建议加一份', sales: 1100 }),
          window.D('mabn-greens', '青菜拼盘', '🥬', 6, 60, { desc: '油麦菜 + 生菜 + 菠菜', sales: 460 })
        ]
      },
      {
        cat: '饮品小食', hint: '',
        items: [
          window.D('mabn-drink', '冰镇酸梅汤', '🥤', 5, 120, { desc: '解辣神器，冰的', sales: 860 }),
          window.D('mabn-egg', '溏心蛋', '🥚', 3, 80, { desc: '流心，拌进去很香', sales: 690 })
        ]
      }
    ]
  },

  {
    id: 'm2',
    name: '柳州阿婆螺蛳粉',
    branch: '沈阳旗舰店',
    cats: ['lsf'],
    rating: 4.7,
    rateCount: 8654,
    monthSales: 5210,
    dist: 2.3,
    eta: 31,
    fee: 3,
    min: 20,
    pack: 1,
    service: '美团专送',
    brand: true,
    emojis: ['🍜', '🥚', '🌿', '🌶️'],
    art: ['#f6d39a', '#d69a52'],
    promoTiers: [{ need: 30, off: 9 }, { need: 50, off: 16 }, { need: 80, off: 28 }],
    tags: ['满30减9', '神券', '月售5000+', '美团专送'],
    coupons: [{ amount: 6, min: 40, title: '嗦粉专享券' }],
    notice: '汤底每天现熬，酸笋来自柳州。加臭加辣请备注；骑手可能在电梯里被认出来，请多包涵。',
    address: '沈阳市沈河区中街路 168 号 大悦城 B 馆 4F',
    facets: ['月售 5000+', '汤底现熬', '广西直供酸笋'],
    menu: [
      {
        cat: '招牌嗦粉', hint: '闻着上头，吃着上瘾',
        items: [
          window.D('lsf-classic', '经典原味螺蛳粉', '🍜', 16.9, 780, {
            desc: '酸笋、腐竹、花生、木耳，一样不少', tag: '招牌', sales: 3280, orig: 19.9,
            specs: [
              window.SP.spicy(['不辣', '微辣', '中辣', '特辣'], 1),
              window.SP.size([['标准份', 0], ['加粉', 3], ['加粉加腐竹', 6]]),
              window.SP.multi('add', '加料', [['炸蛋', 4], ['鸭脚', 7], ['腐竹', 3], ['酸笋', 3], ['油豆腐', 2], ['青菜', 3]])
            ]
          }),
          window.D('lsf-extra', '加臭加辣螺蛳粉', '🌶️', 19.9, 830, {
            desc: '双倍酸笋 + 双倍辣油，勇者限定', tag: '上头', sales: 1860,
            specs: [window.SP.spicy(['中辣', '特辣', '变态辣'], 1)]
          }),
          window.D('lsf-tomato', '番茄螺蛳粉', '🍅', 19.9, 760, {
            desc: '番茄汤底，酸香不臭，入门友好', sales: 1260,
            specs: [window.SP.spicy(['不辣', '微辣', '中辣'], 1)]
          }),
          window.D('lsf-dry', '干捞螺蛳粉', '🥢', 20.9, 790, {
            desc: '没有汤，酱汁全裹在粉上', sales: 980,
            specs: [window.SP.spicy(['微辣', '中辣', '特辣'], 0)]
          }),
          window.D('lsf-duckfoot', '鸭脚螺蛳粉', '🦆', 23.9, 910, {
            desc: '整只卤鸭脚，一嗦脱骨', tag: '满足', sales: 760,
            specs: [window.SP.spicy(['微辣', '中辣', '特辣'], 1)]
          })
        ]
      },
      {
        cat: '加料专区', hint: '会吃的人都加',
        items: [
          window.D('lsf-egg', '炸蛋', '🥚', 4, 160, { desc: '吸满汤汁的炸蛋，灵魂', sales: 2210 }),
          window.D('lsf-bamboo', '酸笋', '🎋', 4, 40, { desc: '闻着臭，吃着香', sales: 1680 }),
          window.D('lsf-tofu', '腐竹', '🟨', 4, 120, { desc: '大片腐竹，泡软了最好吃', sales: 1450 }),
          window.D('lsf-yudan', '卤蛋', '🥚', 3, 90, { desc: '卤了 4 小时', sales: 980 }),
          window.D('lsf-doufu', '油豆腐', '🧈', 3, 100, { desc: '一咬一包汤', sales: 870 })
        ]
      },
      {
        cat: '套餐饮品', hint: '',
        items: [
          window.D('lsf-double', '双人嗦粉套餐', '🍲', 39.9, 1680, { desc: '2 碗原味 + 2 份炸蛋 + 2 瓶豆奶', tag: '划算', sales: 420, orig: 49.9 }),
          window.D('lsf-milk', '冰豆奶', '🥛', 5, 130, { desc: '解辣，柳州人从小喝到大', sales: 1120 })
        ]
      }
    ]
  },

  {
    id: 'm3',
    name: '火鸡面研究所',
    branch: '辣哭你店',
    cats: ['hjm'],
    rating: 4.6,
    rateCount: 2103,
    monthSales: 1832,
    dist: 0.9,
    eta: 22,
    fee: 2,
    min: 15,
    pack: 1,
    service: '美团专送',
    brand: false,
    emojis: ['🌶️', '🍜', '🧀', '🥤'],
    art: ['#ffd0c2', '#ff6b52'],
    promoTiers: [{ need: 20, off: 4 }, { need: 35, off: 9 }, { need: 55, off: 16 }],
    tags: ['满20减4', '新店', '神券', '极速出餐'],
    coupons: [{ amount: 3, min: 18, title: '新店尝鲜券' }],
    notice: '辣度分级：1x 温柔、2x 上头、3x 怀疑人生。不能吃辣别逞强，本店不负责眼泪。',
    address: '沈阳市和平区南京南街 12 号 万象汇 5F',
    facets: ['出餐 10 分钟', '韩国进口面饼', '新店特惠'],
    menu: [
      {
        cat: '火鸡面系列', hint: '辣度自选',
        items: [
          window.D('hjm-origin', '原味火鸡面', '🌶️', 12.9, 640, {
            desc: '经典甜辣，越吃越上头', tag: '招牌', sales: 1260,
            specs: [
              window.SP.spicy(['1x 温柔', '2x 中辣', '3x 变态辣'], 0),
              window.SP.multi('add', '加料', [['芝士片', 4], ['煎蛋', 3], ['海苔碎', 2], ['年糕', 5], ['午餐肉', 6]])
            ]
          }),
          window.D('hjm-x2', '双倍辣火鸡面', '🔥', 14.9, 660, {
            desc: '双倍辣酱，请自备牛奶', tag: '挑战', sales: 580,
            specs: [window.SP.spicy(['2x 中辣', '3x 变态辣'], 1)]
          }),
          window.D('hjm-cheese', '芝士火鸡面', '🧀', 17.9, 820, {
            desc: '厚厚一层马苏里拉，辣度被温柔化解', sales: 760,
            specs: [window.SP.spicy(['1x 温柔', '2x 中辣', '3x 变态辣'], 1)]
          }),
          window.D('hjm-cream', '奶油火鸡面', '🍼', 16.9, 780, {
            desc: '奶油白酱 + 一点点辣，奶香很足', sales: 640
          }),
          window.D('hjm-chicken-set', '火鸡面 + 炸鸡套餐', '🍗', 32.9, 1180, {
            desc: '一碗面 + 半只炸鸡 + 可乐，碳水快乐', tag: '套餐', sales: 380
          })
        ]
      },
      {
        cat: '韩式小食', hint: '',
        items: [
          window.D('hjm-fried-chicken', '韩式炸鸡（半只）', '🍗', 29.9, 880, {
            desc: '现炸，外皮很脆', sales: 560,
            specs: [window.SP.taste(['原味', '甜辣', '蜂蜜芥末', '蒜香酱油'], 1)]
          }),
          window.D('hjm-ricecake', '芝士年糕', '🍢', 12, 420, { desc: '部队锅同款年糕', sales: 430 }),
          window.D('hjm-ball', '海苔饭团', '🍙', 8, 320, { desc: '午餐肉 + 海苔 + 米饭', sales: 390 }),
          window.D('hjm-egg', '煎蛋', '🍳', 3, 90, { desc: '溏心煎蛋', sales: 520 })
        ]
      },
      {
        cat: '解辣饮品', hint: '',
        items: [
          window.D('hjm-coke', '冰可乐', '🥤', 4, 140, { desc: '冰的，气很足', sales: 980 })
        ]
      }
    ]
  },

  {
    id: 'm4',
    name: '钢管厂五区小郡肝串串香',
    branch: '中街店',
    cats: ['cc'],
    rating: 4.7,
    rateCount: 1562,
    monthSales: 1203,
    dist: 3.4,
    eta: 36,
    fee: 4,
    min: 30,
    pack: 2,
    service: '美团专送',
    brand: true,
    emojis: ['🍢', '🌶️', '🥘', '🍺'],
    art: ['#ffcf9e', '#e85a2a'],
    promoTiers: [{ need: 50, off: 12 }, { need: 80, off: 25 }, { need: 120, off: 40 }],
    tags: ['满50减12', '神券', '夜宵', '美团专送'],
    coupons: [{ amount: 10, min: 80, title: '撸串满减券' }],
    notice: '锅底现炒，串串现穿。外卖锅底会单独装，回家加热 3 分钟即可开涮。',
    address: '沈阳市沈河区朝阳街 88 号 中街恒隆 5F',
    facets: ['成都老字号', '牛油锅底', '夜宵营业到 2 点'],
    menu: [
      {
        cat: '锅底蘸料', hint: '先选锅底',
        items: [
          window.D('cc-pot', '经典红油锅底', '🌶️', 12, 280, {
            desc: '牛油现炒，香而不燥', tag: '必点', sales: 890,
            specs: [window.SP.spicy(['微辣', '中辣', '特辣'], 1)]
          }),
          window.D('cc-pot2', '鸳鸯锅底', '🥘', 16, 300, { desc: '一半红油一半菌汤，照顾不能吃辣的', sales: 640 }),
          window.D('cc-oil', '油碟', '🥣', 3, 80, { desc: '香油 + 蒜泥 + 蚝油', sales: 980 })
        ]
      },
      {
        cat: '招牌串串', hint: '一把一把才过瘾',
        items: [
          window.D('cc-jun', '小郡肝串串', '🍢', 18, 360, {
            desc: '招牌小郡肝，10 签起点', tag: '招牌', sales: 1260,
            specs: [window.SP.size([['10 签', 0], ['20 签', 16], ['30 签', 30]], 0)]
          }),
          window.D('cc-beef', '牛肉串串', '🥩', 22, 420, { desc: '鲜牛肉现穿，10 签', sales: 980 }),
          window.D('cc-maodu', '毛肚', '🥬', 18, 260, { desc: '七上八下，脆得很', sales: 760 }),
          window.D('cc-yachang', '鸭肠', '🍜', 16, 240, { desc: '处理得很干净', sales: 540 })
        ]
      },
      {
        cat: '涮菜饮品', hint: '',
        items: [
          window.D('cc-kuanfen', '宽粉', '🍥', 6, 180, { desc: '吸满红油', sales: 880 }),
          window.D('cc-ou', '藕片', '🪷', 5, 90, { desc: '脆藕', sales: 720 }),
          window.D('cc-potato', '土豆片', '🥔', 5, 120, { desc: '煮久一点更绵', sales: 690 }),
          window.D('cc-milk', '唯怡豆奶', '🥛', 6, 150, { desc: '解辣标配', sales: 1020 })
        ]
      },
      {
        cat: '双人套餐', hint: '',
        items: [
          window.D('cc-set', '双人串串套餐', '🍲', 68, 1380, { desc: '锅底 + 30 签 + 毛肚 + 鸭肠 + 2 豆奶', tag: '超值', sales: 260, orig: 86 })
        ]
      }
    ]
  },

  {
    id: 'm5',
    name: '绝味鸭货',
    branch: '中街店',
    cats: ['ya'],
    rating: 4.8,
    rateCount: 12456,
    monthSales: 6842,
    dist: 0.6,
    eta: 20,
    fee: 2.5,
    min: 20,
    pack: 1,
    service: '美团专送',
    brand: true,
    emojis: ['🦆', '🌶️', '🍢', '🍺'],
    art: ['#f6d7b0', '#c96a2e'],
    promoTiers: [{ need: 25, off: 5 }, { need: 45, off: 12 }, { need: 70, off: 20 }],
    tags: ['满25减5', '月售6000+', '神券', '美团专送'],
    coupons: [{ amount: 4, min: 30, title: '追剧零食券' }],
    notice: '所有鸭货当天现卤，辣度可选。微辣也很辣，谨慎挑战变态辣。',
    address: '沈阳市沈河区中街路 88 号 新玛特 1F',
    facets: ['月售 6000+', '当天现卤', '真空锁鲜'],
    menu: [
      {
        cat: '招牌鸭货', hint: '追剧必备',
        items: [
          window.D('ya-neck', '招牌鸭脖（200g）', '🦆', 18.9, 460, {
            desc: '肉厚入味，越啃越香', tag: '招牌', sales: 3860, orig: 22.9,
            specs: [window.SP.spicy(['微辣', '中辣', '变态辣'], 0)]
          }),
          window.D('ya-lock', '鸭锁骨（200g）', '🍗', 16.9, 430, { desc: '肉多，啃起来很爽', sales: 2160 }),
          window.D('ya-foot', '鸭掌（150g）', '🦶', 19.9, 390, { desc: '脱骨，胶质满满', sales: 1680 }),
          window.D('ya-intestine', '鸭肠（100g）', '🍜', 15.9, 260, { desc: '脆爽，微辣刚好', sales: 980 }),
          window.D('ya-head', '鸭头（2 个）', '🦆', 12.9, 300, { desc: '老饕最爱', sales: 760 }),
          window.D('ya-platter', '鸭货拼盘', '🍱', 39.9, 980, { desc: '鸭脖 + 锁骨 + 鸭掌 + 藕片，追剧一套', tag: '热销', sales: 520 })
        ]
      },
      {
        cat: '素菜卤味', hint: '',
        items: [
          window.D('ya-maodu', '素毛肚（150g）', '🥬', 9.9, 180, { desc: '魔芋做的，脆脆的', sales: 1120 }),
          window.D('ya-lotus', '卤藕片（150g）', '🪷', 8.9, 150, { desc: '藕断丝连，辣得过瘾', sales: 980 }),
          window.D('ya-tofu', '卤豆干（150g）', '🟫', 7.9, 210, { desc: '老汤卤的，很有嚼劲', sales: 860 })
        ]
      },
      {
        cat: '解辣饮品', hint: '',
        items: [
          window.D('ya-plum', '冰镇酸梅汤', '🥤', 5, 120, { desc: '解辣解腻', sales: 1560 })
        ]
      }
    ]
  }
);
