/* ============================================================
   果果食光 · 100 家店 / 每店约 80 道 / 真实菜品图
   在原有 48 家手写店基础上扩充到 100 家；每店补足到 80 道。
   图片：同店绝不重复；跨店优先用使用次数最少的图。
   ============================================================ */
(function () {
  'use strict';
  if (!window.MERCHANTS || window.__GG_100_READY__) return;
  window.__GG_100_READY__ = true;

  var MERCHANTS = window.MERCHANTS;
  var CATS = window.CATS || [];
  var LIB = window.FOOD_LIBRARY || [];
  var CAT = {};
  CATS.forEach(function (c) { CAT[c.id] = c; });

  function h(s) {
    s = String(s || 'x');
    var n = 2166136261;
    for (var i = 0; i < s.length; i++) {
      n ^= s.charCodeAt(i);
      n = Math.imul(n, 16777619);
    }
    return n >>> 0;
  }
  function shuffle(arr, seed) {
    var a = arr.slice();
    var s = h(seed);
    for (var i = a.length - 1; i > 0; i--) {
      s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
      var j = s % (i + 1);
      var t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  function roundPrice(n) {
    n = Math.max(3.9, Number(n) || 12);
    return Math.round(n * 10) / 10;
  }
  function uniqByName(list) {
    var seen = {};
    return list.filter(function (d) {
      if (!d || !d.name || seen[d.name]) return false;
      seen[d.name] = true;
      return true;
    });
  }
  function countMenu(m) {
    return m.menu.reduce(function (n, g) { return n + g.items.length; }, 0);
  }

  /* ---------------- 菜品库：每类补充 20 道左右 ---------------- */
  var EXTRA = {
    mabn: ['麻辣拌（小份）','麻辣拌（大份）','麻酱麻辣拌','酸甜麻辣拌','藤椒麻辣拌','麻辣拌加宽粉','麻辣拌加方便面','麻辣拌加鸡架','麻辣拌加午餐肉','麻辣拌加鱼丸','麻辣拌加藕片','麻辣拌加土豆片','麻辣拌加海带','麻辣拌加豆皮','麻辣拌加西兰花','麻辣拌加虾滑','麻辣拌加肥牛','麻辣拌加鹌鹑蛋','麻辣拌双人餐','麻辣拌单人餐'],
    lsf: ['原味螺蛳粉','微辣螺蛳粉','中辣螺蛳粉','特辣螺蛳粉','番茄螺蛳粉','干捞螺蛳粉','螺蛳粉加鸭脚','螺蛳粉加猪脚','螺蛳粉加炸蛋','螺蛳粉加腐竹','螺蛳粉加酸笋','螺蛳粉加空心菜','螺蛳粉加腊肠','螺蛳粉加卤蛋','螺蛳粉加豆泡','螺蛳粉加螺肉','双人螺蛳粉','螺蛳粉套餐','螺蛳粉小份','螺蛳粉大份'],
    hjm: ['原味火鸡面','双倍辣火鸡面','芝士火鸡面','奶油火鸡面','咖喱火鸡面','番茄火鸡面','火鸡面加蛋','火鸡面加芝士','火鸡面加午餐肉','火鸡面加年糕','火鸡面加鱼饼','火鸡面加海苔','火鸡面套餐','火鸡面小份','火鸡面大份','火鸡面拌饭','火鸡面饭团','火鸡面双人餐','火鸡面加鸡爪','火鸡面加宽粉'],
    cc: ['串串香锅底','麻辣锅底','番茄锅底','菌汤锅底','牛肉串','羊肉串','小郡肝','毛肚','鸭肠','黄喉','午餐肉','鱼豆腐','虾滑','宽粉','藕片','土豆片','西兰花','油豆皮','鹌鹑蛋','双人串串套餐','四人串串套餐','蘸料'],
    ya: ['鸭脖（微辣）','鸭脖（重辣）','鸭锁骨','鸭翅','鸭掌','鸭头','鸭肠','鸭舌','鸭胗','卤鸡架','卤鸡爪','卤藕片','卤海带','卤豆干','卤蛋','卤花生','卤毛豆','鸭货拼盘','素卤拼盘','鸭货礼盒'],
    bbq: ['羊肉串','牛肉串','烤鸡翅','烤鸡架','烤鸡爪','烤板筋','烤心管','烤实蛋','烤香肠','烤玉米','烤茄子','烤韭菜','烤金针菇','烤馒头片','烤面包片','烤冷面','烤生蚝','烤扇贝','烤大虾','烤羊排','烤猪蹄','烤豆皮','烤宽粉','烤鸡皮','烤牛板筋','烤鸡胗','烤鱼豆腐','烤年糕','烤面筋','烤韭菜盒子'],
    xj: ['新疆炒米粉','鸡肉炒米粉','牛肉炒米粉','全家福炒米粉','酱香炒米粉','微辣炒米粉','中辣炒米粉','爆辣炒米粉','炒米粉加馕','炒米粉加鸡肉','炒米粉加牛肉','炒米粉加宽粉','炒米粉加芹菜','炒米粉加泡菜','新疆大盘鸡','大盘鸡拌面','椒麻鸡','烤包子','馕包肉','酸奶粽子','新疆酸奶','卡瓦斯'],
    thl: ['冰糖葫芦（山楂）','冰糖葫芦（草莓）','冰糖葫芦（葡萄）','冰糖葫芦（橘子）','冰糖葫芦（猕猴桃）','冰糖葫芦（圣女果）','冰糖葫芦（山药豆）','冰糖葫芦（黑枣）','冰糖葫芦（核桃）','冰糖葫芦（糯米）','冰糖葫芦（豆沙）','冰糖葫芦（巧克力）','冰糖葫芦（酸奶）','冰糖葫芦（抹茶）','冰糖葫芦（椰蓉）','冰糖葫芦（坚果）','迷你糖葫芦','彩虹糖葫芦','糖葫芦礼盒','糖雪球'],
    db: ['锅包肉','溜肉段','地三鲜','尖椒干豆腐','酸菜白肉','小鸡炖蘑菇','猪肉炖粉条','杀猪菜','酱大骨','铁锅炖大鹅','铁锅炖鱼','拌鸡架','熏鸡架','烤鸡架','大拉皮','老虎菜','蘸酱菜','韭菜盒子','玉米饼','酸菜饺子','血肠','雪绵豆沙','东北乱炖','干煸茧蛹','锅包鱼','溜肝尖','酸菜粉','排骨炖豆角','得莫利炖鱼','哈尔滨红肠'],
    nc: ['珍珠奶茶','布丁奶茶','椰果奶茶','红豆奶茶','燕麦奶茶','芋泥奶茶','黑糖珍珠奶茶','芝士奶盖茶','葡萄果茶','草莓果茶','芒果果茶','柠檬茶','百香果茶','杨枝甘露','多肉葡萄','满杯橙橙','冰淇淋红茶','四季春茶','茉莉绿茶','柠檬水','椰奶','双皮奶','奶茶三兄弟','芋圆奶茶','奶绿','生椰拿铁','珍珠奶绿','大满贯奶茶'],
    mlt: ['麻辣烫（微辣）','麻辣烫（中辣）','麻辣烫（重辣）','麻酱麻辣烫','番茄麻辣烫','骨汤麻辣烫','菌汤麻辣烫','麻辣烫加宽粉','麻辣烫加方便面','麻辣烫加肥牛','麻辣烫加虾滑','麻辣烫加鱼丸','麻辣烫加午餐肉','麻辣烫加鹌鹑蛋','麻辣烫加豆皮','麻辣烫加海带','麻辣烫加藕片','麻辣烫加土豆片','麻辣烫加西兰花','麻辣烫加粉丝','单人麻辣烫','双人麻辣烫'],
    hotpot: ['牛油锅底','番茄锅底','菌汤锅底','清汤锅底','毛肚','鸭肠','黄喉','肥牛','肥羊','虾滑','午餐肉','鸭血','豆皮','宽粉','藕片','土豆片','金针菇','娃娃菜','茼蒿','油条','火锅面','双人火锅套餐','四人火锅套餐','蘸料'],
    mian: ['牛肉面','牛腩面','拉面','刀削面','炸酱面','打卤面','酸辣粉','米线','砂锅面','冷面','拌面','炒面','牛肉面加肉','牛肉面加蛋','牛肉面加小菜','面馆套餐','大碗面','小碗面','牛肉汤','牛杂汤'],
    fast: ['黄焖鸡米饭','黄焖排骨米饭','黄焖鸡小份','黄焖鸡大份','鸡腿饭','卤肉饭','照烧鸡饭','咖喱鸡饭','番茄牛腩饭','鱼香肉丝饭','宫保鸡丁饭','土豆牛肉饭','盒饭两荤一素','盒饭一荤两素','蛋炒饭','扬州炒饭','鸡腿','卤蛋','紫菜蛋花汤','酸辣汤'],
    cx: ['水煮鱼','水煮肉片','毛血旺','辣子鸡','宫保鸡丁','鱼香肉丝','回锅肉','麻婆豆腐','干煸四季豆','酸菜鱼','剁椒鱼头','小炒黄牛肉','农家小炒肉','干锅花菜','干锅肥肠','泡椒鸡杂','麻辣香锅','川味凉面','红油抄手','口水鸡'],
    yue: ['腊味煲仔饭','滑鸡煲仔饭','排骨煲仔饭','牛腩煲仔饭','叉烧饭','烧鸭饭','烧鹅饭','白切鸡','豉汁蒸排骨','虾饺','烧卖','叉烧包','流沙包','肠粉','干炒牛河','菠萝包','例汤','双拼饭','三拼饭','糖水'],
    han: ['石锅拌饭','牛肉拌饭','五花肉拌饭','部队锅','韩式炸鸡','甜辣炸鸡','酱油炸鸡','芝士年糕','炒年糕','韩式冷面','大酱汤','泡菜汤','海带汤','韩式烤肉','烤五花肉','烤牛舌','泡菜饼','海鲜饼','紫菜包饭','韩式鸡爪'],
    jp: ['三文鱼寿司','金枪鱼寿司','鳗鱼寿司','虾寿司','玉子烧寿司','加州卷','三文鱼刺身','金枪鱼刺身','鳗鱼饭','天妇罗','炸猪排','咖喱饭','寿喜锅','味增汤','日式煎饺','章鱼小丸子','鳗鱼玉子烧','海鲜丼','亲子丼','日式拉面'],
    light: ['鸡胸肉沙拉','牛油果沙拉','三文鱼沙拉','虾仁沙拉','藜麦沙拉','凯撒沙拉','田园沙拉','鸡蛋沙拉','金枪鱼沙拉','鸡胸肉卷','全麦三明治','低卡饭团','希腊酸奶','蛋白棒','果蔬汁','燕麦碗','奇亚籽布丁','烤鸡胸','烤时蔬','低卡意面'],
    coffee: ['美式咖啡','拿铁','生椰拿铁','燕麦拿铁','香草拿铁','焦糖拿铁','摩卡','卡布奇诺','澳白','冷萃','冰美式','浓缩咖啡','手冲咖啡','抹茶拿铁','可可','热巧克力','牛角包','可颂','提拉米苏','巴斯克蛋糕','曲奇','贝果','三明治'],
    dessert: ['提拉米苏','巴斯克芝士蛋糕','草莓蛋糕','巧克力蛋糕','芋泥蛋糕','芒果千层','榴莲千层','蛋挞','泡芙','舒芙蕾','布丁','双皮奶','杨枝甘露','雪媚娘','班戟','马卡龙','可颂','丹麦酥','吐司','贝果','甜甜圈','曲奇','布朗尼','冰淇淋'],
    fruit: ['水果捞','芒果水果捞','草莓水果捞','西瓜水果捞','葡萄水果捞','混合水果捞','酸奶水果捞','椰奶水果捞','鲜切西瓜','鲜切芒果','鲜切草莓','鲜切葡萄','鲜切菠萝','鲜切哈密瓜','果切拼盘','莓果拼盘','车厘子盒','蓝莓盒','水果沙拉','果汁'],
    night: ['炸串（鸡肉）','炸串（牛肉）','炸串（鸡架）','炸鸡柳','炸鸡叉骨','炸蘑菇','炸豆皮','炸年糕','炸香肠','炸里脊','铁板鱿鱼','铁板豆腐','铁板冷面','铁板鸡架','臭豆腐','烤冷面','烤肠','烤面筋','烤毛蛋','夜市套餐'],
    qz: ['牛肉拉面','牛肉面','牛腩面','羊肉面','牛肉水饺','羊肉水饺','牛肉包子','羊肉烧麦','牛肉烧麦','手抓羊肉','羊肉汤','牛肉汤','大盘鸡','馕包肉','烤羊肉串','烤牛肉串','凉皮','凉面','小菜','酸奶']
  };

  var COMMON_NAMES = [
    '米饭','卤蛋','煎蛋','冰镇可乐','雪碧','矿泉水','酸梅汤','柠檬水','王老吉','啤酒',
    '拍黄瓜','花生米','毛豆','泡菜','海带丝','土豆丝','小酥肉','鸡米花','薯条','烤肠',
    '春卷','红糖糍粑','玉米','蒸饺','小笼包','蛋挞','冰淇淋','水果拼盘','鸡汤','紫菜蛋花汤',
    '酸辣汤','馄饨','蛋炒饭','牛肉面','炸酱面','水饺','包子','烧麦','手抓饼','煎饼果子',
    '肉夹馍','凉皮','烤冷面','关东煮','卤鸡爪','卤豆干','紫菜包饭','鸡块','洋葱圈','布丁'
  ];

  var BASE_PRICE = { mabn: 16, lsf: 18, hjm: 17, cc: 7, ya: 18, bbq: 12, xj: 20, thl: 9,
    db: 28, nc: 14, mlt: 18, hotpot: 26, mian: 18, fast: 18, cx: 26, yue: 24, han: 24,
    jp: 26, light: 22, coffee: 16, dessert: 18, fruit: 16, night: 11, qz: 22 };

  var EMOJI = [
    ['锅包肉','🥩'],['肉段','🥩'],['地三鲜','🍆'],['酸菜','🥬'],['鸡','🍗'],['鱼','🐟'],
    ['虾','🦐'],['蟹','🦀'],['牛','🥩'],['羊','🍖'],['肉','🥩'],['排骨','🍖'],['翅','🍗'],
    ['面','🍜'],['粉','🍜'],['米线','🍜'],['拌','🥗'],['饭','🍚'],['饺','🥟'],['包','🥟'],
    ['烧麦','🥟'],['馄饨','🥟'],['饼','🫓'],['馍','🫓'],['凉皮','🥗'],['粥','🥣'],['汤','🍲'],
    ['火锅','🫕'],['串','🍢'],['烤','🍢'],['炸','🍤'],['蛋糕','🍰'],['甜','🍰'],['冰淇淋','🍦'],
    ['糖葫芦','🍡'],['奶','🧋'],['茶','🧋'],['咖啡','☕'],['果','🍉'],['水果','🍉'],['沙拉','🥗'],
    ['寿司','🍣'],['刺身','🍣'],['披萨','🍕'],['汉堡','🍔'],['薯条','🍟'],['鸡块','🍗'],
    ['鸭','🦆'],['卤','🍗'],['花生','🥜'],['毛豆','🫛'],['玉米','🌽'],['蛋','🥚']
  ];

  function emojiFor(name, cat) {
    for (var i = 0; i < EMOJI.length; i++) if (name.indexOf(EMOJI[i][0]) >= 0) return EMOJI[i][1];
    return CAT[cat] ? CAT[cat].emoji : '🍽️';
  }

  function photoCatForName(name, cat) {
    var n = String(name);
    if (/奶茶|奶盖|奶绿|果茶|茶|咖啡|拿铁|美式|摩卡|卡布|澳白|冷萃|可可|热巧克力|汁|可乐|雪碧|饮|啤酒|椰|柠檬|杨枝|双皮奶/.test(n)) {
      return /咖啡|拿铁|美式|摩卡|卡布|澳白|冷萃|浓缩|手冲|可可/.test(n) ? 'coffee' : 'drink';
    }
    if (/糖葫芦|蛋糕|甜|冰淇淋|布丁|泡芙|蛋挞|提拉米苏|马卡龙|可颂|丹麦酥|吐司|贝果|甜甜圈|曲奇|布朗尼|巴斯克|雪媚娘|班戟|千层/.test(n)) return 'dessert';
    if (/水果|果切|果捞|莓|芒果|西瓜|葡萄|菠萝|哈密瓜|车厘子|蓝莓|橙|香蕉|梨/.test(n)) return 'fruit';
    if (/沙拉|轻食|牛油果|藜麦|凯撒/.test(n)) return 'salad';
    if (/寿司|刺身|三文鱼|金枪鱼|鳗鱼|丼|天妇罗|寿喜锅/.test(n)) return 'sushi';
    if (/披萨/.test(n)) return 'pizza';
    if (/汉堡/.test(n)) return 'burger';
    if (/炸鸡|薯条|鸡米花|炸串|鸡块|洋葱圈|鸡叉骨|鸡柳/.test(n)) return 'fried';
    if (/饺子|蒸饺|水饺|包子|烧麦|馄饨|锅贴|煎饺/.test(n)) return 'dumpling';
    if (/饭|煲仔|拌饭|盖饭|炒饭|丼/.test(n)) return 'rice';
    if (/面|粉|米线|拉面|螺蛳|凉皮|冷面|炒面|拌面/.test(n)) return 'noodles';
    if (/火锅|锅底|麻辣烫|串串|毛肚|鸭肠|黄喉|鸭血/.test(n)) return 'hotpot';
    if (/烤|串|鸡架|翅|羊|牛板筋|板筋|心管|实蛋|肉/.test(n)) return 'bbq';
    if (/海鲜|鱼|虾|蟹|鱿鱼|生蚝|扇贝/.test(n)) return 'seafood';
    if (/粥|早餐|蛋|吐司/.test(n)) return 'breakfast';
    if (/三明治|卷|手抓饼|煎饼|肉夹馍|馍|饼/.test(n)) return 'sandwich';
    if (cat === 'jp') return 'sushi';
    if (cat === 'han') return 'korean';
    if (cat === 'light') return 'salad';
    if (cat === 'nc') return 'drink';
    if (cat === 'coffee') return 'coffee';
    if (cat === 'dessert' || cat === 'thl') return 'dessert';
    if (cat === 'fruit') return 'fruit';
    if (cat === 'bbq' || cat === 'night' || cat === 'ya') return 'bbq';
    if (cat === 'mabn' || cat === 'mlt' || cat === 'cc' || cat === 'hotpot') return 'hotpot';
    return 'chinese';
  }

  function descFor(name, cat) {
    if (/奶茶|茶|咖啡|汁|可乐|雪碧|饮/.test(name)) return '现做现摇，冰爽解腻。';
    if (/蛋糕|甜|冰淇淋|糖葫芦|布丁|泡芙|蛋挞/.test(name)) return '甜度刚好，饭后刚好。';
    if (/沙拉|轻食/.test(name)) return '清爽低负担，酱汁另装。';
    if (/面|粉|米线/.test(name)) return '现点现煮，汤底浓郁。';
    if (/饭|盖饭|拌饭|煲仔/.test(name)) return '现炒现做，锅气十足。';
    return '现点现做，热气腾腾。';
  }

  function makeSource(name, cat, idx) {
    var base = BASE_PRICE[cat] || 18;
    var p = base + (h(name + cat) % 120) / 10;
    if (/小份|单人/.test(name)) p *= 0.72;
    if (/大份|双人|四人|套餐|拼盘|礼盒/.test(name)) p *= 1.55;
    return {
      name: name,
      emoji: emojiFor(name, cat),
      price: roundPrice(p),
      kcal: /奶茶|茶|咖啡|汁|可乐|饮/.test(name) ? 80 + h(name) % 180 : 120 + h(name) % 680,
      desc: descFor(name, cat),
      photoCat: photoCatForName(name, cat),
      sourceCat: cat,
      specs: null,
      tag: ''
    };
  }

  /* ---------------- 分类池 ---------------- */
  var poolByCat = {};
  CATS.forEach(function (c) { poolByCat[c.id] = []; });
  function addToPool(cat, src) {
    if (!poolByCat[cat]) poolByCat[cat] = [];
    if (!poolByCat[cat].some(function (x) { return x.name === src.name; })) {
      poolByCat[cat].push(src);
    }
  }

  // 原有 48 家店的菜品，按店所属分类进入池子
  MERCHANTS.forEach(function (m) {
    m.menu.forEach(function (g) {
      g.items.forEach(function (d) {
        m.cats.forEach(function (c) { addToPool(c, d); });
      });
    });
  });

  // 分类补充菜
  Object.keys(EXTRA).forEach(function (cat) {
    EXTRA[cat].forEach(function (name, i) { addToPool(cat, makeSource(name, cat, i)); });
  });

  // 通用配菜 / 饮品，单独一个池
  var COMMON = COMMON_NAMES.map(function (name, i) {
    var cat = /奶|茶|咖啡|汁|可乐|雪碧|啤酒|饮/.test(name) ? 'nc'
      : /蛋挞|冰淇淋|布丁|蛋糕/.test(name) ? 'dessert'
      : /水果/.test(name) ? 'fruit' : 'db';
    return makeSource(name, cat, i);
  });

  function sourcesFor(cats) {
    var out = [];
    cats.forEach(function (c) {
      (poolByCat[c] || []).forEach(function (d) { out.push(d); });
    });
    return uniqByName(out);
  }

  function isDrink(d) { return /drink|coffee/.test(d.photoCat || ''); }
  function isSweet(d) { return /dessert|fruit|bakery|icecream/.test(d.photoCat || ''); }
  function isStaple(d) {
    return /noodles|rice|dumpling|hotpot|breakfast|sandwich/.test(d.photoCat || '') ||
      /饭|面|粉|饺|包|饼|馍|粥|汤/.test(d.name || '');
  }
  function groupFor(d, isNew, before) {
    if (isNew && before < 8) return '招牌必点';
    if (isDrink(d) || isSweet(d)) return '饮品甜点';
    if (isStaple(d)) return '主食小吃';
    return '人气推荐';
  }
  function addMenuItem(m, dish, group) {
    var g = null;
    for (var i = 0; i < m.menu.length; i++) if (m.menu[i].cat === group) { g = m.menu[i]; break; }
    if (!g) {
      g = { cat: group, hint: group === '饮品甜点' ? '解辣解腻' : '', items: [] };
      m.menu.push(g);
    }
    g.items.push(dish);
  }

  function cloneDish(src, m, idx, name, variant) {
    var factor = 0.94 + (h(m.id + src.name) % 13) / 100;
    var price = roundPrice(src.price * factor);
    if (/小份|单人/.test(name)) price = roundPrice(price * 0.86);
    if (/大份|双人|四人|套餐|拼盘|礼盒/.test(name)) price = roundPrice(price * 1.42);
    return {
      id: m.id + '-x' + idx,
      name: name,
      emoji: src.emoji || emojiFor(name, (m.cats && m.cats[0]) || 'db'),
      price: price,
      kcal: src.kcal || (120 + h(name) % 680),
      desc: (src.desc || descFor(name, (m.cats && m.cats[0]) || 'db')) + (variant ? ' ' + variant : ''),
      orig: src.orig || null,
      sales: 60 + h(m.id + name) % 2200,
      good: 94 + h(name + m.id + 'g') % 5,
      tag: src.tag || '',
      specs: variant ? null : (src.specs || null),
      soldOut: false,
      unit: src.unit || '份',
      bg: src.bg || null,
      photoCat: src.photoCat || photoCatForName(name, (m.cats && m.cats[0]) || 'db')
    };
  }

  function fillShop(m, isNew) {
    var target = 80;
    var used = {};
    m.menu.forEach(function (g) { g.items.forEach(function (d) { used[d.name] = true; }); });
    var current = countMenu(m);
    var specific = sourcesFor(m.cats);
    var common = COMMON;
    var pools = [shuffle(specific, m.id + 's'), shuffle(common, m.id + 'c')];
    var idx = 0;
    var added = 0;

    function addFrom(src, variant) {
      if (current >= target) return false;
      var name = variant ? src.name + '（' + variant + '）' : src.name;
      if (used[name]) return false;
      used[name] = true;
      var dish = cloneDish(src, m, ++idx, name, variant || '');
      if (isNew && current < 8) dish.tag = '招牌';
      else if (current % 11 === 0) dish.tag = '热销';
      addMenuItem(m, dish, groupFor(dish, isNew, current));
      current++;
      added++;
      return true;
    }

    pools.forEach(function (pool) {
      for (var i = 0; i < pool.length && current < target; i++) addFrom(pool[i], '');
    });

    if (current < target) {
      var suffixes = ['小份', '大份', '单人餐', '双人餐', '加料版', '套餐'];
      var bases = specific.concat(common);
      for (var s = 0; s < suffixes.length && current < target; s++) {
        for (var j = 0; j < bases.length && current < target; j++) addFrom(bases[j], suffixes[s]);
      }
    }
    if (current < target) {
      var k = 1;
      while (current < target) {
        addFrom(specific[0] || common[0] || { name: '招牌小吃', price: 12, photoCat: 'snack' }, '限定' + k++);
      }
    }
    m._added = added;
  }

  // 原有 48 家店，先保留原菜单，再补到 80
  MERCHANTS.forEach(function (m) { fillShop(m, false); });

  /* ---------------- 新增 52 家店 ---------------- */
  var SEEDS = [
    ['g1','老街麻辣拌','mabn','和平区','太原街'],['g2','小满麻辣拌','mabn','沈河区','中街'],
    ['g3','柳州印象螺蛳粉','lsf','铁西区','兴华街'],['g4','螺味小馆','lsf','皇姑区','北行'],
    ['g5','火鸡面食堂','hjm','沈河区','五爱'],['g6','辣面研究所','hjm','大东区','东中街'],
    ['g7','老成都串串香','cc','和平区','西塔'],['g8','巷子串串','cc','铁西区','铁西广场'],
    ['g9','鸭掌门','ya','沈河区','中街'],['g10','卤味小铺','ya','大东区','滂江街'],
    ['g11','铁西炭火烧烤','bbq','铁西区','卫工街'],['g12','深夜烤场','bbq','浑南区','奥体'],
    ['g13','疆来炒米粉','xj','和平区','太原街'],['g14','天山米粉','xj','沈河区','中街'],
    ['g15','老城糖葫芦','thl','沈河区','中街'],['g16','冰糖小串','thl','大东区','龙之梦'],
    ['g17','老东北铁锅炖','db','浑南区','长白'],['g18','奉天小馆','db','沈河区','中街'],
    ['g19','茶小满','nc','和平区','太原街'],['g20','奶盖星球','nc','沈河区','中街'],
    ['g21','麻辣烫研究所','mlt','铁西区','铁西广场'],['g22','一碗麻辣烫','mlt','皇姑区','北行'],
    ['g23','蜀门火锅','hotpot','和平区','西塔'],['g24','铜锅涮肉','hotpot','沈河区','中街'],
    ['g25','面香居','mian','铁西区','兴华街'],['g26','一碗好面','mian','沈河区','中街'],
    ['g27','饭点快餐','fast','浑南区','奥体'],['g28','城市食堂','fast','皇姑区','北行'],
    ['g29','川湘人家','cx','和平区','太原街'],['g30','小炒江湖','cx','铁西区','铁西广场'],
    ['g31','粤味小馆','yue','和平区','西塔'],['g32','煲仔时光','yue','沈河区','中街'],
    ['g33','首尔食堂','han','和平区','西塔'],['g34','韩味小馆','han','铁西区','铁西广场'],
    ['g35','鱼町日料','jp','和平区','西塔'],['g36','一口寿司','jp','沈河区','中街'],
    ['g37','轻食日记','light','浑南区','奥体'],['g38','绿色碗','light','和平区','太原街'],
    ['g39','晨光咖啡','coffee','沈河区','中街'],['g40','街角咖啡','coffee','铁西区','兴华街'],
    ['g41','甜屋','dessert','和平区','太原街'],['g42','奶油研究所','dessert','沈河区','中街'],
    ['g43','鲜果盒子','fruit','浑南区','奥体'],['g44','果然新鲜','fruit','皇姑区','北行'],
    ['g45','兴顺夜市','night','铁西区','兴顺街'],['g46','老北市夜市','night','和平区','北市场'],
    ['g47','清真小馆','qz','沈河区','中街'],['g48','牛肉面清真','qz','和平区','西塔'],
    ['g49','老铁烤串','bbq','大东区','龙之梦'],['g50','奶茶铺子','nc','浑南区','奥体'],
    ['g51','蛋糕日记','dessert','浑南区','长白'],['g52','盖饭工坊','fast','沈河区','五爱']
  ];

  function makeShop(seed) {
    var id = seed[0], name = seed[1], cat = seed[2], area = seed[3], street = seed[4];
    var c = CAT[cat] || { name: '美食', emoji: '🍽️' };
    var hs = h(id);
    var m = {
      id: id,
      name: name,
      branch: street + '店',
      cats: [cat],
      rating: Math.round((4.4 + (hs % 6) / 10) * 10) / 10,
      rateCount: 600 + hs % 8800,
      monthSales: 380 + (hs >> 3) % 4600,
      dist: Math.round((0.6 + (hs % 29) / 10) * 10) / 10,
      eta: 20 + hs % 20,
      fee: [0, 1.5, 2, 2.5, 3][hs % 5],
      min: 15 + hs % 20,
      pack: [1, 1.5, 2, 3][hs % 4],
      service: hs % 3 === 0 ? '商家自配' : '美团专送',
      brand: hs % 4 === 0,
      emojis: [c.emoji, '🍜', '🥢', '🍵'],
      art: (window.GG && GG.artColors ? GG.artColors[hs % GG.artColors.length] : ['#ffe5b8', '#ffb46b']),
      promoTiers: [{ need: 25, off: 6 }, { need: 45, off: 13 }, { need: 68, off: 22 }],
      tags: ['回头客多', '出餐快', '食材新鲜'],
      coupons: [
        { amount: 5, min: 30, title: '新客立减' },
        { amount: 3, min: 18, title: '收藏有礼' }
      ],
      notice: c.name + '现点现做，出餐约 ' + (20 + hs % 20) + ' 分钟；高峰期请耐心等待。',
      address: '沈阳市' + area + street + (hs % 120 + 1) + '号',
      facets: ['本地人爱吃', '现点现做', '出餐快'],
      menu: []
    };
    MERCHANTS.push(m);
    fillShop(m, true);
  }
  SEEDS.forEach(makeShop);

  /* 同名菜最多出现在“该菜有几张不同图”的店里；保证不同店同名菜不撞图 */
  function capDuplicateBaseNames() {
    var seen = {};
    MERCHANTS.forEach(function (m) {
      var shopSeen = {};
      m.menu.forEach(function (g) {
        g.items = g.items.filter(function (d) {
          var base = baseDishName(d.name);
          var pool = EXACT_POOL[base] || EXACT_POOL[EXACT_ALIAS[base]];
          var cap = pool && pool.length ? pool.length : 1;
          if (shopSeen[base]) return true;
          if (!seen[base]) seen[base] = [];
          if (seen[base].length < cap) {
            seen[base].push(m.id);
            shopSeen[base] = true;
            return true;
          }
          return false;
        });
      });
      m.menu = m.menu.filter(function (g) { return g.items.length > 0; });
    });
  }

  /* ---------------- 真实图片分配 ---------------- */
  var FAMILY = {
    chinese: ['chinese', 'noodles', 'rice', 'dumpling', 'hotpot', 'bbq'],
    noodles: ['noodles', 'chinese', 'hotpot', 'dumpling', 'rice', 'bbq'],
    rice: ['rice', 'chinese', 'bbq', 'noodles', 'hotpot'],
    dumpling: ['dumpling', 'chinese', 'noodles', 'rice'],
    bbq: ['bbq', 'chinese', 'fried', 'rice', 'noodles'],
    hotpot: ['hotpot', 'chinese', 'noodles', 'bbq'],
    drink: ['drink', 'coffee', 'dessert', 'fruit', 'bakery'],
    coffee: ['coffee', 'drink', 'bakery', 'dessert'],
    dessert: ['dessert', 'bakery', 'icecream', 'fruit', 'drink'],
    bakery: ['bakery', 'dessert', 'breakfast', 'coffee'],
    icecream: ['icecream', 'dessert', 'bakery'],
    fruit: ['fruit', 'dessert', 'drink', 'salad'],
    salad: ['salad', 'breakfast', 'seafood', 'rice'],
    breakfast: ['breakfast', 'bakery', 'salad', 'coffee'],
    sushi: ['sushi', 'seafood', 'korean', 'rice'],
    korean: ['korean', 'bbq', 'rice', 'seafood'],
    seafood: ['seafood', 'sushi', 'chinese', 'rice'],
    burger: ['burger', 'fried', 'sandwich', 'pizza'],
    pizza: ['pizza', 'burger', 'fried', 'sandwich'],
    fried: ['fried', 'burger', 'bbq', 'snack'],
    sandwich: ['sandwich', 'burger', 'breakfast', 'fried'],
    snack: ['snack', 'fried', 'bakery', 'fruit']
  };
  var photosByCat = {};
  var allPhotos = [];
  var photoUse = {};
  var typePhotos = {};
  var BAD_WORDS = ['chef', 'woman', 'women', 'man', 'men', 'girl', 'boy', 'person', 'people',
    'hands', 'hand', 'holding', 'cooking', 'baker', 'barista', 'market', 'kitchen', 'friends',
    'family', 'waiter', 'mixologist', 'cafe', 'background', 'texture', 'raw', 'uncooked',
    'ingredient', 'ingredients', 'spices', 'herbs', 'vineyard', 'water', 'harvested', 'farmer',
    'basket', 'flour', 'dough', 'studio', 'powder', 'display'];
  var BAD_PHRASES = ['pasta-2', 'crate-of-eggs', 'fresh-vegetables', 'broccoli-and-bell-peppers',
    'lemons-on-knit', 'bowl-of-pistachios', 'clear-glass-of-water', 'pasta-spaghetti-with-basil',
    'chocolate-swirl', 'coffee-beans', 'splashing-in-water', 'fresh-and-vibrant-vegetables',
    'freshly-harvested', 'organic-vegetables', 'vegetables-for-healthy', 'chili-peppers-close-up',
    'wooden-roller', 'covered-by-flour', 'rainbow-of-fresh', 'vegetables-and-fruits',
    'fruits-and-vegetables', 'fresh-garden-vegetables', 'fresh-and-juicy-tomato',
    'tomato-photography', 'vegetables-on-rustic', 'smoothie-bowl', 'empty', 'bottle'];
  var WEST = ['burger', 'burgers', 'pizza', 'pizzas', 'taco', 'tacos', 'burrito', 'burritos',
    'sandwich', 'sandwiches', 'wrap', 'wraps', 'panini', 'quesadilla', 'hotdog', 'hotdogs',
    'fries', 'french-fries'];
  var DRINK_FORMS = ['smoothie', 'smoothies', 'juice', 'juices', 'lemonade', 'milkshake',
    'cocktail', 'cocktails', 'drink', 'drinks'];

  function westernDish(name) {
    return /汉堡|披萨|三明治|塔可|热狗|薯条|墨西哥|卷饼/.test(String(name || ''));
  }
  function drinkDish(name) {
    return /汤|茶|汁|饮|奶|咖啡|酒|可乐|雪碧|水|甘露|冰沙/.test(String(name || ''));
  }
  function photoAllowedForDish(p, name) {
    var words = slugWords(p.slug);
    if (!westernDish(name)) {
      for (var i = 0; i < WEST.length; i++) if (words.indexOf(WEST[i]) >= 0) return false;
    }
    if (!drinkDish(name)) {
      if (p._primary === 'tea' || p._primary === 'coffee') return false;
      for (var j = 0; j < DRINK_FORMS.length; j++) if (words.indexOf(DRINK_FORMS[j]) >= 0) return false;
    }
    return true;
  }
  var TYPE_WORDS = {
    chicken: ['chicken', 'wing', 'wings', 'drumstick', 'poultry'],
    beef: ['beef', 'steak', 'brisket'],
    pork: ['pork', 'ribs', 'rib', 'bacon', 'ham', 'sausage', 'meatball', 'meatballs'],
    lamb: ['lamb', 'mutton', 'kebab', 'kebabs'],
    meat: ['meat', 'skewer', 'skewers'],
    duck: ['duck'],
    fish: ['fish', 'salmon', 'tuna', 'cod', 'trout'],
    shrimp: ['shrimp', 'prawn', 'prawns'],
    seafood: ['seafood', 'oyster', 'lobster', 'crab', 'squid', 'calamari'],
    egg: ['egg', 'eggs', 'omelette', 'frittata'],
    noodle: ['noodle', 'noodles', 'ramen', 'pasta', 'spaghetti', 'pho', 'udon', 'linguine', 'lasagna', 'chow-mein'],
    rice: ['rice', 'risotto', 'paella', 'bibimbap', 'poke'],
    dumpling: ['dumpling', 'dumplings', 'gyoza', 'wonton', 'wontons', 'bao', 'dim-sum', 'dimsum', 'pierogi'],
    bread: ['bread', 'croissant', 'croissants', 'toast', 'bagel', 'pastry', 'bun', 'sourdough', 'loaf'],
    cake: ['cake', 'cakes', 'cheesecake', 'tart', 'pie', 'cupcake', 'brownie', 'tiramisu', 'macaron'],
    cookie: ['cookie', 'cookies', 'donut', 'doughnut'],
    icecream: ['ice-cream', 'icecream', 'gelato', 'sundae', 'popsicle'],
    coffee: ['coffee', 'latte', 'espresso', 'cappuccino', 'mocha', 'americano'],
    tea: ['tea', 'matcha', 'boba', 'smoothie', 'juice', 'lemonade', 'milkshake'],
    fruit: ['fruit', 'berries', 'berry', 'mango', 'strawberry', 'watermelon', 'pineapple', 'grape', 'grapes', 'peach', 'banana', 'avocado'],
    potato: ['potato', 'potatoes', 'sweet-potato'],
    salad: ['salad'],
    vegetable: ['vegetable', 'vegetables', 'greens', 'broccoli', 'tomato', 'tomatoes', 'eggplant', 'potato', 'potatoes', 'mushroom', 'mushrooms', 'stir-fry'],
    soup: ['soup', 'stew', 'curry', 'broth'],
    pizza: ['pizza'],
    burger: ['burger', 'hamburger', 'cheeseburger'],
    taco: ['taco', 'tacos'],
    sushi: ['sushi', 'sashimi', 'nigiri', 'maki'],
    fries: ['fries', 'french-fries'],
    snack: ['snack', 'snacks', 'chips', 'popcorn', 'pretzel', 'spring-roll']
  };
  var PRIMARY_ORDER = ['burger', 'pizza', 'sandwich', 'taco', 'sushi', 'dumpling', 'noodle', 'rice',
    'cake', 'cookie', 'bread', 'icecream', 'coffee', 'tea', 'fruit', 'salad', 'soup', 'meat',
    'chicken', 'beef', 'pork', 'lamb', 'duck', 'fish', 'shrimp', 'seafood', 'egg', 'fries',
    'potato', 'vegetable', 'snack'];
  var PROTEIN = { chicken: 1, beef: 1, pork: 1, lamb: 1, duck: 1, fish: 1, shrimp: 1, seafood: 1, egg: 1 };
  var SHOP_HINTS = {
    mabn: ['vegetable', 'soup', 'noodle', 'pork', 'beef', 'egg'],
    lsf: ['noodle', 'soup', 'egg', 'pork', 'beef'],
    hjm: ['noodle', 'egg', 'chicken'],
    cc: ['soup', 'vegetable', 'meat', 'pork', 'beef', 'noodle'],
    ya: ['meat', 'duck', 'pork', 'chicken', 'vegetable', 'egg'],
    bbq: ['meat', 'chicken', 'pork', 'beef', 'lamb', 'vegetable'],
    xj: ['noodle', 'chicken', 'beef', 'vegetable'],
    thl: ['fruit', 'cake', 'icecream'],
    db: ['pork', 'chicken', 'beef', 'vegetable', 'rice', 'noodle', 'dumpling'],
    nc: ['tea', 'cake', 'fruit', 'icecream'],
    mlt: ['vegetable', 'soup', 'noodle', 'pork', 'beef', 'egg'],
    hotpot: ['soup', 'meat', 'pork', 'beef', 'vegetable', 'noodle'],
    mian: ['noodle', 'soup', 'egg', 'pork', 'beef'],
    fast: ['rice', 'chicken', 'pork', 'egg', 'vegetable', 'burger', 'fries', 'sandwich'],
    cx: ['pork', 'chicken', 'beef', 'fish', 'vegetable', 'rice', 'soup'],
    yue: ['rice', 'pork', 'chicken', 'fish', 'soup', 'vegetable'],
    han: ['chicken', 'pork', 'beef', 'rice', 'noodle'],
    jp: ['sushi', 'fish', 'seafood', 'rice', 'soup', 'egg'],
    light: ['salad', 'vegetable', 'chicken', 'fish', 'egg'],
    coffee: ['coffee', 'cake', 'bread', 'tea'],
    dessert: ['cake', 'bread', 'icecream', 'fruit', 'coffee'],
    fruit: ['fruit', 'cake', 'tea'],
    night: ['meat', 'chicken', 'pork', 'beef', 'vegetable', 'noodle', 'fish', 'shrimp'],
    qz: ['beef', 'lamb', 'noodle', 'rice', 'dumpling', 'pork', 'chicken', 'vegetable']
  };
  var ALLOWED_BY_CAT = {
    mabn: ['vegetable', 'salad', 'potato', 'soup', 'noodle', 'meat', 'pork', 'beef', 'chicken', 'egg', 'rice', 'dumpling', 'fish'],
    lsf: ['noodle', 'soup', 'egg', 'pork', 'beef', 'chicken', 'vegetable'],
    hjm: ['noodle', 'egg', 'chicken', 'pork', 'beef'],
    cc: ['soup', 'vegetable', 'meat', 'pork', 'beef', 'noodle', 'chicken', 'fish', 'potato'],
    ya: ['meat', 'duck', 'pork', 'chicken', 'vegetable', 'egg', 'potato'],
    bbq: ['meat', 'chicken', 'pork', 'beef', 'lamb', 'vegetable', 'rice', 'noodle', 'fish', 'shrimp', 'seafood', 'potato'],
    xj: ['noodle', 'chicken', 'beef', 'vegetable', 'lamb', 'rice', 'potato'],
    thl: ['fruit', 'cake', 'cookie', 'icecream', 'bread', 'tea'],
    db: ['pork', 'chicken', 'beef', 'vegetable', 'rice', 'noodle', 'dumpling', 'fish', 'egg', 'soup', 'potato', 'salad'],
    nc: ['tea', 'coffee', 'cake', 'bread', 'cookie', 'icecream', 'fruit', 'snack'],
    mlt: ['vegetable', 'salad', 'potato', 'soup', 'noodle', 'meat', 'pork', 'beef', 'chicken', 'egg', 'rice', 'dumpling', 'fish'],
    hotpot: ['soup', 'meat', 'pork', 'beef', 'chicken', 'vegetable', 'potato', 'noodle', 'fish', 'shrimp', 'seafood', 'egg'],
    mian: ['noodle', 'soup', 'egg', 'pork', 'beef', 'chicken', 'vegetable'],
    fast: ['rice', 'chicken', 'pork', 'egg', 'vegetable', 'potato', 'beef', 'noodle', 'dumpling', 'burger', 'fries', 'sandwich'],
    cx: ['pork', 'chicken', 'beef', 'fish', 'vegetable', 'rice', 'soup', 'noodle', 'egg', 'shrimp', 'potato'],
    yue: ['rice', 'pork', 'chicken', 'fish', 'soup', 'vegetable', 'dumpling', 'egg', 'shrimp'],
    han: ['chicken', 'pork', 'beef', 'rice', 'noodle', 'soup', 'egg', 'vegetable', 'potato'],
    jp: ['sushi', 'fish', 'seafood', 'rice', 'soup', 'egg', 'noodle', 'vegetable', 'shrimp'],
    light: ['salad', 'vegetable', 'chicken', 'fish', 'egg', 'rice', 'shrimp', 'seafood', 'potato'],
    coffee: ['coffee', 'tea', 'cake', 'bread', 'cookie', 'icecream', 'sandwich', 'breakfast'],
    dessert: ['cake', 'bread', 'cookie', 'icecream', 'fruit', 'coffee', 'tea', 'snack'],
    fruit: ['fruit', 'cake', 'tea', 'icecream', 'salad', 'cookie'],
    night: ['meat', 'chicken', 'pork', 'beef', 'lamb', 'vegetable', 'noodle', 'rice', 'fish', 'shrimp', 'seafood', 'egg', 'fries', 'snack', 'potato'],
    qz: ['beef', 'lamb', 'noodle', 'rice', 'dumpling', 'pork', 'chicken', 'vegetable', 'soup', 'egg', 'fish', 'potato']
  };

  function slugWords(slug) {
    return String(slug || '').toLowerCase().split('-');
  }
  function photoUsable(p) {
    var s = String(p.slug || '').toLowerCase();
    var words = slugWords(s);
    for (var i = 0; i < BAD_WORDS.length; i++) if (words.indexOf(BAD_WORDS[i]) >= 0) return false;
    for (var j = 0; j < BAD_PHRASES.length; j++) if (s.indexOf(BAD_PHRASES[j]) >= 0) return false;
    return true;
  }
  function photoTypes(p) {
    var words = slugWords(p.slug);
    var out = [];
    Object.keys(TYPE_WORDS).forEach(function (t) {
      for (var i = 0; i < TYPE_WORDS[t].length; i++) {
        if (words.indexOf(TYPE_WORDS[t][i]) >= 0) { out.push(t); break; }
      }
    });
    return out;
  }
  function primaryFor(p) {
    for (var i = 0; i < PRIMARY_ORDER.length; i++) {
      if (p._types.indexOf(PRIMARY_ORDER[i]) >= 0) return PRIMARY_ORDER[i];
    }
    return '';
  }

  var photosPrimary = {};
  LIB.forEach(function (p) {
    if (!p || !p.f || !photoUsable(p)) return;
    p._types = photoTypes(p);
    p._primary = primaryFor(p);
    allPhotos.push(p);
    var cats = (p.cats || []).concat([p.cat || 'generic']);
    var seen = {};
    cats.forEach(function (c) {
      if (seen[c]) return;
      seen[c] = true;
      if (!photosByCat[c]) photosByCat[c] = [];
      photosByCat[c].push(p);
    });
    p._types.forEach(function (t) {
      if (!typePhotos[t]) typePhotos[t] = [];
      typePhotos[t].push(p);
    });
    if (p._primary) {
      if (!photosPrimary[p._primary]) photosPrimary[p._primary] = [];
      photosPrimary[p._primary].push(p);
    }
    photoUse[p.f] = 0;
  });
  var familyPhotos = {};
  Object.keys(FAMILY).forEach(function (cat) {
    var seen = {};
    var out = [];
    FAMILY[cat].forEach(function (c) {
      (photosByCat[c] || []).forEach(function (p) {
        if (!seen[p.f]) { seen[p.f] = true; out.push(p); }
      });
    });
    familyPhotos[cat] = out;
  });

  function photoHints(name, cat, photoCat) {
    var n = String(name || '');
    var out = [];
    function add(x) { if (x && out.indexOf(x) < 0) out.push(x); }

    // 卤/酱/熏先认主料，避免把卤蛋配成卤肉、卤豆干配成烤肉
    if (/卤|酱|熏/.test(n)) {
      if (/蛋/.test(n)) add('egg');
      else if (/鸡/.test(n)) add('chicken');
      else if (/鸭/.test(n)) add('duck');
      else if (/牛/.test(n)) add('beef');
      else if (/猪|肉/.test(n)) add('pork');
      else if (/豆|海带|藕|菜|花生|毛豆/.test(n)) add('vegetable');
    }

    // 先认“这碗饭/拌菜里是什么肉/菜”，避免盒饭只按“饭”配到无关的图片
    if (/鱼香/.test(n)) add('pork');
    if (/肥牛/.test(n) && /拌|饭|盒饭|盖饭|拌饭/.test(n)) add('beef');
    if (/鸡腿|鸡翅|鸡架|鸡排|全鸡|鸡肉/.test(n) && /拌|饭|盒饭|盖饭|拌饭/.test(n)) add('chicken');
    if (/排骨|锅包肉|肉段|里脊|五花|猪肉/.test(n) && /拌|饭|盒饭|盖饭|拌饭/.test(n)) add('pork');
    if (/牛腩|牛肉/.test(n) && /拌|饭|盒饭|盖饭|拌饭/.test(n)) add('beef');
    if (/羊肉|羊排/.test(n) && /拌|饭|盒饭|盖饭|拌饭/.test(n)) add('lamb');
    if (/鱼/.test(n) && !/鱼香/.test(n) && /拌|饭|盒饭|盖饭|拌饭/.test(n)) add('fish');
    if (/虾/.test(n) && /拌|饭|盒饭|盖饭|拌饭/.test(n)) add('shrimp');
    if (/鸭/.test(n) && /拌|饭|盒饭|盖饭|拌饭/.test(n)) add('duck');

    if (/寿司|刺身|三文鱼|金枪鱼|鳗鱼|丼/.test(n)) add('sushi');
    if (/披萨/.test(n)) add('pizza');
    if (/汉堡/.test(n)) add('burger');
    if (/薯条/.test(n)) add('fries');
    if (/土豆|红薯|地瓜|山药/.test(n)) add('potato');
    if (/蛋糕|提拉米苏|蛋挞|泡芙|千层|布丁|舒芙蕾|雪媚娘|班戟|马卡龙|巴斯克|甜点|甜品/.test(n)) add('cake');
    if (/面包|吐司|可颂|贝果|丹麦酥|曲奇|甜甜圈|布朗尼/.test(n)) add('bread');
    if (/冰淇淋|雪糕/.test(n)) add('icecream');
    if (/咖啡|拿铁|美式|摩卡|卡布|澳白|冷萃|浓缩|手冲|可可/.test(n)) add('coffee');
    if (/奶茶|奶盖|奶绿|果茶|柠檬茶|杨枝|双皮奶|酸梅汤|茶|汁|可乐|雪碧|啤酒|饮/.test(n)) add('tea');
    if (/水果|果切|果捞|糖葫芦|山楂|莓|芒果|西瓜|葡萄|菠萝|哈密瓜|车厘子|蓝莓|橙|香蕉|梨|桃/.test(n)) add('fruit');
    if (/沙拉|轻食|牛油果|藜麦|凯撒/.test(n)) add('salad');
    if (/饺|包子|烧麦|馄饨|锅贴|煎饺/.test(n)) add('dumpling');
    if (/面|粉|米线|拉面|螺蛳|凉皮|冷面|炒面|拌面/.test(n)) add('noodle');
    if (/麻辣拌|拌菜|拌/.test(n)) add('vegetable');
    if (/三明治|卷|肉夹馍|煎饼|手抓饼/.test(n)) add('sandwich');
    if (/馒头|面包|馍|饼/.test(n)) add('bread');
    if (/卤|酱|熏/.test(n)) add('meat');
    if (/毛血旺|冒菜|水煮|关东煮|火锅|锅底|麻辣烫|串串|汤|粥|毛肚|鸭肠|黄喉|鸭血|酸辣汤/.test(n)) add('soup');
    if (/虾/.test(n)) add('shrimp');
    if (/蟹|鱿鱼|海鲜|生蚝|扇贝|龙虾/.test(n)) add('seafood');
    if (/鱼香/.test(n)) add('pork');
    else if (/鱼|三文鱼|鳗鱼|酸菜鱼|金枪鱼/.test(n)) add('fish');
    if (/鸡/.test(n) && !/鸡蛋|蛋糕|蛋挞/.test(n)) add('chicken');
    if (/鸭|鸭脖|鸭翅|鸭掌|鸭头/.test(n)) add('duck');
    if (/牛|牛排|牛腩|牛肉|牛板筋/.test(n)) add('beef');
    if (/羊|羊肉|羊排/.test(n)) add('lamb');
    if (/猪|排骨|锅包肉|肉段|里脊|五花|培根|香肠|肉/.test(n)) add('pork');
    if (/菜|豆腐|豆干|豆皮|土豆|茄子|蘑菇|酸菜|地三鲜|西兰花|藕|海带|蔬菜|时蔬|玉米|毛豆|黄瓜/.test(n)) add('vegetable');
    if (/蛋炒饭|炒饭|拌饭|盖饭|煲仔|盒饭|米饭|饭/.test(n)) add('rice');
    if (/蛋|鸡蛋|煎蛋|卤蛋|蛋花/.test(n)) add('egg');
    if (photoCat) add(photoCat);
    (SHOP_HINTS[cat] || []).forEach(add);
    return out;
  }

  function allowedForShop(m) {
    var allowed = {};
    var any = false;
    (m.cats || []).forEach(function (c) {
      (ALLOWED_BY_CAT[c] || []).forEach(function (t) { allowed[t] = 1; any = true; });
    });
    return any ? allowed : null;
  }

  var RELATED = {
    cake: ['cookie', 'icecream', 'bread'],
    cookie: ['cake', 'icecream'],
    icecream: ['cake', 'cookie'],
    bread: ['cake'],
    vegetable: ['salad'],
    salad: ['vegetable']
  };

  var EXACT_RULES = [
    [/全鸡/, ['whole-chicken'], /sandwich|pita|wrap|burger|nugget/],
    [/溏心蛋|温泉蛋|水煮蛋|卤蛋/, ['soft-boiled-egg', 'boiled-egg'], /ramen|noodle|bowl|soup/],
    [/锅包肉|溜肉段|糖醋里脊|糖醋肉/, ['sweet-and-sour-pork'], /burger|sandwich|taco|burrito|vegan|wrap/],
    [/地三鲜|炒时蔬|炒青菜|青菜|西兰花|藕片/, ['stir-fried-vegetables', 'stir-fry', 'stir-frying'], /sandwich|burger|taco|burrito|beef|chicken|pork|shrimp|bacon|fish|meat/],
    [/加方便面|方便面|炒面|拌面|拉面|螺蛳粉|米线/, ['ramen', 'noodle', 'noodles'], /empty|bottle|glass/],
    [/酸梅汤/, ['juice', 'iced-tea', 'lemonade'], /breakfast|table|croissant|bowl/],
    [/奶茶/, ['iced-tea', 'bubble-tea', 'latte', 'tea'], /powder/],
    [/毛血旺|水煮鱼|酸菜鱼/, ['stew', 'soup'], null],
    [/鸭脖|鸭货|鸭翅|鸭掌|鸭头/, ['duck'], /ramen/],
    [/糖葫芦/, ['fruit-platter', 'fruit-salad', 'fruit-skewer', 'fruit-bowl'], /smoothie|juice|drink|glass|cup/],
    [/半熟芝士|蛋糕|提拉米苏|蛋挞/, ['cake', 'cheesecake', 'tart', 'tiramisu'], null],
    [/寿司|刺身/, ['sushi', 'sashimi'], null],
    [/披萨/, ['pizza'], null],
    [/汉堡/, ['burger'], null],
    [/薯条/, ['fries'], null],
    [/饺子|烧麦|包子|馄饨/, ['dumpling', 'gyoza', 'wonton', 'bao'], null],
    [/咖啡|拿铁|美式/, ['coffee', 'latte', 'espresso'], /powder/],
    [/水果|果切|果捞/, ['fruit-platter', 'fruit-salad', 'fruit-bowl'], /smoothie|juice|drink/],
    [/沙拉/, ['salad'], null],
    [/烤串|羊肉串|牛肉串/, ['skewer', 'grill'], null],
    [/红烧肉|排骨/, ['pork', 'ribs'], null],
    [/煎饼|手抓饼|肉夹馍/, ['sandwich', 'wrap', 'pancake'], null],
    [/粥/, ['soup'], null],
    [/汤/, ['soup'], null]
  ];

  function exactPhoto(name, used) {
    for (var r = 0; r < EXACT_RULES.length; r++) {
      if (!EXACT_RULES[r][0].test(name)) continue;
      var words = EXACT_RULES[r][1];
      var exclude = EXACT_RULES[r][2];
      var list = allPhotos.filter(function (p) {
        var s = String(p.slug || '').toLowerCase();
        if (exclude && exclude.test(s)) return false;
        if (!photoAllowedForDish(p, name)) return false;
        return words.some(function (w) {
          if (w.indexOf('-') >= 0) return s.indexOf(w) >= 0;
          return new RegExp('(^|-)' + w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '(-|$)').test(s);
        });
      });
      if (list.length) return pickPhoto(list, { id: name }, used, null, name);
    }
    return null;
  }

  function pickPhoto(list, dish, used, allowed, name) {
    if (!list || !list.length) return null;
    name = name || dish.name;
    var candidates = list.filter(function (p) {
      if (used[p.f]) return false;
      if (!allowed || allowed[p._primary]) {
        return photoAllowedForDish(p, name);
      }
      return false;
    });
    if (!candidates.length) return null;
    candidates.sort(function (a, b) {
      var ua = photoUse[a.f] || 0, ub = photoUse[b.f] || 0;
      if (ua !== ub) return ua - ub;
      return (h(dish.id + a.f) % 10000) - (h(dish.id + b.f) % 10000);
    });
    return candidates[0];
  }

  // 同类照片优先复用，也不跨类乱配；这条是“宁可同店重复，也别张冠李戴”
  function pickAny(list, dish, allowed, name) {
    if (!list || !list.length) return null;
    name = name || dish.name;
    var candidates = list.filter(function (p) {
      if (allowed && !allowed[p._primary]) return false;
      return photoAllowedForDish(p, name);
    });
    if (!candidates.length) return null;
    candidates.sort(function (a, b) {
      var ua = photoUse[a.f] || 0, ub = photoUse[b.f] || 0;
      if (ua !== ub) return ua - ub;
      return (h(dish.id + a.f) % 10000) - (h(dish.id + b.f) % 10000);
    });
    return candidates[0];
  }

  function choosePhoto(dish, m, used) {
    var cat = dish.photoCat || photoCatForName(dish.name, (m.cats && m.cats[0]) || 'db');
    var hints = photoHints(dish.name, (m.cats && m.cats[0]) || 'db', cat);
    var allowed = allowedForShop(m);
    var p = exactPhoto(dish.name, used);
    if (!p) {
      for (var i = 0; i < hints.length && !p; i++) {
        var pool = photosPrimary[hints[i]];
        var sec = PROTEIN[hints[i]] ? typePhotos[hints[i]] : null;
        if (!pool || !pool.length) {
          if (!sec || !sec.length) continue;
          p = pickPhoto(sec, dish, used);
          if (!p) p = pickAny(sec, dish);
          break;
        }
        // 先在同视觉类里找没重复的
        p = pickPhoto(pool, dish, used);
        if (!p) {
          var rels = RELATED[hints[i]] || [];
          for (var r = 0; r < rels.length && !p; r++) {
            p = pickPhoto(photosPrimary[rels[r]], dish, used);
          }
        }
        // 同类实在用完，再复用同类图；绝不跳到不相关的类
        if (!p) p = pickAny(pool, dish);
        break;
      }
    }
    if (!p) {
      var cp = photosByCat[cat];
      p = pickPhoto(cp, dish, used, allowed);
      if (!p) p = pickAny(cp, dish, allowed);
    }
    if (!p) {
      var fp = familyPhotos[cat];
      p = pickPhoto(fp, dish, used, allowed);
      if (!p) p = pickAny(fp, dish, allowed);
    }
    if (!p) {
      p = pickPhoto(allPhotos, dish, used, allowed);
      if (!p) p = pickAny(allPhotos, dish, allowed);
    }
    if (!p) p = pickPhoto(allPhotos, dish, used);
    if (!p) p = allPhotos[0];
    if (!p) return null;
    used[p.f] = true;
    photoUse[p.f] = (photoUse[p.f] || 0) + 1;
    dish.photo = p.f;
    dish.photoPos = (24 + h(dish.id + 'x') % 52) + '% ' + (22 + h(dish.id + 'y') % 46) + '%';
    return p;
  }

  var EXACT_POOL = window.DISH_PHOTO_POOL || {};
  var exactShopIndex = {};
  var EXACT_ALIAS = {
    '卡布奇诺': '香草拿铁',
    '卤味拼盘': '卤牛肉',
    '卤猪蹄': '卤肥肠',
    '卤鸡架': '炸鸡架',
    '圣代': '冰淇淋',
    '宽粉': '麻辣拌加宽粉',
    '巧克力蛋糕': '巴斯克蛋糕',
    '得莫利炖鱼': '铁锅炖鱼',
    '拿铁': '香草拿铁',
    '果汁': '鲜榨果汁',
    '水饺': '三鲜水饺',
    '火鸡面大份': '原味火鸡面',
    '烤牛舌': '烤五花肉',
    '烤香肠': '烤肠',
    '牛腩面': '牛肉面',
    '牛角包': '可颂',
    '生日蛋糕': '巴斯克蛋糕',
    '草莓蛋糕': '鸡蛋糕',
    '酱油炸鸡': '韩式炸鸡',
    '鸭头': '鸭脖',
    '鸭肠': '鸭脖'
  };

  function baseDishName(name) {
    return String(name || '')
      .replace(/（[^）]*）\s*$/, '')
      .replace(/\([^)]*\)\s*$/, '')
      .trim();
  }

  function isGenericDish(name) {
    return /套餐|拼盘|拼餐|豪华|解馋|全家福|双人|四人|例汤|小菜|单人餐|单人套/.test(String(name || ''));
  }

  function assignShopPhotos(m) {
    var used = {};
    var shopBase = {};
    var first = null;
    var generic = [];
    var signature = null;
    var signaturePool = [];
    m.menu.forEach(function (g) {
      g.items.forEach(function (d) {
        var base = baseDishName(d.name);
        if (isGenericDish(d.name)) {
          generic.push(d);
          return;
        }
        var pool = EXACT_POOL[base] || EXACT_POOL[EXACT_ALIAS[base]];
        if (pool && pool.length) {
          if (!shopBase[base]) {
            var idx = (exactShopIndex[base] || 0) % pool.length;
            exactShopIndex[base] = (exactShopIndex[base] || 0) + 1;
            shopBase[base] = pool[idx];
          }
          d.photo = shopBase[base];
          d.photoPos = '50% 50%';
          used[d.photo] = true;
          if (!signature) signature = d.photo;
          if (signaturePool.indexOf(d.photo) < 0) signaturePool.push(d.photo);
          if (!first) first = d.photo;
          return;
        }
        var p = choosePhoto(d, m, used);
        if (!signature) signature = p ? p.f : null;
        if (!first) first = p;
      });
    });
    // 套餐/拼盘这类泛化菜名不按字面搜图（容易搜到汉堡/外卖截图），
    // 用本店几道具体菜的实拍轮换，保证同一家店也不反复用一张图。
    generic.forEach(function (d, i) {
      var file = signaturePool.length
        ? signaturePool[i % signaturePool.length]
        : (signature || (first ? (typeof first === 'string' ? first : first.f) : null));
      if (file) {
        d.photo = file;
        d.photoPos = '50% 50%';
        if (!first) first = file;
      } else {
        var p = choosePhoto(d, m, used);
        if (!first) first = p;
      }
    });
    m.photo = first ? (typeof first === 'string' ? first : first.f) : (allPhotos[0] && allPhotos[0].f);
  }
  MERCHANTS.forEach(assignShopPhotos);

  window.__GG_100_STATS__ = {
    merchants: MERCHANTS.length,
    dishes: MERCHANTS.reduce(function (n, m) { return n + countMenu(m); }, 0),
    photos: allPhotos.length,
    minMenu: Math.min.apply(null, MERCHANTS.map(countMenu)),
    maxMenu: Math.max.apply(null, MERCHANTS.map(countMenu)),
    primary: allPhotos.reduce(function (o, p) { o[p._primary || 'none'] = (o[p._primary || 'none'] || 0) + 1; return o; }, {})
  };
  if (window.console && console.log) {
    console.log('果果食光 · 100 家数据已生成', window.__GG_100_STATS__);
  }
})();
