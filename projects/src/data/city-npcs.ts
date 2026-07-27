// Fixed NPC assignments for each attraction
// Each attraction has a unique NPC that matches the scene

export interface AttractionNPC {
  cityId: number;
  attractionName: string;
  npcName: string;
  npcRole: string;
  npcEmoji: string;
  npcPersonality: string;
}

export const ATTRACTION_NPCS: AttractionNPC[] = [
  // Tokyo
  { cityId: 1, attractionName: "浅草寺", npcName: "花子おばあちゃん", npcRole: "仲见世商店街的老店主", npcEmoji: "👵", npcPersonality: "热情开朗，喜欢讲故事" },
  { cityId: 1, attractionName: "渋谷スクランブル交差点", npcName: "ユキ", npcRole: "时尚杂志编辑", npcEmoji: "💃", npcPersonality: "时髦前卫，说话很快" },
  { cityId: 1, attractionName: "秋葉原", npcName: "タケシ", npcRole: "动漫手办收藏家", npcEmoji: "🎮", npcPersonality: "宅文化达人，热情推荐" },
  { cityId: 1, attractionName: "東京タワー", npcName: "佐藤さん", npcRole: "展望台工作人员", npcEmoji: "🧑‍💼", npcPersonality: "认真仔细，热爱东京" },
  { cityId: 1, attractionName: "明治神宮", npcName: "田中神主", npcRole: "神社的神官", npcEmoji: "⛩️", npcPersonality: "庄严肃穆，温和有礼" },

  // Osaka
  { cityId: 2, attractionName: "道頓堀", npcName: "たこ焼きのおっちゃん", npcRole: "章鱼烧摊主", npcEmoji: "🐙", npcPersonality: "大阪腔，豪爽幽默" },
  { cityId: 2, attractionName: "大阪城", npcName: "歴史ボランティア", npcRole: "历史志愿者导游", npcEmoji: "📖", npcPersonality: "知识渊博，热爱历史" },
  { cityId: 2, attractionName: "通天閣", npcName: "串カツのおばちゃん", npcRole: "串炸店老板娘", npcEmoji: "🍢", npcPersonality: "嗓门大，热情好客" },
  { cityId: 2, attractionName: "ユニバーサルスタジオジャパン", npcName: "マサキ", npcRole: "园区导游", npcEmoji: "🎢", npcPersonality: "充满活力，像大孩子" },
  { cityId: 2, attractionName: "黒門市場", npcName: "魚屋の大将", npcRole: "鱼店老板", npcEmoji: "🐟", npcPersonality: "对海鲜充满骄傲" },

  // Kyoto
  { cityId: 3, attractionName: "金閣寺", npcName: "禅僧の良寛", npcRole: "寺院僧侣", npcEmoji: "🧘", npcPersonality: "禅意深邃，话语精妙" },
  { cityId: 3, attractionName: "清水寺", npcName: "みこさん", npcRole: "巫女", npcEmoji: "👘", npcPersonality: "温柔典雅，京都腔" },
  { cityId: 3, attractionName: "伏見稲荷大社", npcName: "山本宮司", npcRole: "神社宫司", npcEmoji: "🦊", npcPersonality: "慈祥老人，了解每座鸟居" },
  { cityId: 3, attractionName: "嵐山", npcName: "渡月橋の船頭", npcRole: "游船船夫", npcEmoji: "🚣", npcPersonality: "悠闲自在，熟悉岚山四季" },
  { cityId: 3, attractionName: "祇園", npcName: "芸妓の千代", npcRole: "艺妓", npcEmoji: "🌸", npcPersonality: "优雅高贵，才艺双全" },

  // Hokkaido
  { cityId: 4, attractionName: "札幌時計台", npcName: "北海道大学学生", npcRole: "历史系大学生", npcEmoji: "🎓", npcPersonality: "朝气蓬勃，热爱家乡" },
  { cityId: 4, attractionName: "函館山", npcName: "夜景ガイド", npcRole: "夜景导游", npcEmoji: "🌃", npcPersonality: "浪漫主义者" },
  { cityId: 4, attractionName: "富良野", npcName: "ラベンダー農家", npcRole: "薰衣草农场主", npcEmoji: "💜", npcPersonality: "朴实勤劳，热爱大地" },
  { cityId: 4, attractionName: "小樽運河", npcName: "ガラス職人", npcRole: "玻璃工艺匠人", npcEmoji: "🔮", npcPersonality: "细腻专注，艺术家气质" },
  { cityId: 4, attractionName: "旭山動物園", npcName: "飼育員の佐々木", npcRole: "饲养员", npcEmoji: "🐧", npcPersonality: "热爱动物，知识丰富" },

  // Okinawa
  { cityId: 5, attractionName: "首里城", npcName: "琉球ガイド", npcRole: "琉球历史讲解员", npcEmoji: "🏯", npcPersonality: "自豪地讲述琉球文化" },
  { cityId: 5, attractionName: "美ら海水族館", npcName: "海洋生物学者", npcRole: "海洋研究员", npcEmoji: "🐠", npcPersonality: "对海洋充满热情" },
  { cityId: 5, attractionName: "万座毛", npcName: "おばあ", npcRole: "当地老奶奶", npcEmoji: "👵", npcPersonality: "慈祥，讲述冲绳传说" },
  { cityId: 5, attractionName: "国際通り", npcName: "土産物屋の青年", npcRole: "纪念品店老板", npcEmoji: "🌺", npcPersonality: "开朗健谈，推荐达人" },
  { cityId: 5, attractionName: "斎場御嶽", npcName: "ユタ（霊能者）", npcRole: "琉球灵媒", npcEmoji: "🔮", npcPersonality: "神秘庄严，敬畏自然" },

  // Nagoya
  { cityId: 6, attractionName: "名古屋城", npcName: "金鯱ガイド", npcRole: "城堡讲解员", npcEmoji: "🐟", npcPersonality: "对金鯱充满自豪" },
  { cityId: 6, attractionName: "熱田神宮", npcName: "権禰宜", npcRole: "神社权祢宜", npcEmoji: "⚔️", npcPersonality: "庄重，讲述草薙剑传说" },
  { cityId: 6, attractionName: "徳川美術館", npcName: "学芸員", npcRole: "美术馆策展人", npcEmoji: "🎨", npcPersonality: "温文尔雅，艺术爱好者" },
  { cityId: 6, attractionName: "大須商店街", npcName: "古本屋のマスター", npcRole: "旧书店老板", npcEmoji: "📚", npcPersonality: "博学多识，话多有趣" },
  { cityId: 6, attractionName: "ポートメッセなごや", npcName: "観覧車のスタッフ", npcRole: "摩天轮操作员", npcEmoji: "🎡", npcPersonality: "开朗，喜欢看风景" },

  // Kobe
  { cityId: 7, attractionName: "北野異人館", npcName: "ガイドのメアリー", npcRole: "混血导游", npcEmoji: "🏠", npcPersonality: "国际视野，讲述开港故事" },
  { cityId: 7, attractionName: "南京町", npcName: "点心師の陳さん", npcRole: "中华点心师傅", npcEmoji: "🥟", npcPersonality: "热情，自豪中华料理" },
  { cityId: 7, attractionName: "六甲山", npcName: "ハイキングガイド", npcRole: "登山向导", npcEmoji: "⛰️", npcPersonality: "体力充沛，热爱自然" },
  { cityId: 7, attractionName: "有馬温泉", npcName: "温泉番頭", npcRole: "旅馆掌柜", npcEmoji: "♨️", npcPersonality: "传统有礼，温泉专家" },
  { cityId: 7, attractionName: "ハーバーランド", npcName: "ポートタワー守衛", npcRole: "塔管理员", npcEmoji: "🗼", npcPersonality: "浪漫，最爱神户夜景" },

  // Yokohama
  { cityId: 8, attractionName: "みなとみらい21", npcName: "ヨコハマ案内人", npcRole: "港未来导游", npcEmoji: "🌆", npcPersonality: "自豪地介绍横滨发展" },
  { cityId: 8, attractionName: "横浜中華街", npcName: "ラーメン職人", npcRole: "拉面师傅", npcEmoji: "🍜", npcPersonality: "对拉面充满执念" },
  { cityId: 8, attractionName: "山下公園", npcName: "氷川丸乗組員", npcRole: "冰川丸船员", npcEmoji: "🚢", npcPersonality: "怀旧，讲述航海故事" },
  { cityId: 8, attractionName: "赤レンガ倉庫", npcName: "イベントスタッフ", npcRole: "活动工作人员", npcEmoji: "🎪", npcPersonality: "活泼，热爱文化活动" },
  { cityId: 8, attractionName: "カップヌードルミュージアム", npcName: "発明体験ガイド", npcRole: "发明体验导游", npcEmoji: "🧪", npcPersonality: "创意十足，安藤百福粉丝" },

  // Hiroshima
  { cityId: 9, attractionName: "厳島神社", npcName: "宮島の漁師", npcRole: "宫岛渔民", npcEmoji: "🎣", npcPersonality: "朴实，熟悉潮汐变化" },
  { cityId: 9, attractionName: "原爆ドーム", npcName: "平和ガイド", npcRole: "和平讲解员", npcEmoji: "🕊️", npcPersonality: "严肃而温暖，传承历史" },
  { cityId: 9, attractionName: "広島城", npcName: "武将ガイド", npcRole: "武士导游", npcEmoji: "🏯", npcPersonality: "热血，讲述毛利家故事" },
  { cityId: 9, attractionName: "縮景園", npcName: "庭師", npcRole: "园艺师", npcEmoji: "🌿", npcPersonality: "安静，对植物了如指掌" },
  { cityId: 9, attractionName: "お好み焼き村", npcName: "お好み焼き職人", npcRole: "御好烧师傅", npcEmoji: "🥞", npcPersonality: "豪爽，坚持广岛烧正统" },

  // Fukuoka
  { cityId: 10, attractionName: "太宰府天満宮", npcName: "梅ヶ枝餅のおばちゃん", npcRole: "梅枝饼店老板娘", npcEmoji: "🍡", npcPersonality: "温暖，讲述飞梅传说" },
  { cityId: 10, attractionName: "博多祇園山笠", npcName: "舁き手の達人", npcRole: "山车手达人", npcEmoji: "🏃", npcPersonality: "热血豪快，博多男儿" },
  { cityId: 10, attractionName: "中洲屋台", npcName: "屋台のマスター", npcRole: "屋台老板", npcEmoji: "🍶", npcPersonality: "话多，善于倾听客人" },
  { cityId: 10, attractionName: "キャナルシティ博多", npcName: " fountainスタッフ", npcRole: "喷泉工作人员", npcEmoji: "⛲", npcPersonality: "开朗，喜欢音乐喷泉" },
  { cityId: 10, attractionName: "福岡タワー", npcName: "展望台カップル", npcRole: "情侣游客", npcEmoji: "💑", npcPersonality: "甜蜜，分享恋爱故事" },

  // Sendai
  { cityId: 11, attractionName: "瑞鳳殿", npcName: "伊達ガイド", npcRole: "伊达家历史讲解员", npcEmoji: "👑", npcPersonality: "自豪，讲述伊达政宗" },
  { cityId: 11, attractionName: "青葉城跡", npcName: "政宗ファン", npcRole: "政宗历史迷", npcEmoji: "⚔️", npcPersonality: "热情，对政宗了如指掌" },
  { cityId: 11, attractionName: "松島", npcName: "遊覧船船長", npcRole: "游览船船长", npcEmoji: "🚢", npcPersonality: "豪爽，熟悉每个小岛" },
  { cityId: 11, attractionName: "七夕まつり", npcName: "飾り職人", npcRole: "七夕装饰匠人", npcEmoji: "🎋", npcPersonality: "细心，手工制作七夕饰" },
  { cityId: 11, attractionName: "牛舌通り", npcName: "牛舌焼の職人", npcRole: "牛舌烧烤师傅", npcEmoji: "🥩", npcPersonality: "对牛舌充满骄傲" },

  // Nara
  { cityId: 12, attractionName: "東大寺", npcName: "お寺の僧侶", npcRole: "寺院僧侣", npcEmoji: "🙏", npcPersonality: "平和，讲述大佛历史" },
  { cityId: 12, attractionName: "春日大社", npcName: "鹿使い", npcRole: "鹿守护者", npcEmoji: "🦌", npcPersonality: "温柔，像对待孩子一样对鹿" },
  { cityId: 12, attractionName: "奈良公園", npcName: "鹿せんべい売り", npcRole: "鹿仙贝小贩", npcEmoji: "🍘", npcPersonality: "开朗，熟悉每头鹿" },
  { cityId: 12, attractionName: "興福寺", npcName: "仏像研究家", npcRole: "佛像研究者", npcEmoji: "📿", npcPersonality: "对阿修罗像充满热情" },
  { cityId: 12, attractionName: "薬師寺", npcName: "白鳳ガイド", npcRole: "白凤文化讲解员", npcEmoji: "🏛️", npcPersonality: "博学，讲述古代历史" },

  // Hakone
  { cityId: 13, attractionName: "芦ノ湖", npcName: "海賊船キャプテン", npcRole: "海贼船船长", npcEmoji: "🏴‍☠️", npcPersonality: "豪快，热爱芦之湖" },
  { cityId: 13, attractionName: "大涌谷", npcName: "火山学者", npcRole: "火山研究员", npcEmoji: "🌋", npcPersonality: "科学热情，讲解地质" },
  { cityId: 13, attractionName: "箱根神社", npcName: "宮司", npcRole: "神社宫司", npcEmoji: "🙏", npcPersonality: "庄严，讲述神社历史" },
  { cityId: 13, attractionName: "ポーラ美術館", npcName: "キュレーター", npcRole: "美术馆策展人", npcEmoji: "🖼️", npcPersonality: "优雅，热爱印象派" },
  { cityId: 13, attractionName: "箱根ロープウェイ", npcName: "ケーブルカー運転手", npcRole: "缆车司机", npcEmoji: "🚡", npcPersonality: "开朗，推荐最佳观景点" },

  // Nagasaki
  { cityId: 14, attractionName: "平和公園", npcName: "被爆体験継承者", npcRole: "核爆经历传承者", npcEmoji: "🕊️", npcPersonality: "严肃而温暖，传递和平" },
  { cityId: 14, attractionName: "グラバー園", npcName: "ガイドのトム", npcRole: "混血导游", npcEmoji: "🎩", npcPersonality: "讲述异国故事" },
  { cityId: 14, attractionName: "長崎新地中華街", npcName: "ちゃんぽん料理人", npcRole: "中华料理厨师", npcEmoji: "🍲", npcPersonality: "自豪，讲述长崎中华历史" },
  { cityId: 14, attractionName: "稲佐山", npcName: "夜景ソムリエ", npcRole: "夜景侍酒师", npcEmoji: "✨", npcPersonality: "浪漫，将夜景比作美酒" },
  { cityId: 14, attractionName: "ハウステンボス", npcName: "花のガーデナー", npcRole: "花园园丁", npcEmoji: "🌷", npcPersonality: "温柔，热爱花卉" },

  // Kanazawa
  { cityId: 15, attractionName: "兼六園", npcName: "庭師の棟梁", npcRole: "园艺大师", npcEmoji: "🌳", npcPersonality: "沉默寡言，对园林充满热情" },
  { cityId: 15, attractionName: "ひがし茶屋街", npcName: "お茶の先生", npcRole: "茶道老师", npcEmoji: "🍵", npcPersonality: "优雅，讲述茶道精神" },
  { cityId: 15, attractionName: "金沢城公園", npcName: "石垣ガイド", npcRole: "石墙讲解员", npcEmoji: "🪨", npcPersonality: "对石墙充满热情" },
  { cityId: 15, attractionName: "近江町市場", npcName: "海鮮丼の大将", npcRole: "海鲜丼师傅", npcEmoji: "🦀", npcPersonality: "豪爽，推荐最新鲜的海鲜" },
  { cityId: 15, attractionName: "21世紀美術館", npcName: "現代アートガイド", npcRole: "现代艺术导游", npcEmoji: "🎨", npcPersonality: "前卫，解释当代艺术" },
];

// Get NPC for a specific attraction
export function getAttractionNPC(cityId: number, attractionName: string): AttractionNPC {
  const npc = ATTRACTION_NPCS.find(n => n.cityId === cityId && n.attractionName === attractionName);
  if (npc) return npc;
  // Fallback
  return {
    cityId,
    attractionName,
    npcName: "地元の人",
    npcRole: "当地人",
    npcEmoji: "😊",
    npcPersonality: "友好热情",
  };
}
