/**
 * 植物症状自查器的问答树与诊断库。
 * 只有页面存在 #checkerWidget 时才会被动态导入，其他页面不承担这部分体积。
 */

export const TREE = {
  start: {
    q: '你的植物主要出现了什么问题？',
    o: [
      { t: '叶片发黄', i: 'alert-circle', n: 'yellow' },
      { t: '叶片有斑点/斑块', i: 'alert-triangle', n: 'spots' },
      { t: '叶子上有虫子', i: 'bug', n: 'bugs' },
      { t: '叶片枯萎/下垂', i: 'droplet', n: 'wilt' },
      { t: '植物停止生长', i: 'clock', n: 'stunt' },
    ],
  },
  moisture: {
    q: '提起内盆后，根团是什么状态？',
    o: [
      {t:'湿重，底部还有水',i:'water',r:'overwater'},
      {t:'很轻，内外都干了',i:'sun',r:'underwater'},
      {t:'干湿正常，但新叶越来越小',i:'leaf',n:'stunt'},
      {t:'叶背有细小斑点',i:'bug',n:'spots'},
    ],
  },
  yellow: {
    q: '叶片发黄的具体情况是？',
    o: [
      { t: '老叶先黄，逐渐脱落', i: 'leaf', r: 'old_yellow' },
      { t: '新叶发黄，叶脉绿色', i: 'feather', r: 'iron_def' },
      { t: '整株叶片均匀发黄', i: 'water', n: 'moisture' },
      { t: '叶尖和叶缘发黄干枯', i: 'sun', n: 'moisture' },
    ],
  },
  spots: {
    q: '斑点是什么样子的？',
    o: [
      { t: '白色粉末状斑点', i: 'wind', r: 'powdery' },
      { t: '褐色/黑色圆形斑点', i: 'alert-circle', r: 'leaf_spot' },
      { t: '黄白色小点（密集）', i: 'grid', r: 'spider_mite' },
      { t: '水渍状软烂斑点', i: 'water', r: 'bacteria' },
    ],
  },
  bugs: {
    q: '你看到的是什么虫子？',
    o: [
      { t: '绿色/黑色小虫聚集在嫩芽', i: 'bug', r: 'aphids' },
      { t: '褐色小壳状突起', i: 'shield', r: 'scale' },
      { t: '花盆周围飞的小黑虫', i: 'wind', r: 'fungus_gnat' },
      { t: '白色棉絮状物', i: 'snowflake', r: 'mealybug' },
    ],
  },
  wilt: {
    q: '叶片枯萎伴随什么情况？',
    o: [
      { t: '盆土很湿，但叶片发软下垂', i: 'water', r: 'root_rot' },
      { t: '盆土很干，叶片卷曲发脆', i: 'sun', r: 'underwater' },
      { t: '叶片边缘焦枯卷曲', i: 'fire', r: 'sunburn' },
      { t: '突然大面积萎蔫', i: 'snowflake', r: 'cold_damage' },
    ],
  },
  stunt: {
    q: '停止生长持续多久了？',
    o: [
      { t: '刚换盆/换环境不久', i: 'box', r: 'adapting' },
      { t: '冬季/低温期', i: 'snowflake', r: 'dormancy' },
      { t: '已经很久了，根系钻出盆底', i: 'pot', r: 'root_bound' },
      { t: '长期没施肥', i: 'flask', r: 'nutrient_def' },
    ],
  },
};

export const DIAGNOSES = {
  old_yellow: {
    i: 'leaf',
    title: '正常老化',
    text: '只有一两片底叶缓慢发黄、顶芽正常时先观察。若黄叶不断向上发展，请检查积水、光照和叶背。',
    href: 'articles.html',
    linkText: '了解更多养护常识',
  },
  iron_def: {
    i: 'feather',
    title: '缺铁性黄化',
    text: '脉间发黄可能与根系吸收或基质酸碱度有关。先查新叶和根部状况，暂缓额外补铁。',
    href: 'fertilizer-guide.html',
    linkText: '施肥指南',
  },
  overwater: {
    i: 'water',
    title: '浇水过多',
    text: '先提起内盆检查。土湿且重时倒掉积水，土干且轻时再核对该品种的需水习惯。',
    href: 'watering-guide.html',
    linkText: '浇水完全指南',
  },
  underwater: {
    i: 'sun',
    title: '缺水干旱',
    text: '检查根团里外。确实干燥的观叶植物可分次慢浇并沥干；盆仍重就先检查排水和暖风。',
    href: 'watering-guide.html',
    linkText: '浇水完全指南',
  },
  powdery: {
    i: 'wind',
    title: '白粉病',
    text: '先隔离，比较水滴干后的白圈和持续扩大的粉斑，保持通风，别自行混配喷剂。',
    href: 'pest-article.html',
    linkText: '病虫害防治大全',
  },
  leaf_spot: {
    i: 'alert-circle',
    title: '叶斑病',
    text: '用尺比对斑点边界，排除晒伤或冷风。斑点增多时隔离，避免水滴溅到邻盆。',
    href: 'pest-article.html',
    linkText: '病虫害防治大全',
  },
  spider_mite: {
    i: 'bug',
    title: '红蜘蛛（叶螨）',
    text: '在叶下放白纸轻拍，观察有无移动小点和细网。先隔离，对耐冲洗的叶片用清水清理。',
    href: 'pest-article.html#red-spider-mite',
    linkText: '红蜘蛛防治详情',
  },
  bacteria: {
    i: 'alert-triangle',
    title: '细菌性软腐病',
    text: '组织软化并有异味时隔离，检查积水和受损范围，向当地园艺机构确认原因。',
    href: 'pest-article.html',
    linkText: '更多病害知识',
  },
  aphids: {
    i: 'bug',
    title: '蚜虫',
    text: '看看嫩梢是否有成群小虫和蜕皮。隔离后轻轻清除，复查卷叶内部。',
    href: 'pest-article.html#aphids',
    linkText: '蚜虫防治详情',
  },
  scale: {
    i: 'shield',
    title: '介壳虫',
    text: '沿叶脉观察小壳，先在小范围用湿棉签轻擦，别硬刮茎上的木栓斑。',
    href: 'pest-article.html#scale',
    linkText: '介壳虫防治详情',
  },
  fungus_gnat: {
    i: 'wind',
    title: '小黑飞（蕈蚊）',
    text: '观察小虫是否从盆面飞起。清理腐叶和套盆积水，用粘板监测成虫数量。',
    href: 'pest-article.html#fungus-gnat',
    linkText: '小黑飞防治详情',
  },
  mealybug: {
    i: 'snowflake',
    title: '粉蚧',
    text: '检查叶腋棉絮里是否藏有虫体。先分开放置，轻轻清除并复查附近植株。',
    href: 'pest-article.html',
    linkText: '病虫害防治大全',
  },
  root_rot: {
    i: 'alert-triangle',
    title: '烂根',
    text: '湿土中下垂可能与根部缺氧有关。提起内盆、清空积水，再检查是否有软烂异味。',
    href: 'watering-guide.html',
    linkText: '浇水技巧',
  },
  sunburn: {
    i: 'fire',
    title: '日灼/晒伤',
    text: '核对近期是否突然增加日晒。先移到明亮散射光处，再看是否出现新斑。',
    href: 'lighting-guide.html',
    linkText: '光照指南',
  },
  cold_damage: {
    i: 'snowflake',
    title: '冻害/冷害',
    text: '回想开窗和运输时的低温。移开冷风，观察新损伤是否停止。',
    href: 'encyclopedia.html',
    linkText: '查看植物耐寒性',
  },
  adapting: {
    i: 'box',
    title: '正常适应期',
    text: '记录原有损伤，稳定摆位并检查排水。如果持续掉叶或有软烂，进一步检查根系。',
    href: 'repotting-guide.html',
    linkText: '换盆后怎么养',
  },
  dormancy: {
    i: 'clock',
    title: '自然休眠',
    text: '核对品种生长期和季节，尤其是球根和块茎。停长期间不要靠加肥强催新芽。',
    href: 'articles.html',
    linkText: '了解植物习性',
  },
  root_bound: {
    i: 'pot',
    title: '根系拥挤（需要换盆）',
    text: '仅一条根穿出排水孔不能判断拥挤。若根团盘绕且浇透很快又干，再考虑扩大一号。',
    href: 'repotting-guide.html',
    linkText: '换盆全攻略',
  },
  nutrient_def: {
    i: 'flask',
    title: '养分不足',
    text: '先排查光照不足、土壤久湿和近期换盆。确认生长期无肥源后再按标签补充。',
    href: 'fertilizer-guide.html',
    linkText: '施肥完全攻略',
  },
};
