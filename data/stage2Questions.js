window.VAPITI_STAGE2_QUESTIONS = {
  entry: [
    {
      text: "如果只能选一个最代表你突破风格的英雄，你会锁：",
      options: [
        { text: "Raze，能炸进去就绝不慢慢磨。", favoriteAgent: "Raze", score: { aggression: 2, chaos: 2, risk: 1 }, playerBoost: { jinggg: 2 } },
        { text: "Yoru，喜欢靠怪 timing 和乱战打穿。", favoriteAgent: "Yoru", score: { chaos: 2, risk: 2, aggression: 1 }, playerBoost: { jawgemo: 2 } },
        { text: "Jett，纯净瞄准摧毁一切。", favoriteAgent: "Jett", score: { aggression: 2, efficiency: 1, stability: 1 }, playerBoost: { zmjjkk: 1, aspas: 1, t3xture: 1 } },
        { text: "Phoenix，我要的是正面推进和自给自足。", favoriteAgent: "Phoenix", score: { aggression: 1, efficiency: 1, chaos: 1 }, playerBoost: { aspas: 1, t3xture: 1 } }
      ]
    },
    {
      text: "哪种首杀方式最像你？",
      options: [
        { text: "看起来像在赌，但我就是敢硬开。", score: { aggression: 2, risk: 2 }, playerBoost: { zmjjkk: 2 } },
        { text: "技能和枪线都铺好后，一枪把人带走。", score: { efficiency: 2, stability: 1 }, playerBoost: { aspas: 2 } },
        { text: "一波把点内直接炸乱，对面根本站不住。", score: { aggression: 1, chaos: 2, risk: 1 }, playerBoost: { jinggg: 2 } },
        { text: "乱战高手，对方根本反应不过来就死了。", score: { chaos: 2, risk: 2 }, playerBoost: { jawgemo: 1, t3xture: 1 } }
      ]
    },
    {
      text: "如果赢比赛，下面哪种评价你最能接受？",
      options: [
        { text: "这也敢操作？你是不是疯了。", score: { risk: 2, aggression: 1 }, playerBoost: { zmjjkk: 2 } },
        { text: "吃资源，但基本都能打回价值。", score: { efficiency: 2, stability: 1 }, playerBoost: { aspas: 2 } },
        { text: "推进压迫感太强，对面根本喘不过气。", score: { aggression: 1, chaos: 2 }, playerBoost: { jinggg: 2 } },
        { text: "你的节奏怪得连队友都要适应你。", score: { chaos: 2, risk: 1 }, playerBoost: { jawgemo: 2 } }
      ]
    },
    {
      text: "指挥说“我们打a/b吧”，你听到的是：",
      options: [
        { text: "我是皮蛋，我来拉枪线。", score: { aggression: 2, risk: 1 }, playerBoost: { zmjjkk: 2 } },
        { text: "我去把最有用的那个宰了。", score: { efficiency: 2, stability: 1 }, playerBoost: { aspas: 2 } },
        { text: "进去杀完。", score: { aggression: 1, chaos: 2 }, playerBoost: { jinggg: 2 } },
        { text: "不听，我有自己的节奏。", score: { chaos: 2, risk: 2 }, playerBoost: { jawgemo: 1, t3xture: 1 } }
      ]
    },
    {
      text: "你觉得自己和其他突破位最大的区别是：",
      options: [
        { text: "我是真的敢开第一枪。", score: { aggression: 2, risk: 2 }, playerBoost: { zmjjkk: 2 } },
        { text: "我打出来的收益更干净更稳定。", score: { efficiency: 2, stability: 1 }, playerBoost: { aspas: 1 } },
        { text: "我一进点，整个回合立刻会变乱。", score: { aggression: 1, chaos: 2 }, playerBoost: { jinggg: 2 } },
        { text: "我不是最疯，但我是最稳定的前压火力。", score: { stability: 2, efficiency: 1 }, playerBoost: { t3xture: 3 } }
      ]
    }
  ],
  carry: [
    {
      text: "如果一个英雄最能代表你的 Carry 气质，你会选：",
      options: [
        { text: "Omen，想法和手感都要有自由度。", favoriteAgent: "Omen", score: { chaos: 2, efficiency: 1, risk: 1 }, playerBoost: { tenz: 2 } },
        { text: "Jett，正面明星位必须打出压制。", favoriteAgent: "Jett", score: { aggression: 2, efficiency: 1, stability: 1 }, playerBoost: { demon1: 1, tenz: 1 } },
        { text: "Chamber，准度和威慑力最重要。", favoriteAgent: "Chamber", score: { efficiency: 2, stability: 2 }, playerBoost: { demon1: 2 } },
        { text: "Raze，Carry 也可以靠爆发和灵感。", favoriteAgent: "Raze", score: { aggression: 1, chaos: 1, risk: 1 }, playerBoost: { tenz: 1 } }
      ]
    },
    {
      text: "你状态最好的时候，通常给人的感觉是：",
      options: [
        { text: "整张图都被我压着打。", score: { efficiency: 2, stability: 2 }, playerBoost: { demon1: 2 } },
        { text: "回合会一直被我的灵感改写。", score: { chaos: 2, aggression: 1 }, playerBoost: { tenz: 2 } },
        { text: "关键枪基本都像提前算好了一样。", score: { efficiency: 2, aggression: 1 }, playerBoost: { demon1: 2 } },
        { text: "高光很多，而且都很不像常规打法。", score: { chaos: 2, risk: 1 }, playerBoost: { tenz: 2 } }
      ]
    },
    {
      text: "作为队里火力核心，你残局更像：",
      options: [
        { text: "把回合压成最有价值的一波爆点。", score: { efficiency: 2, stability: 1 }, playerBoost: { demon1: 2 } },
        { text: "靠移动、节奏和感觉一路骗过去。", score: { chaos: 2, risk: 1 }, playerBoost: { tenz: 2 } },
        { text: "只要我没急，对面早晚会先崩。", score: { efficiency: 2, stability: 2 }, playerBoost: { demon1: 2 } },
        { text: "手感上来了，残局会被我打得很华丽。", score: { chaos: 2, aggression: 1 }, playerBoost: { tenz: 2 } }
      ]
    },
    {
      text: "下面哪句夸你，你最认：",
      options: [
        { text: "卧槽抗渗开播了。", score: { efficiency: 2, stability: 2 }, playerBoost: { demon1: 3 } },
        { text: "这波投稿流年c。", score: { chaos: 2, risk: 1 }, playerBoost: { tenz: 3 } },
        { text: "吃资源但是全杀完了，我没话说。", score: { stability: 2, efficiency: 1 }, playerBoost: { demon1: 2 } },
        { text: "没人能想到你能这么玩。", score: { aggression: 1, chaos: 2 }, playerBoost: { tenz: 2 } }
      ]
    },
    {
      text: "如果队伍要专门喂你打输出，你最希望他们给的是：",
      options: [
        { text: "更干净的结构，让我每次开枪都能赚。", score: { efficiency: 2, stability: 1, teamplay: 1 }, playerBoost: { demon1: 2 } },
        { text: "更大的自由度，让我顺着感觉接管回合。", score: { chaos: 2, risk: 1 }, playerBoost: { tenz: 2 } },
        { text: "更稳的铺垫，我来负责把回合打死。", score: { stability: 2, efficiency: 1 }, playerBoost: { demon1: 2 } },
        { text: "给我创造回合的空间，而不只是收尾。", score: { aggression: 1, chaos: 2 }, playerBoost: { tenz: 2 } }
      ]
    }
  ],
  igl: [
    {
      text: "如果一个英雄最像你的指挥风格，你会选：",
      options: [
        { text: "Omen，慢节奏控图和中期变奏都得能管。", favoriteAgent: "Omen", score: { stability: 2, efficiency: 1, teamplay: 1 }, playerBoost: { boaster: 2 } },
        { text: "Sova，信息足够多才能更准确的打击。", favoriteAgent: "Sova", score: { efficiency: 2, chaos: 1, risk: 1 }, playerBoost: { nobody: 2 } },
        { text: "Viper，精准而优雅，我要每一个环节都完美。", favoriteAgent: "Viper", score: { stability: 2, teamplay: 1, efficiency: 1 }, playerBoost: { boaster: 2 } },
        { text: "Fade，信息要够，但我也想保留赌博空间。", favoriteAgent: "Fade", score: { risk: 2, chaos: 1, efficiency: 1 }, playerBoost: { nobody: 2 } }
      ]
    },
    {
      text: "回合开始失控时，你最常见的指挥反应是：",
      options: [
        { text: "先让大家停下来，避免进一步失控。", score: { stability: 2, teamplay: 2 }, playerBoost: { boaster: 2 } },
        { text: "抓那一拍信息空档，直接开更大胆的赌。", score: { efficiency: 1, risk: 2, chaos: 1 }, playerBoost: { nobody: 2 } },
        { text: "立刻思考新的战术。", score: { stability: 2, efficiency: 1, teamplay: 1 }, playerBoost: { boaster: 2 } },
        { text: "大家有什么好的想法吗，我没招了你们都不听指挥。", score: { chaos: 1, risk: 2, efficiency: 1 }, playerBoost: { nobody: 2 } }
      ]
    },
    {
      text: "一个好暂停在你嘴里更像：",
      options: [
        { text: "思路清、节奏稳、人人都能马上执行。", score: { teamplay: 2, stability: 2 }, playerBoost: { boaster: 3 } },
        { text: "信息多、读点准，而且愿意多压一步。", score: { efficiency: 2, risk: 1, chaos: 1 }, playerBoost: { nobody: 3 } },
        { text: "把整套体系重新压回正轨。", score: { stability: 2, teamplay: 1, efficiency: 1 }, playerBoost: { boaster: 2 } },
        { text: "抓对面以为安全的地方打一波。", score: { risk: 2, chaos: 1, efficiency: 1 }, playerBoost: { nobody: 2 } }
      ]
    },
    {
      text: "哪种评价最像你？",
      options: [
        { text: "你能把战术打得特别顺。", score: { stability: 2, teamplay: 2 }, playerBoost: { boaster: 3 } },
        { text: "你总能看到别人不敢信的信息线。", score: { efficiency: 2, risk: 1, chaos: 1 }, playerBoost: { nobody: 3 } },
        { text: "你在乱局里也能让队伍冷静下来。", score: { stability: 2, teamplay: 1 }, playerBoost: { boaster: 2 } },
        { text: "你读对了的时候是像透视一样，但是读错了就是地狱。", score: { risk: 2, chaos: 1 }, playerBoost: { nobody: 2 } }
      ]
    },
    {
      text: "哪种战术胜利会让你最爽？",
      options: [
        { text: "整张图都被我的节奏慢慢压死。", score: { stability: 2, teamplay: 2 }, playerBoost: { boaster: 3 } },
        { text: "提前读到转点，像有读心术一样。", score: { efficiency: 2, risk: 1, chaos: 1 }, playerBoost: { nobody: 3 } },
        { text: "五个人像同一个系统一样运转。", score: { teamplay: 2, stability: 2 }, playerBoost: { boaster: 2 } },
        { text: "用更冒险的信息博弈打出更高收益。", score: { efficiency: 1, risk: 2, chaos: 1 }, playerBoost: { nobody: 2 } }
      ]
    }
  ],
  system: [
    {
      text: "如果一个英雄最像你的体系位身份，你会选：",
      options: [
        { text: "Cypher，守点、残局、兜底都得拉满。", favoriteAgent: "Cypher", score: { stability: 2, teamplay: 1, efficiency: 1 }, playerBoost: { chichoo: 2 } },
        { text: "Killjoy，技能顺序和团队价值最重要。", favoriteAgent: "Killjoy", score: { efficiency: 2, stability: 1, teamplay: 1 }, playerBoost: { siufatbb: 2 } },
        { text: "Sage，我愿意把自己完全放进体系里。", favoriteAgent: "Sage", score: { teamplay: 2, stability: 2 }, playerBoost: { siufatbb: 2 } },
        { text: "Sova，我想做的是高质量补位型价值。", favoriteAgent: "Sova", score: { efficiency: 2, teamplay: 1 }, playerBoost: { chichoo: 1, siufatbb: 1 } }
      ]
    },
    {
      text: "哪种体系回合最像你的价值？",
      options: [
        { text: "我守到最后还会完成残局。", score: { stability: 2, efficiency: 1 }, playerBoost: { chichoo: 3 } },
        { text: "数据一般，但全队会因为我更顺。", score: { teamplay: 2, efficiency: 1 }, playerBoost: { siufatbb: 3 } },
        { text: "我能把回防或守点拖成我擅长的慢打，消耗对方耐心。", score: { stability: 2, teamplay: 1 }, playerBoost: { chichoo: 2 } },
        { text: "我就是体系里的那块补丁，哪里缺补哪里。", score: { teamplay: 2, stability: 1 }, playerBoost: { siufatbb: 2 } }
      ]
    },
    {
      text: "哪种评价最贴你？",
      options: [
        { text: "这个点有你根本进不来。", score: { stability: 2, efficiency: 1 }, playerBoost: { chichoo: 3 } },
        { text: "你总能给队伍贡献看不到但很关键的价值。", score: { teamplay: 2, efficiency: 1 }, playerBoost: { siufatbb: 3 } },
        { text: "1v2的残局？不用看已经赢了。", score: { stability: 2, teamplay: 1 }, playerBoost: { chichoo: 2 } },
        { text: "你完全是simon。", score: { teamplay: 2, stability: 1 }, playerBoost: { siufatbb: 2 } }
      ]
    },
    {
      text: "教练说基础功不够细，你会先补哪块？",
      options: [
        { text: "守点纪律和存活能力。", score: { stability: 2, efficiency: 1 }, playerBoost: { chichoo: 2 } },
        { text: "技能时机和全队的小配合收益。", score: { efficiency: 2, teamplay: 1 }, playerBoost: { siufatbb: 2 } },
        { text: "残局站位和抗乱局能力。", score: { stability: 2, teamplay: 1 }, playerBoost: { chichoo: 2 } },
        { text: "怎么让自己的角色更好贴合全队结构。", score: { teamplay: 2, stability: 1 }, playerBoost: { siufatbb: 2 } }
      ]
    },
    {
      text: "下面哪句夸你你会最开心？",
      options: [
        { text: "核心。", score: { stability: 2, efficiency: 1 }, playerBoost: { chichoo: 3 } },
        { text: "团队价值拉满。", score: { teamplay: 2, stability: 1 }, playerBoost: { siufatbb: 3 } },
        { text: "残局大师。", score: { stability: 2, teamplay: 1 }, playerBoost: { chichoo: 2 } },
        { text: "平地起惊雷。", score: { teamplay: 2, efficiency: 1 }, playerBoost: { siufatbb: 2 } }
      ]
    }
  ],
  wildcard: [
    {
      text: "如果一个英雄最像你的自由人味道，你会是：",
      options: [
        { text: "Yoru，我就喜欢把回合打成怪东西。", favoriteAgent: "Yoru", score: { chaos: 2, risk: 2, aggression: 1 }, playerBoost: { k1ra: 1, forsaken: 1 } },
        { text: "Raze，能摇摆也能爆点，越乱越好。", favoriteAgent: "Raze", score: { aggression: 2, chaos: 2 }, playerBoost: { forsaken: 2 } },
        { text: "Cypher，我是那种会主动找人的哨位。", favoriteAgent: "Cypher", score: { aggression: 1, efficiency: 1, stability: 1 }, playerBoost: { happywei: 2 } },
        { text: "Breach，怪节奏最好还能带点指挥味。", favoriteAgent: "Breach", score: { teamplay: 1, chaos: 2, risk: 1 }, playerBoost: { k1ra: 2 } }
      ]
    },
    {
      text: "哪种自由人价值最像你？",
      options: [
        { text: "角色和英雄池深，我能玩所有的位置。", score: { chaos: 2, efficiency: 1 }, playerBoost: { forsaken: 3 } },
        { text: "决斗指挥，我兼任进点，信息和指挥。", score: { risk: 1, chaos: 2, teamplay: 1 }, playerBoost: { k1ra: 3 } },
        { text: "哨位位也能主动去拿人数差距。", score: { aggression: 2, efficiency: 1, stability: 1 }, playerBoost: { happywei: 3 } },
        { text: "只要回合一乱，我就更容易打出东西。", score: { chaos: 2, risk: 1 }, playerBoost: { forsaken: 1, k1ra: 1 } }
      ]
    },
    {
      text: "哪种“缺点”你最能接受？",
      options: [
        { text: "太难预测，正常准备很难防。", score: { chaos: 2, risk: 1 }, playerBoost: { forsaken: 3 } },
        { text: "很难一句话定义。", score: { chaos: 2, teamplay: 1 }, playerBoost: { k1ra: 3 } },
        { text: "把把前顶。", score: { aggression: 2, risk: 1 }, playerBoost: { happywei: 3 } },
        { text: "打不懂战术，但是你可以赢。", score: { chaos: 2, risk: 2 }, playerBoost: { forsaken: 1, k1ra: 1 } }
      ]
    },
    {
      text: "哪种上限最像你的比赛内容？",
      options: [
        { text: "我几乎什么都能补，什么都能打。", score: { chaos: 2, efficiency: 1 }, playerBoost: { forsaken: 3 } },
        { text: "我能一边读图一边像决斗位那样出手。", score: { risk: 2, teamplay: 1, chaos: 1 }, playerBoost: { k1ra: 3 } },
        { text: "我能在侧翼位靠反应和枪法先把人拿了。", score: { aggression: 2, efficiency: 1 }, playerBoost: { happywei: 3 } },
        { text: "只要局面开始扭，我就更有机会接管。", score: { chaos: 2, risk: 1 }, playerBoost: { forsaken: 1, happywei: 1 } }
      ]
    },
    {
      text: "下面哪个标签你最愿意认？",
      options: [
        { text: "全英雄大师。", score: { chaos: 2, efficiency: 1 }, playerBoost: { forsaken: 4 } },
        { text: "超强大脑。", score: { teamplay: 1, chaos: 2, risk: 1 }, playerBoost: { k1ra: 4 } },
        { text: "主动型火力哨位。", score: { aggression: 2, efficiency: 1, stability: 1 }, playerBoost: { happywei: 4 } },
        { text: "混沌。", score: { chaos: 2, risk: 1 }, playerBoost: { forsaken: 1, k1ra: 1 } }
      ]
    }
  ]
};
