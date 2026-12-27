/* ============================================================
 * NGSL 2809 短文背诵 · 词库与短文数据
 * type: new = 本篇新词 / old = 复习老词
 * tr: 音译（仅作辅助，正式版可隐藏）
 * 说明：当前为示例短文，后续可按同一结构持续扩充到全量 2809 词。
 * ============================================================ */

const passageData = [
  {
    id: 1,
    title: "Passage 1 · 打招呼",
    sentences: [
      { words: [
        { en:"How",  cn:"怎样", tr:"豪",   type:"new" },
        { en:"are",  cn:"是",   tr:"阿",   type:"new" },
        { en:"you",  cn:"你",   tr:"优",   type:"old" },
      ]},
      { words: [
        { en:"You",  cn:"你",   tr:"优",   type:"old" },
        { en:"are",  cn:"是",   tr:"阿",   type:"old" },
        { en:"a",    cn:"一个", tr:"呃",   type:"new" },
        { en:"good", cn:"好的", tr:"古德", type:"new" },
        { en:"boy",  cn:"男孩", tr:"波伊", type:"new" },
      ]},
      { words: [
        { en:"We",    cn:"我们", tr:"喂",     type:"new" },
        { en:"like",  cn:"喜欢", tr:"赖克",   type:"new" },
        { en:"good",  cn:"好的", tr:"古德",   type:"old" },
        { en:"hello", cn:"你好", tr:"哈罗",   type:"new" },
      ]},
    ]
  },
  {
    id: 2,
    title: "Passage 2 · 家人",
    sentences: [
      { words: [
        { en:"This",   cn:"这",   tr:"里斯",   type:"new" },
        { en:"is",     cn:"是",   tr:"诶兹",   type:"old" },
        { en:"my",     cn:"我的", tr:"迈",     type:"new" },
        { en:"mother", cn:"母亲", tr:"玛泽",   type:"new" },
      ]},
      { words: [
        { en:"She",     cn:"她",   tr:"希",     type:"new" },
        { en:"is",      cn:"是",   tr:"诶兹",   type:"old" },
        { en:"a",       cn:"一个", tr:"呃",     type:"old" },
        { en:"good",    cn:"好的", tr:"古德",   type:"old" },
        { en:"teacher", cn:"老师", tr:"提彻",   type:"new" },
      ]},
      { words: [
        { en:"My",     cn:"我的", tr:"迈",     type:"old" },
        { en:"father", cn:"父亲", tr:"法泽",   type:"new" },
        { en:"is",     cn:"是",   tr:"诶兹",   type:"old" },
        { en:"a",      cn:"一个", tr:"呃",     type:"old" },
        { en:"man",    cn:"男人", tr:"曼",     type:"new" },
      ]},
    ]
  },
  {
    id: 3,
    title: "Passage 3 · 我的家",
    sentences: [
      { words: [
        { en:"I",    cn:"我",   tr:"爱",   type:"old" },
        { en:"have", cn:"有",   tr:"害夫", type:"new" },
        { en:"a",    cn:"一个", tr:"呃",   type:"old" },
        { en:"big",  cn:"大的", tr:"比格", type:"new" },
        { en:"house",cn:"房子", tr:"豪斯", type:"new" },
      ]},
      { words: [
        { en:"The",   cn:"这",   tr:"泽",   type:"new" },
        { en:"house", cn:"房子", tr:"豪斯", type:"old" },
        { en:"is",    cn:"是",   tr:"诶兹", type:"old" },
        { en:"good",  cn:"好的", tr:"古德", type:"old" },
      ]},
      { words: [
        { en:"We",   cn:"我们", tr:"喂",     type:"old" },
        { en:"read", cn:"读",   tr:"瑞德",   type:"new" },
        { en:"good", cn:"好的", tr:"古德",   type:"old" },
        { en:"books",cn:"书",   tr:"布克斯", type:"old" },
        { en:"here", cn:"这里", tr:"黑尔",    type:"new" },
      ]},
    ]
  },
  {
    id: 4,
    title: "Passage 4 · 日常活动",
    sentences: [
      { words: [
        { en:"I",    cn:"我",   tr:"爱",   type:"old" },
        { en:"get",  cn:"得到", tr:"盖特", type:"new" },
        { en:"up",   cn:"起来", tr:"阿普", type:"new" },
        { en:"early",cn:"早",   tr:"厄利", type:"new" },
      ]},
      { words: [
        { en:"I",   cn:"我",   tr:"爱",   type:"old" },
        { en:"go",  cn:"去",   tr:"勾",   type:"new" },
        { en:"to",  cn:"到",   tr:"吐",   type:"new" },
        { en:"work",cn:"工作", tr:"沃克", type:"new" },
      ]},
      { words: [
        { en:"I",    cn:"我",   tr:"爱",   type:"old" },
        { en:"come", cn:"来",   tr:"卡姆", type:"new" },
        { en:"back", cn:"回",   tr:"拜克", type:"new" },
        { en:"home", cn:"家",   tr:"霍姆", type:"new" },
      ]},
    ]
  },
  {
    id: 5,
    title: "Passage 5 · 饮食",
    sentences: [
      { words: [
        { en:"I",    cn:"我",   tr:"爱",   type:"old" },
        { en:"eat",  cn:"吃",   tr:"伊特", type:"new" },
        { en:"good", cn:"好的", tr:"古德", type:"old" },
        { en:"food", cn:"食物", tr:"福德", type:"new" },
      ]},
      { words: [
        { en:"I",    cn:"我",   tr:"爱",   type:"old" },
        { en:"drink",cn:"喝",   tr:"坠英克",type:"new" },
        { en:"water",cn:"水",   tr:"沃特", type:"new" },
      ]},
      { words: [
        { en:"We",   cn:"我们", tr:"喂",   type:"old" },
        { en:"like", cn:"喜欢", tr:"赖克", type:"old" },
        { en:"rice", cn:"米饭", tr:"莱斯", type:"new" },
      ]},
    ]
  },
  {
    id: 6,
    title: "Passage 6 · 学校学习",
    sentences: [
      { words: [
        { en:"This", cn:"这",   tr:"里斯", type:"old" },
        { en:"is",   cn:"是",   tr:"诶兹", type:"old" },
        { en:"my",   cn:"我的", tr:"迈",   type:"old" },
        { en:"school",cn:"学校",tr:"斯酷", type:"new" },
      ]},
      { words: [
        { en:"I",   cn:"我",   tr:"爱",   type:"old" },
        { en:"read",cn:"读",   tr:"瑞德", type:"old" },
        { en:"a",   cn:"一个", tr:"呃",   type:"old" },
        { en:"new", cn:"新的", tr:"纽",   type:"new" },
        { en:"book",cn:"书",   tr:"布克", type:"new" },
      ]},
      { words: [
        { en:"I",     cn:"我",   tr:"爱",   type:"old" },
        { en:"learn", cn:"学习", tr:"勒恩", type:"new" },
        { en:"with",  cn:"和",   tr:"维兹", type:"new" },
        { en:"pen",   cn:"笔",   tr:"佩恩", type:"new" },
      ]},
    ]
  },
  {
    id: 7,
    title: "Passage 7 · 天气",
    sentences: [
      { words: [
        { en:"The", cn:"这",   tr:"泽",   type:"old" },
        { en:"sun", cn:"太阳", tr:"桑",   type:"new" },
        { en:"is",  cn:"是",   tr:"诶兹", type:"old" },
        { en:"hot", cn:"热的", tr:"哈特", type:"new" },
      ]},
      { words: [
        { en:"The",  cn:"这",   tr:"泽",   type:"old" },
        { en:"rain", cn:"雨",   tr:"瑞恩", type:"new" },
        { en:"is",   cn:"是",   tr:"诶兹", type:"old" },
        { en:"cold", cn:"冷的", tr:"扣德", type:"new" },
      ]},
      { words: [
        { en:"The",  cn:"这",   tr:"泽",   type:"old" },
        { en:"wind", cn:"风",   tr:"温德", type:"new" },
        { en:"is",   cn:"是",   tr:"诶兹", type:"old" },
        { en:"here", cn:"这里", tr:"黑尔", type:"old" },
      ]},
    ]
  },
  {
    id: 8,
    title: "Passage 8 · 数字",
    sentences: [
      { words: [
        { en:"One",    cn:"一",   tr:"万",     type:"new" },
        { en:"and",    cn:"和",   tr:"安的",   type:"new" },
        { en:"two",    cn:"二",   tr:"图",     type:"new" },
        { en:"is",     cn:"是",   tr:"诶兹",   type:"old" },
        { en:"three",  cn:"三",   tr:"斯瑞",   type:"new" },
      ]},
      { words: [
        { en:"I",      cn:"我",   tr:"爱",     type:"old" },
        { en:"have",   cn:"有",   tr:"害夫",   type:"old" },
        { en:"four",   cn:"四",   tr:"佛",     type:"new" },
        { en:"pens",   cn:"笔",   tr:"佩恩兹", type:"old" },
      ]},
      { words: [
        { en:"The",    cn:"这",   tr:"泽",     type:"old" },
        { en:"number", cn:"数字", tr:"南伯",   type:"new" },
        { en:"is",     cn:"是",   tr:"诶兹",   type:"old" },
        { en:"five",   cn:"五",   tr:"法伊夫", type:"new" },
      ]},
    ]
  },
  {
    id: 9,
    title: "Passage 9 · 购物",
    sentences: [
      { words: [
        { en:"I",    cn:"我",   tr:"爱",   type:"old" },
        { en:"buy",  cn:"买",   tr:"拜",   type:"new" },
        { en:"a",    cn:"一个", tr:"呃",   type:"old" },
        { en:"small",cn:"小的", tr:"斯莫尔",type:"new" },
        { en:"bag",  cn:"包",   tr:"拜格", type:"new" },
      ]},
      { words: [
        { en:"The",   cn:"这",   tr:"泽",   type:"old" },
        { en:"store", cn:"商店", tr:"斯多", type:"new" },
        { en:"has",   cn:"有",   tr:"害兹", type:"new" },
        { en:"good",  cn:"好的", tr:"古德", type:"old" },
        { en:"food",  cn:"食物", tr:"福德", type:"old" },
      ]},
      { words: [
        { en:"I",    cn:"我",   tr:"爱",   type:"old" },
        { en:"like", cn:"喜欢", tr:"赖克", type:"old" },
        { en:"the",  cn:"这",   tr:"泽",   type:"old" },
        { en:"nice", cn:"好看的",tr:"奈斯",type:"new" },
        { en:"bag",  cn:"包",   tr:"拜格", type:"old" },
      ]},
    ]
  },
  {
    id: 10,
    title: "Passage 10 · 朋友",
    sentences: [
      { words: [
        { en:"He",      cn:"他",   tr:"黑",     type:"new" },
        { en:"is",      cn:"是",   tr:"诶兹",   type:"old" },
        { en:"my",      cn:"我的", tr:"迈",     type:"old" },
        { en:"friend",  cn:"朋友", tr:"弗伦德", type:"new" },
      ]},
      { words: [
        { en:"We",   cn:"我们", tr:"喂",   type:"old" },
        { en:"talk", cn:"说话", tr:"托克", type:"new" },
        { en:"and",  cn:"和",   tr:"安的", type:"old" },
        { en:"play", cn:"玩",   tr:"普雷", type:"new" },
      ]},
      { words: [
        { en:"We",     cn:"我们", tr:"喂",   type:"old" },
        { en:"are",    cn:"是",   tr:"阿",   type:"old" },
        { en:"happy",  cn:"开心", tr:"哈皮", type:"new" },
      ]},
    ]
  },
  {
    id: 11,
    title: "Passage 11 · 身体",
    sentences: [
      { words: [
        { en:"My",   cn:"我的", tr:"迈",   type:"old" },
        { en:"head", cn:"头",   tr:"黑德", type:"new" },
        { en:"is",   cn:"是",   tr:"诶兹", type:"old" },
        { en:"good", cn:"好的", tr:"古德", type:"old" },
      ]},
      { words: [
        { en:"I",    cn:"我",   tr:"爱",   type:"old" },
        { en:"have", cn:"有",   tr:"害夫", type:"old" },
        { en:"two",  cn:"二",   tr:"图",   type:"old" },
        { en:"hand", cn:"手",   tr:"汉德", type:"new" },
      ]},
      { words: [
        { en:"My",   cn:"我的", tr:"迈",   type:"old" },
        { en:"eye",  cn:"眼睛",tr:"艾",   type:"new" },
        { en:"and",  cn:"和",   tr:"安的", type:"old" },
        { en:"ear",  cn:"耳朵",tr:"伊儿",  type:"new" },
        { en:"are",  cn:"是",   tr:"阿",   type:"old" },
        { en:"here", cn:"这里",tr:"黑尔", type:"old" },
      ]},
    ]
  },
  {
    id: 12,
    title: "Passage 12 · 出行",
    sentences: [
      { words: [
        { en:"I",  cn:"我",   tr:"爱",   type:"old" },
        { en:"go", cn:"去",   tr:"勾",   type:"old" },
        { en:"by", cn:"乘",   tr:"拜",   type:"new" },
        { en:"car",cn:"汽车", tr:"卡",   type:"new" },
      ]},
      { words: [
        { en:"The", cn:"这",   tr:"泽",   type:"old" },
        { en:"bus", cn:"公交", tr:"巴斯", type:"new" },
        { en:"is",  cn:"是",   tr:"诶兹", type:"old" },
        { en:"on",  cn:"在…上",tr:"昂",  type:"new" },
        { en:"road",cn:"路",   tr:"柔德", type:"new" },
      ]},
      { words: [
        { en:"We",  cn:"我们", tr:"喂",   type:"old" },
        { en:"ride",cn:"骑",   tr:"瑞德", type:"new" },
        { en:"far", cn:"远",   tr:"法尔", type:"new" },
      ]},
    ]
  },
];

