// 四套题库：数值名 / 死法 / 结局条件表
// 结局判定：从前往后看，第一个满足 test(s) 的，就是你的结局。
window.BANKS = [
  /* ───────────────────── 独裁者手册 ───────────────────── */
  {
    id:'gov', name:'独裁者手册', short:'独裁者', sub:'THE DICTATOR\'S HANDBOOK',
    citePrefix:'《独裁者手册》',
    cards: window.CARDS,
    blurb:'你是齐兰共和国的新任总统。',
    NM:{ hp:'权位', money:'国库', ally:'联盟', folk:'民心' },
    start:{ hp:100, money:50, ally:60, folk:50 },
    moneyEmpty:'国库见底',
    statDesc:{
      hp:'你的位子。归零 = 下台。',
      money:'喂联盟的钱。归零后，联盟每次 −10。',
      ally:'核心支持者的忠诚。归零 = 政变。',
      folk:'人民。归零 = 起义。'
    },
    deads:[
      { k:'ally', name:'政变', line:'凌晨三点，你床边的卫兵换了人。你的联盟早就不接电话了。' },
      { k:'folk', name:'革命', line:'广场上的人多到不需要一个领袖。你的军队站到了人群那一边。' },
      { k:'hp',   name:'下台', line:'你还活着。只是再也没有人回你的电话了。' }
    ],
    stamps:{
      hit:{ hp:'权 位 动 摇', money:'国 库 见 底', ally:'联 盟 离 心', folk:'民 怨 四 起' },
      gain:{ hp:'地 位 稳 固', money:'财 源 滚 滚', ally:'盟 友 欢 呼', folk:'万 民 称 颂' }
    },
    endings:[
      { n:'流亡海外', d:'国库够你在岛上过完后半辈子了。飞机在跑道上等你——你不再需要那张椅子了。',
        test:function(s){ return s.money >= 80; } },
      { n:'弗兰克·安德伍德', d:'你不动声色地坐稳了每一个位置。没有人知道你都做过什么。',
        test:function(s){ return s.hp >= 75 && s.ally >= 70 && s.folk <= 45; } },
      { n:'林肯', d:'你保住了这个国家，也保住了你自己。',
        test:function(s){ return s.hp >= 60 && s.ally >= 60 && s.folk >= 60; } },
      { n:'武则天', d:'你在位几十年，没有人敢说半个不字。',
        test:function(s){ return s.hp >= 70 && s.folk >= 70; } },
      { n:'赵匡胤', d:'一群人把黄袍披到了你身上。你推了三次，然后穿上了。',
        test:function(s){ return s.ally >= 85; } },
      { n:'韩非子', d:'法、术、势，你一样都不缺。',
        test:function(s){ return s.hp >= 85; } },
      { n:'孔子', d:'你以德服人。',
        test:function(s){ return s.folk >= 85; } },
      { n:'林登·约翰逊', d:'国会是你的另一个家。你数得清每一张票。',
        test:function(s){ return s.ally >= 70 && s.money >= 70; } },
      { n:'胡佛', d:'你的档案柜里，装着每一个人的秘密。',
        test:function(s){ return s.ally >= 70 && s.folk <= 50 && s.hp >= 60; } },
      { n:'铁腕', d:'你的联盟为你鼓掌。人民……不敢不鼓掌。',
        test:function(s){ return s.ally >= 70 && s.folk <= 40; } },
      { n:'人民的领袖', d:'人民爱你。至于联盟——你在位的时候，他们没敢说什么。',
        test:function(s){ return s.folk >= 70 && s.ally <= 55; } },
      { n:'老狐狸', d:'你没做什么好事，也没做错什么大事。',
        test:function(s){ return s.hp >= 70 && s.ally >= 60; } },
      { n:'守财奴', d:'国库很满。你的椅子有点晃。',
        test:function(s){ return s.money >= 70; } },
      { n:'幸存者', d:'你活到了最后一页。在这本书里，这已经算了不起的成就。',
        test:function(){ return true; } }
    ]
  },

  /* ───────────────────── 大学 ───────────────────── */
  {
    id:'uni', name:'大学', short:'大学', sub:'UNIVERSITY',
    citePrefix:'《独裁者手册》',
    cards: window.CARDS_UNI,
    blurb:'你是刚入学的大一新生。',
    NM:{ hp:'学分', money:'生活费', ally:'人脉', folk:'心情' },
    start:{ hp:100, money:60, ally:50, folk:60 },
    moneyEmpty:'生活费见底',
    statDesc:{
      hp:'你的学分。归零 = 挂科退学。',
      money:'你的生活费。归零后，人脉每次 −10。',
      ally:'你的朋友。归零 = 社死。',
      folk:'你的心情。归零 = 心态崩了。'
    },
    deads:[
      { k:'ally', name:'社死', line:'你的消息没有人回。小组作业没有人来找你。你在班里成了一个不存在的人。' },
      { k:'folk', name:'心态崩了', line:'你在宿舍躺了一整个星期。课表上的字，你一个也看不清。' },
      { k:'hp',   name:'挂科退学', line:'教务处的邮件来了：学分不够，退学。' }
    ],
    stamps:{
      hit:{ hp:'学 分 危 机', money:'钱 包 见 底', ally:'人 脉 散 了', folk:'心 情 低 落' },
      gain:{ hp:'学 分 到 手', money:'钱 包 鼓 了', ally:'朋 友 变 多', folk:'心 情 大 好' }
    },
    endings:[
      { n:'保研大佬', d:'你拿到了推免资格。四年里，你没有一天是闲着的。',
        test:function(s){ return s.hp >= 80 && s.ally >= 60 && s.folk >= 60; } },
      { n:'学生会主席', d:'毕业照上，你站在第一排正中间。',
        test:function(s){ return s.ally >= 80 && s.hp >= 60; } },
      { n:'卷王', d:'你的成绩单很漂亮。你的黑眼圈也很漂亮。',
        test:function(s){ return s.hp >= 85; } },
      { n:'社交达人', d:'毕业那天，有四十个人来跟你合影。',
        test:function(s){ return s.ally >= 85; } },
      { n:'快乐大学生', d:'你挂过科，逃过课，交了很多朋友，也睡了很多好觉。',
        test:function(s){ return s.folk >= 85; } },
      { n:'校园创业家', d:'你大四那年注册了一家公司。',
        test:function(s){ return s.money >= 85; } },
      { n:'六十分万岁', d:'你踩着线毕了业，一路都很快乐。',
        test:function(s){ return s.folk >= 70 && s.hp < 50; } },
      { n:'顺利毕业', d:'你拿到了学位证。四年，就这样过去了。',
        test:function(){ return true; } }
    ]
  },

  /* ───────────────────── 高中 ───────────────────── */
  {
    id:'hs', name:'高中', short:'高中', sub:'HIGH SCHOOL',
    citePrefix:'《独裁者手册》',
    cards: window.CARDS_HS,
    blurb:'你是刚踏进校门的高一新生。',
    NM:{ hp:'成绩', money:'零花钱', ally:'人缘', folk:'心态' },
    start:{ hp:100, money:50, ally:50, folk:60 },
    moneyEmpty:'零花钱见底',
    statDesc:{
      hp:'你的成绩。归零 = 留级。',
      money:'你的零花钱。归零后，人缘每次 −10。',
      ally:'你的人缘。归零 = 被孤立。',
      folk:'你的心态。归零 = 心态崩了。'
    },
    deads:[
      { k:'ally', name:'被孤立', line:'你的桌子被搬到了最后一排的角落。没有人再跟你说话。' },
      { k:'folk', name:'心态崩了', line:'你把卷子撕了。第二天，你没去上学。' },
      { k:'hp',   name:'留级', line:'期末成绩单发下来，班主任让你把家长叫来。' }
    ],
    stamps:{
      hit:{ hp:'成 绩 告 急', money:'零 花 钱 没 了', ally:'人 缘 变 差', folk:'心 态 崩 了' },
      gain:{ hp:'成 绩 上 涨', money:'零 花 钱 到 账', ally:'人 缘 变 好', folk:'心 态 放 松' }
    },
    endings:[
      { n:'清北苗子', d:'出分那天，班主任把你的成绩单读了三遍。',
        test:function(s){ return s.hp >= 90; } },
      { n:'三好学生', d:'成绩好，人缘好，心态好。你是班主任口中的传说。',
        test:function(s){ return s.hp >= 70 && s.ally >= 70 && s.folk >= 70; } },
      { n:'校园风云人物', d:'全校都知道你的名字。',
        test:function(s){ return s.ally >= 85; } },
      { n:'小卖部大亨', d:'你的零花钱，比班主任的工资还高。',
        test:function(s){ return s.money >= 85; } },
      { n:'心态王者', d:'考砸了也笑，被骂了也笑。你是这三年里最稳的人。',
        test:function(s){ return s.folk >= 85; } },
      { n:'重点大学', d:'你考上了重点。父母在亲戚面前直起了腰。',
        test:function(s){ return s.hp >= 75; } },
      { n:'黑马', d:'最后几次模考，你一路追上来了。',
        test:function(s){ return s.hp >= 60 && s.folk >= 70; } },
      { n:'顺利毕业', d:'高考结束了。你走出考场，天很蓝。',
        test:function(){ return true; } }
    ]
  },

  /* ───────────────────── 职场 ───────────────────── */
  {
    id:'work', name:'职场', short:'职场', sub:'THE OFFICE',
    citePrefix:'《独裁者手册》',
    cards: window.CARDS_WORK,
    blurb:'你是入职第一天的新人。',
    NM:{ hp:'业绩', money:'存款', ally:'人脉', folk:'心情' },
    start:{ hp:100, money:50, ally:60, folk:55 },
    moneyEmpty:'存款见底',
    statDesc:{
      hp:'你的业绩。归零 = 被裁员。',
      money:'你的存款。归零后，人脉每次 −10。',
      ally:'你的人脉。归零 = 被边缘化。',
      folk:'你的心情。归零 = 辞职。'
    },
    deads:[
      { k:'ally', name:'被边缘化', line:'没有人再拉你进群。你的工位被挪到了打印机旁边。' },
      { k:'folk', name:'辞职了', line:'你把工牌放在了桌上，走出了那栋楼。' },
      { k:'hp',   name:'被裁员', line:'HR 约你谈了十分钟。你的门禁卡当天下午就失效了。' }
    ],
    stamps:{
      hit:{ hp:'业 绩 下 滑', money:'存 款 见 底', ally:'人 脉 流 失', folk:'心 情 糟 透' },
      gain:{ hp:'业 绩 亮 眼', money:'存 款 涨 了', ally:'人 脉 变 广', folk:'心 情 舒 畅' }
    },
    endings:[
      { n:'CEO', d:'你坐进了顶楼那间办公室。窗外是这座城市。',
        test:function(s){ return s.hp >= 80 && s.ally >= 70 && s.money >= 70; } },
      { n:'年度之星', d:'年会上，你的名字被念得最响。',
        test:function(s){ return s.hp >= 85; } },
      { n:'人脉之王', d:'你换了三家公司，每一家都有人替你说话。',
        test:function(s){ return s.ally >= 85; } },
      { n:'财务自由', d:'你攒够了钱。明天起，你不用再设闹钟了。',
        test:function(s){ return s.money >= 85; } },
      { n:'职场老油条', d:'你什么都会，什么都不说。',
        test:function(s){ return s.hp >= 70 && s.ally >= 70; } },
      { n:'快乐打工人', d:'你挣得不多，但每天下班都挺开心。',
        test:function(s){ return s.folk >= 85; } },
      { n:'摸鱼大师', d:'你的业绩平平，但你的心情很好。',
        test:function(s){ return s.folk >= 70 && s.hp < 50; } },
      { n:'平安退休', d:'你干到了退休。工位上的绿萝，已经长到了窗台。',
        test:function(){ return true; } }
    ]
  }
];
