window.VAPITI_STAGE1_QUESTIONS = [
  {
    text: "进攻手枪局，队友准备直接提速冲点。你更倾向：",
    options: [
      { text: "我来顶第一身位，进的越快timing越多，爆爆爆！！！", score: { aggression: 2, risk: 2, chaos: 1 } },
      { text: "等队友落位好并准备好道具，打补枪/给道具。", score: { aggression: 1, efficiency: 2, stability: 1 } },
      { text: "先把默认控图做完，确认资源和站位再进。", score: { teamplay: 2, stability: 2, efficiency: 1 } },
      { text: "如果防守站位不对劲，我会直接改路线。", score: { efficiency: 2, teamplay: 1, chaos: 1 } }
    ]
  },
  {
    text: "你单人守 B，开局就听到对面给压力。你第一反应通常是：",
    options: [
      { text: "先主动摸一枪，不能让他们舒服展开。", score: { aggression: 2, risk: 2, chaos: 1 } },
      { text: "先交技能拖一下，利用自己的道具对枪。", score: { efficiency: 2, stability: 1, aggression: 1 } },
      { text: "尽量活住，call队友回防一起解决。", score: { stability: 2, teamplay: 2, efficiency: 1 } },
      { text: "先把读到的信息报满，思考全局的情况。", score: { teamplay: 2, efficiency: 1, chaos: 1 } }
    ]
  },
  {
    text: "4 打 5 回防残局里，你最常见的处理方式是：",
    options: [
      { text: "找 timing 硬打，我的瞄准就是酱味大鸡。", score: { aggression: 2, risk: 2, chaos: 1 } },
      { text: "等道具后再铺开枪线，尽量把回合压缩到可控。", score: { efficiency: 2, stability: 1, aggression: 1 } },
      { text: "一定要等人齐技能齐，再一起灌进去。", score: { teamplay: 2, stability: 2, efficiency: 1 } },
      { text: "我会指挥把回防路线和站位重新安排清楚。", score: { teamplay: 2, efficiency: 2, stability: 1 } }
    ]
  },
  {
    text: "中期控到地图空间，但还没拿到首杀。你更愿意：",
    options: [
      { text: "继续往前顶，逼对面对枪，把地图控制优势转化为人数差。", score: { aggression: 2, risk: 1, chaos: 1 } },
      { text: "根据地图控制情况打击弱势侧。", score: { efficiency: 2, stability: 1, aggression: 1 } },
      { text: "继续扩展地图控制优势，让全队保留所有选择。", score: { teamplay: 2, stability: 2, efficiency: 1 } },
      { text: "根据对面露出的信息，先不动并布置下一步的战术。", score: { efficiency: 2, chaos: 1, teamplay: 1 } }
    ]
  },
  {
    text: "连续掉了几分，暂停里你最可能说的是：",
    options: [
      { text: "下一分直接提速狠狠干，先把气势打回来。", score: { aggression: 2, risk: 1, chaos: 2 } },
      { text: "我们现在浪费太多，先把枪线和技能顺序梳理好。", score: { efficiency: 2, stability: 1, teamplay: 1 } },
      { text: "先把配合和补枪站位统一，别各打各的。", score: { teamplay: 2, stability: 2, efficiency: 1 } },
      { text: "我已经阅读了所有内容，听我指挥。", score: { efficiency: 2, teamplay: 1, chaos: 1 } }
    ]
  },
  {
    text: "队伍进了经济局，怎么去翻盘：",
    options: [
      { text: "我起个正义准完了，ez。", score: { aggression: 2, risk: 2, chaos: 1 } },
      { text: "一勾一打，来点骚套路。", score: { efficiency: 2, stability: 1, teamplay: 1 } },
      { text: "补枪！！！！靠人数交换把回合打长。", score: { teamplay: 2, stability: 2, efficiency: 1 } },
      { text: "先散开找信息，锁定弱侧后再突然爆一波。", score: { efficiency: 2, chaos: 1, aggression: 1 } }
    ]
  },
  {
    text: "队友进点白给后，你下一步通常会：",
    options: [
      { text: "立刻补上去，不能让进攻节奏断。", score: { aggression: 2, risk: 1, chaos: 1 } },
      { text: "只有在技能能保我换到时才补那枪。", score: { efficiency: 2, stability: 1, teamplay: 1 } },
      { text: "先控制住节奏，避免直接打成乱局。", score: { stability: 2, teamplay: 1, efficiency: 1 } },
      { text: "在另一侧去抓对面转点的timing。", score: { efficiency: 2, chaos: 2, aggression: 1 } }
    ]
  },
  {
    text: "2 打 2 的后期回合里，你最常依赖的是：",
    options: [
      { text: "我准完了，知豆不。", score: { aggression: 2, risk: 1, chaos: 1 } },
      { text: "看看有没有机会抓timing，只打最稳的枪。", score: { efficiency: 2, stability: 1, aggression: 1 } },
      { text: "跟队友形成互补枪线，让补枪解决问题。", score: { teamplay: 2, stability: 2, efficiency: 1 } },
      { text: "靠时间和地图压力把对面逼出破绽。", score: { efficiency: 2, chaos: 1, stability: 1 } }
    ]
  },
  {
    text: "打对面半起局时，你最在意的是：",
    options: [
      { text: "我是大枪我怕他吗，降维打击！", score: { aggression: 2, risk: 1, chaos: 1 } },
      { text: "仔细搜点排查，你以为你是大明星吗不搜点。", score: { efficiency: 2, stability: 2 } },
      { text: "队形必须完整，不能让对面拿到长枪。", score: { teamplay: 2, stability: 1, efficiency: 1 } },
      { text: "先把所有可能的陷阱骗出来，再慢慢找弱侧一波。", score: { stability: 2, efficiency: 1, chaos: 1 } }
    ]
  },
  {
    text: "你拿着大狙，但对面一直不来你的线。你更可能：",
    options: [
      { text: "主动换位去找人，我要抓着对面杀。", score: { aggression: 2, risk: 1, chaos: 1 } },
      { text: "地图控制为主，继续架着。", score: { efficiency: 2, stability: 1 } },
      { text: "叫个保镖，寻求击杀。", score: { teamplay: 2, stability: 1, efficiency: 1 } },
      { text: "不强行追人，用威慑力卡他们转点。", score: { efficiency: 2, teamplay: 1, chaos: 1 } }
    ]
  },
  {
    text: "这张图己方信息能力偏弱，你通常会怎么补：",
    options: [
      { text: "自己肉身去拿信息，我的瞄准就是信息。", score: { aggression: 2, risk: 1, chaos: 1 } },
      { text: "靠技能和站位把信息做得更省更准。", score: { efficiency: 2, stability: 1, teamplay: 1 } },
      { text: "让全队沟通密一点，弥补信息不足。", score: { teamplay: 2, stability: 2, efficiency: 1 } },
      { text: "把回合打慢一点，靠蠕动拿信息。", score: { efficiency: 2, chaos: 1, teamplay: 1 } }
    ]
  },
  {
    text: "1v2 的残局里，你更像哪种人：",
    options: [
      { text: "提速抓非常规timing，1v2的枪线压力就还行吧。", score: { aggression: 2, risk: 2 } },
      { text: "利用包点和技能，强行做成最值的一枪。", score: { efficiency: 2, stability: 1 } },
      { text: "反复换位，逼他们一点点走进我的节奏。", score: { stability: 2, teamplay: 1, efficiency: 1 } },
      { text: "越乱越好，我会故意把回合拖进混战。", score: { chaos: 2, efficiency: 1, risk: 1 } }
    ]
  },
  {
    text: "队里状态最好的那个人想在赛点干拉。你会：",
    options: [
      { text: "放他去打，关键分就该靠大心脏。", score: { aggression: 1, risk: 2, chaos: 2 } },
      { text: "只有那枪足够值时我才会赞同。", score: { efficiency: 2, stability: 1 } },
      { text: "可以打，但必须有技能和补枪兜底。", score: { teamplay: 2, stability: 1, efficiency: 1 } },
      { text: "不许打，不如直接按更稳的战术来拿这分。", score: { stability: 2, teamplay: 1, efficiency: 2 } }
    ]
  },
  {
    text: "防守半场被打得有点乱，什么样的一分最能帮你重置节奏：",
    options: [
      { text: "突然提一波前压，先把他们打懵。", score: { aggression: 2, risk: 1, chaos: 2 } },
      { text: "一波处理非常干净的地图控制。", score: { efficiency: 2, stability: 1, aggression: 1 } },
      { text: "一个人人都知道该怎么打的简单交叉火力。", score: { teamplay: 2, stability: 2, efficiency: 1 } },
      { text: "抓他们习惯来一波爆爆爆！", score: { efficiency: 1, chaos: 2, risk: 1 } }
    ]
  },
  {
    text: "训练赛里你最喜欢解决哪类问题：",
    options: [
      { text: "怎么更快把包点占领。", score: { aggression: 2, risk: 1, chaos: 1 } },
      { text: "怎么把每个小优势都稳稳换成收益。", score: { efficiency: 2, stability: 1 } },
      { text: "怎么让五个人像一个体系一样动。", score: { teamplay: 2, stability: 2, efficiency: 1 } },
      { text: "怎么提前看穿他们下一拍要干嘛。", score: { efficiency: 2, chaos: 1, teamplay: 1 } }
    ]
  },
  {
    text: "队友今天手感很差，开局总掉。你更习惯怎么补：",
    options: [
      { text: "我来处理第一枪线。", score: { aggression: 2, risk: 1, chaos: 1 } },
      { text: "把回合指挥成更容易打出侧身和背身，让队友恢复手感。", score: { efficiency: 2, stability: 1, teamplay: 1 } },
      { text: "跟他站一起，给他自信。", score: { teamplay: 2, stability: 2 } },
      { text: "从对面针对他的方式里反抓一波。", score: { efficiency: 2, chaos: 1, risk: 1 } }
    ]
  },
  {
    text: "你最喜欢的绕后价值通常是什么：",
    options: [
      { text: "抓 timing 直接把对方全图的节奏打乱。", score: { aggression: 2, risk: 1, chaos: 2 } },
      { text: "刚好切断转点，让对方不敢回防。", score: { efficiency: 2, stability: 1 } },
      { text: "主要是帮正面获得更好的对枪环境。", score: { teamplay: 2, stability: 1, efficiency: 1 } },
      { text: "拿绕后的信息去重新布置战术。", score: { chaos: 2, efficiency: 1, teamplay: 1 } }
    ]
  },
  {
    text: "别人最容易用哪句话形容你状态好的时候：",
    options: [
      { text: "你开了？", score: { aggression: 2, risk: 1, chaos: 1 } },
      { text: "你好会抓timing，你是不是透视。", score: { efficiency: 2, stability: 1 } },
      { text: "跟你打游戏很轻松。", score: { teamplay: 2, stability: 2 } },
      { text: "你可以阅读所有的队伍。", score: { efficiency: 2, chaos: 1, teamplay: 1 } }
    ]
  },
  {
    text: "决胜图最后一分，你最想靠什么赢：",
    options: [
      { text: "戍卫前顶，我是zmjjkk", score: { aggression: 2, risk: 2, chaos: 1 } },
      { text: "我来打出关键击杀，一个也可以。", score: { efficiency: 2, aggression: 1, stability: 1 } },
      { text: "五个人动作完全统一的像一个人。", score: { teamplay: 2, stability: 2, efficiency: 1 } },
      { text: "我阅读了一切。", score: { efficiency: 2, stability: 2, teamplay: 1 } }
    ]
  },
  {
    text: "回合彻底脱离原计划后，你最依赖的能力是：",
    options: [
      { text: "继续提速，用击杀重获优势。", score: { aggression: 2, chaos: 2, risk: 1 } },
      { text: "整理乱局的信息，重新部署。", score: { efficiency: 2, stability: 1 } },
      { text: "先让队友冷静。", score: { teamplay: 2, stability: 2 } },
      { text: "顺着混乱往下打，反而更容易出机会。", score: { chaos: 2, efficiency: 1, risk: 1 } }
    ]
  }
];
