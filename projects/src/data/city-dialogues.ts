// NPC Dialogue Data for City Exploration
// 5-6 rounds of dialogue per theme, integrated with fixed NPCs

import { Attraction } from "./city-data";
import { getAttractionNPC, AttractionNPC } from "./city-npcs";

export interface DialogueOption {
  text: string;
  translation: string;
  response: string;
  responseTranslation: string;
  isCorrect?: boolean;
  wordLearned?: { word: string; reading: string; meaning: string };
}

export interface DialogueNode {
  npcText: string;
  npcTranslation: string;
  options: DialogueOption[];
}

export interface LocationDialogue {
  cityId: number;
  locationName: string;
  npcName: string;
  npcRole: string;
  npcEmoji: string;
  dialogues: DialogueNode[];
  rewardCoins: number;
  rewardExp: number;
}

// Theme-based dialogue templates with 5-6 rounds
const themeTemplates: Record<string, DialogueNode[]> = {
  "歴史・文化": [
    {
      npcText: "ようこそ！この場所は長い歴史を持っています。何かご質問はありますか？",
      npcTranslation: "欢迎！这个地方有着悠久的历史。有什么想问的吗？",
      options: [
        { text: "いつ建てられましたか？", translation: "是什么时候建造的？", response: "とても古い建物ですよ。百年以上前のものです。", responseTranslation: "这是很古老的建筑哦。是100多年前的东西。" },
        { text: "歴史について教えてください。", translation: "请告诉我关于历史。", response: "この場所は戦国時代から存在しています。", responseTranslation: "这个地方从战国时代就存在了。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
      ],
    },
    {
      npcText: "こちらの建築様式をご覧ください。当時の技術の高さがわかります。",
      npcTranslation: "请看看这个建筑样式。可以看出当时的技术水平很高。",
      options: [
        { text: "素晴らしい技術ですね！", translation: "真是了不起的技术！", response: "ええ、昔の大工さんは本当に優秀でした。", responseTranslation: "是的，以前的木匠真的非常优秀。" },
        { text: "どうやって建てたのですか？", translation: "是怎么建造的呢？", response: "釘を一本も使わずに建てられています。", responseTranslation: "没有使用一根钉子就建成了。", wordLearned: { word: "建築", reading: "けんちく", meaning: "建筑" } },
      ],
    },
    {
      npcText: "ここでは毎年お祭りが行われます。とても賑やかですよ。",
      npcTranslation: "这里每年都会举行祭典。非常热闹哦。",
      options: [
        { text: "どんなお祭りですか？", translation: "是什么样的祭典？", response: "神輿や山車が町を練り歩きます。", responseTranslation: "神轿和花车会在街上巡游。", wordLearned: { word: "お祭り", reading: "おまつり", meaning: "祭典" } },
        { text: "見てみたいです！", translation: "想看看！", response: "ぜひ来年来てください。最高ですよ！", responseTranslation: "请一定明年再来。最棒了！" },
      ],
    },
    {
      npcText: "この辺りには美味しいお店がたくさんありますよ。",
      npcTranslation: "这附近有很多好吃的店哦。",
      options: [
        { text: "おすすめは何ですか？", translation: "推荐什么？", response: "この地域の伝統料理がおすすめです。", responseTranslation: "推荐这个地区的传统料理。" },
        { text: "どこで食べられますか？", translation: "在哪里能吃到？", response: "あそこの角を曲がったところにあります。", responseTranslation: "在那个拐角那边。", wordLearned: { word: "伝統", reading: "でんとう", meaning: "传统" } },
      ],
    },
    {
      npcText: "ここからの景色は最高ですよ。写真撮影もどうぞ。",
      npcTranslation: "这里的景色最棒了。请拍照留念。",
      options: [
        { text: "写真を撮ってください。", translation: "请帮我拍照。", response: "はい、いい写真が撮れますね！", responseTranslation: "好的，能拍出好照片呢！" },
        { text: "とても美しい景色ですね。", translation: "真是美丽的景色。", response: "ええ、四季折々の美しさがあります。", responseTranslation: "是的，有四季不同的美。", wordLearned: { word: "景色", reading: "けしき", meaning: "景色" } },
      ],
    },
    {
      npcText: "今日は来てくれてありがとうございます。また来てくださいね！",
      npcTranslation: "今天谢谢你过来。请再来哦！",
      options: [
        { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！楽しい一日でした。", responseTranslation: "不客气！是快乐的一天。" },
        { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！次は違う季節も良いですよ。", responseTranslation: "等你哦！下次不同的季节也很好哦。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } },
      ],
    },
  ],
  "都市": [
    {
      npcText: "ここは東京で一番忙しい場所です！",
      npcTranslation: "这里是东京最繁忙的地方！",
      options: [
        { text: "人がたくさんいますね。", translation: "人真多啊。", response: "ええ、毎日こんな感じです。", responseTranslation: "是的，每天都是这样。" },
        { text: "すごいエネルギーですね！", translation: "好厉害的能量！", response: "これが東京の力です！", responseTranslation: "这就是东京的力量！" },
      ],
    },
    {
      npcText: "この辺りはショッピングに最適ですよ。",
      npcTranslation: "这一带最适合购物了。",
      options: [
        { text: "どんなお店がありますか？", translation: "有什么样的店？", response: "ファッションからグルメまで何でも！", responseTranslation: "从时尚到美食什么都有！", wordLearned: { word: "買い物", reading: "かいもの", meaning: "购物" } },
        { text: "おすすめはどこですか？", translation: "推荐哪里？", response: "あのビルの屋上がおすすめです。", responseTranslation: "推荐那栋大楼的屋顶。" },
      ],
    },
    {
      npcText: "夜の景色は特にきれいですよ。",
      npcTranslation: "夜晚的景色特别漂亮哦。",
      options: [
        { text: "ネオンがきれいですね。", translation: "霓虹灯真漂亮。", response: "ええ、この街は夜が本番です。", responseTranslation: "是的，这条街夜晚才是正题。", wordLearned: { word: "夜", reading: "よる", meaning: "夜晚" } },
        { text: "どこから見るのがいいですか？", translation: "从哪里看最好？", response: "上の階のカフェからの眺めが最高！", responseTranslation: "从楼上咖啡厅的景色最棒！" },
      ],
    },
    {
      npcText: "このエリアは若者文化の中心地です。",
      npcTranslation: "这个区域是年轻人文化的中心。",
      options: [
        { text: "どんな文化がありますか？", translation: "有什么样的文化？", response: "ファッション、音楽、アートが全部ここに！", responseTranslation: "时尚、音乐、艺术全都在这里！", wordLearned: { word: "文化", reading: "ぶんか", meaning: "文化" } },
        { text: "面白い場所ですね！", translation: "有趣的地方呢！", response: "ええ、毎日新しい何かが生まれます。", responseTranslation: "是的，每天都在产生新事物。" },
      ],
    },
    {
      npcText: "近くのコンビニを知っていますか？",
      npcTranslation: "你知道附近的便利店吗？",
      options: [
        { text: "いいえ、知りません。", translation: "不，不知道。", response: "あそこにありますよ。何でも買えます。", responseTranslation: "在那里哦。什么都能买到。", wordLearned: { word: "便利店", reading: "コンビニ", meaning: "便利店" } },
        { text: "はい、見えました。", translation: "是的，看到了。", response: "よかったです！お弁当も美味しいですよ。", responseTranslation: "太好了！便当也很好吃哦。" },
      ],
    },
    {
      npcText: "東京は本当に面白い街ですね。また来てください！",
      npcTranslation: "东京真的是个有趣的城市呢。请再来！",
      options: [
        { text: "東京が大好きになりました！", translation: "喜欢上东京了！", response: "うれしいです！東京はずっとあなたを待っています。", responseTranslation: "好高兴！东京一直在等你。" },
        { text: "また来ます！", translation: "会再来的！", response: "楽しみにしています！", responseTranslation: "期待着！", wordLearned: { word: "大好き", reading: "だいすき", meaning: "非常喜欢" } },
      ],
    },
  ],
  "神社": [
    {
      npcText: "神社へようこそ。お参りしますか？",
      npcTranslation: "欢迎来到神社。要参拜吗？",
      options: [
        { text: "はい、お参りしたいです。", translation: "是的，我想参拜。", response: "では、手を合わせてください。", responseTranslation: "那么，请合掌。", wordLearned: { word: "お参り", reading: "おまいり", meaning: "参拜" } },
        { text: "お守りを買いたいです。", translation: "我想买护身符。", response: "こちらにいろいろありますよ。", responseTranslation: "这里有各种各样的哦。", wordLearned: { word: "お守り", reading: "おまもり", meaning: "护身符" } },
      ],
    },
    {
      npcText: "この神社は千年の歴史があります。",
      npcTranslation: "这个神社有千年的历史。",
      options: [
        { text: "すごいですね！", translation: "好厉害！", response: "ええ、大切にされています。", responseTranslation: "是的，被珍视着。" },
        { text: "静かな場所ですね。", translation: "是个安静的地方呢。", response: "ええ、心が落ち着きます。", responseTranslation: "是的，让人心情平静。", wordLearned: { word: "静か", reading: "しずか", meaning: "安静的" } },
      ],
    },
    {
      npcText: "鳥居をくぐる前に、一礼してください。",
      npcTranslation: "穿过鸟居之前，请行一礼。",
      options: [
        { text: "わかりました。", translation: "明白了。", response: "ええ、良い心がけですね。", responseTranslation: "是的，很好的心态。" },
        { text: "鳥居には意味があるのですか？", translation: "鸟居有什么含义吗？", response: "神様の領域への入口です。", responseTranslation: "是进入神明领域的入口。", wordLearned: { word: "鳥居", reading: "とりい", meaning: "鸟居" } },
      ],
    },
    {
      npcText: "こちらの手水舎で手を清めてください。",
      npcTranslation: "请在这个手水舍净手。",
      options: [
        { text: "どうやるのですか？", translation: "怎么做呢？", response: "右手で柄杓を取り、水をかけてください。", responseTranslation: "用右手拿勺子，浇水。", wordLearned: { word: "清める", reading: "きよめる", meaning: "净化" } },
        { text: "きれいな水ですね。", translation: "干净的水呢。", response: "ええ、神聖な水です。", responseTranslation: "是的，是神圣的水。" },
      ],
    },
    {
      npcText: "絵馬に願い事を書いてみてください。",
      npcTranslation: "请在绘马上写下心愿。",
      options: [
        { text: "どんな願いでもいいですか？", translation: "什么愿望都可以吗？", response: "ええ、心を込めて書いてください。", responseTranslation: "是的，请用心写。", wordLearned: { word: "願い", reading: "ねがい", meaning: "心愿" } },
        { text: "ここにかけます。", translation: "挂在这里。", response: "きっと叶いますよ。", responseTranslation: "一定会实现的哦。" },
      ],
    },
    {
      npcText: "神様があなたを守ってくれます。お気をつけて。",
      npcTranslation: "神明会保佑你的。请路上小心。",
      options: [
        { text: "ありがとうございます。", translation: "谢谢。", response: "どういたしまして。またお越しください。", responseTranslation: "不客气。请再来。" },
        { text: "良い一日でした。", translation: "美好的一天。", response: "よかったです。神様に感謝しましょう。", responseTranslation: "太好了。感谢神明吧。", wordLearned: { word: "感謝", reading: "かんしゃ", meaning: "感谢" } },
      ],
    },
  ],
  "寺院": [
    {
      npcText: "お寺へようこそ。静かな時間をお過ごしください。",
      npcTranslation: "欢迎来到寺庙。请度过安静的时光。",
      options: [
        { text: "美しいお寺ですね。", translation: "美丽的寺庙呢。", response: "ありがとうございます。大切に守られています。", responseTranslation: "谢谢。被精心守护着。" },
        { text: "お経を聞きたいです。", translation: "我想听经文。", response: "では、一緒に読みましょう。", responseTranslation: "那么，一起读吧。", wordLearned: { word: "お経", reading: "おきょう", meaning: "经文" } },
      ],
    },
    {
      npcText: "庭園もご覧になりますか？",
      npcTranslation: "您也要看庭园吗？",
      options: [
        { text: "はい、見たいです。", translation: "是的，想看。", response: "とてもきれいですよ。", responseTranslation: "非常漂亮哦。", wordLearned: { word: "庭園", reading: "ていえん", meaning: "庭园" } },
        { text: "時間がかかりますか？", translation: "需要花时间吗？", response: "いいえ、すぐ見られます。", responseTranslation: "不，马上就能看完。" },
      ],
    },
    {
      npcText: "このお寺には貴重な仏像があります。",
      npcTranslation: "这个寺庙有珍贵的佛像。",
      options: [
        { text: "見てもいいですか？", translation: "可以看看吗？", response: "はい、どうぞ。心を込めてご覧ください。", responseTranslation: "好的，请看。请用心观赏。", wordLearned: { word: "仏像", reading: "ぶつぞう", meaning: "佛像" } },
        { text: "何時代のものですか？", translation: "是什么时代的？", response: "数百年前のものです。", responseTranslation: "是几百年前的东西。" },
      ],
    },
    {
      npcText: "座禅を体験してみませんか？",
      npcTranslation: "要体验坐禅吗？",
      options: [
        { text: "やってみたいです。", translation: "想试试。", response: "では、まず呼吸を整えてください。", responseTranslation: "那么，请先调整呼吸。", wordLearned: { word: "座禅", reading: "ざぜん", meaning: "坐禅" } },
        { text: "難しそうです。", translation: "好像很难。", response: "大丈夫です。まずはやってみましょう。", responseTranslation: "没关系。先试试看吧。" },
      ],
    },
    {
      npcText: "お茶をどうぞ。抹茶です。",
      npcTranslation: "请喝茶。是抹茶。",
      options: [
        { text: "ありがとうございます。", translation: "谢谢。", response: "美味しいでしょう？丁寧に点てました。", responseTranslation: "好吃吧？用心点的。", wordLearned: { word: "抹茶", reading: "まっちゃ", meaning: "抹茶" } },
        { text: "とても美味しいです！", translation: "非常好吃！", response: "よかったです。お代わりもどうぞ。", responseTranslation: "太好了。请再来一杯。" },
      ],
    },
    {
      npcText: "またお越しください。ごきげんよう。",
      npcTranslation: "请再来。祝您安好。",
      options: [
        { text: "ありがとうございました。", translation: "谢谢。", response: "どういたしまして。心が落ち着きましたか？", responseTranslation: "不客气。心情平静了吗？" },
        { text: "とても良い経験でした。", translation: "很好的体验。", response: "よかったです。またいつでもどうぞ。", responseTranslation: "太好了。随时欢迎。", wordLearned: { word: "経験", reading: "けいけん", meaning: "经验" } },
      ],
    },
  ],
  "グルメ": [
    {
      npcText: "いらっしゃいませ！何にしますか？",
      npcTranslation: "欢迎光临！要点什么？",
      options: [
        { text: "おすすめは何ですか？", translation: "推荐是什么？", response: "今日の一番人気はこれですよ！", responseTranslation: "今天最受欢迎的是这个！", wordLearned: { word: "おすすめ", reading: "おすすめ", meaning: "推荐" } },
        { text: "これをください。", translation: "请给我这个。", response: "かしこまりました！少々お待ちください。", responseTranslation: "明白了！请稍等。" },
      ],
    },
    {
      npcText: "この料理は地元の食材を使っています。",
      npcTranslation: "这道菜使用了当地的食材。",
      options: [
        { text: "新鮮ですね！", translation: "很新鲜呢！", response: "ええ、今朝穫れたばかりです。", responseTranslation: "是的，是今早刚收获的。", wordLearned: { word: "新鮮", reading: "しんせん", meaning: "新鲜" } },
        { text: "どんな味ですか？", translation: "什么味道？", response: "シンプルだけど深い味です。", responseTranslation: "简单但有深度的味道。" },
      ],
    },
    {
      npcText: "作り方は伝統的な方法です。",
      npcTranslation: "做法是传统方法。",
      options: [
        { text: "見てもいいですか？", translation: "可以看看吗？", response: "はい、どうぞ。見て学んでください。", responseTranslation: "好的，请看。看着学吧。", wordLearned: { word: "伝統", reading: "でんとう", meaning: "传统" } },
        { text: "難しそうですね。", translation: "好像很难。", response: "慣れれば簡単ですよ。", responseTranslation: "习惯了就简单了。" },
      ],
    },
    {
      npcText: "おいしいでしょう？",
      npcTranslation: "好吃吧？",
      options: [
        { text: "とてもおいしいです！", translation: "非常好吃！", response: "ありがとうございます！", responseTranslation: "谢谢！" },
        { text: "おかわりをください。", translation: "请给我再来一份。", response: "はい、どうぞ！", responseTranslation: "好的，请！", wordLearned: { word: "おかわり", reading: "おかわり", meaning: "再来一份" } },
      ],
    },
    {
      npcText: "デザートはいかがですか？",
      npcTranslation: "要甜点吗？",
      options: [
        { text: "何がありますか？", translation: "有什么？", response: "季節のフルーツを使った甜品です。", responseTranslation: "是用当季水果做的甜品。", wordLearned: { word: "季節", reading: "きせつ", meaning: "季节" } },
        { text: "お願いします！", translation: "拜托了！", response: "はい、すぐ持ってきます！", responseTranslation: "好的，马上拿来！" },
      ],
    },
    {
      npcText: "ごちそうさまでした！また来てくださいね。",
      npcTranslation: "感谢用餐！请再来哦。",
      options: [
        { text: "ごちそうさまでした！", translation: "感谢用餐！", response: "またお待ちしています！", responseTranslation: "再等你哦！" },
        { text: "また来ます！", translation: "会再来的！", response: "新しいメニューも用意しておきます！", responseTranslation: "会准备新菜单的！", wordLearned: { word: "メニュー", reading: "メニュー", meaning: "菜单" } },
      ],
    },
  ],
  "自然": [
    {
      npcText: "ここは自然が豊かな場所ですよ。",
      npcTranslation: "这里是自然丰富的地方哦。",
      options: [
        { text: "きれいな景色ですね。", translation: "美丽的景色呢。", response: "ええ、四季折々の美しさがあります。", responseTranslation: "是的，有四季不同的美。", wordLearned: { word: "景色", reading: "けしき", meaning: "景色" } },
        { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろんです！いい写真が撮れますよ。", responseTranslation: "当然可以！能拍出好照片哦。" },
      ],
    },
    {
      npcText: "散策しましょうか？",
      npcTranslation: "要散步吗？",
      options: [
        { text: "はい、一緒に歩きましょう。", translation: "好的，一起走吧。", response: "いいですね！行きましょう。", responseTranslation: "好啊！走吧。", wordLearned: { word: "散策", reading: "さんさく", meaning: "散步" } },
        { text: "どのくらいかかりますか？", translation: "需要多长时间？", response: "約30分です。", responseTranslation: "大约30分钟。" },
      ],
    },
    {
      npcText: "この植物を見てください。珍しい種類ですよ。",
      npcTranslation: "请看这个植物。是稀有的种类哦。",
      options: [
        { text: "何という名前ですか？", translation: "叫什么名字？", response: "この地方にしか咲かない花です。", responseTranslation: "是只在这个地方开的花。", wordLearned: { word: "植物", reading: "しょくぶつ", meaning: "植物" } },
        { text: "きれいな花ですね。", translation: "漂亮的花呢。", response: "ええ、季節になると一面に咲きます。", responseTranslation: "是的，到季节就会开满一片。" },
      ],
    },
    {
      npcText: "鳥の声が聞こえますか？",
      npcTranslation: "能听到鸟叫声吗？",
      options: [
        { text: "はい、きれいな声ですね。", translation: "是的，声音真好听。", response: "この地方特有の鳥ですよ。", responseTranslation: "是这个地区特有的鸟哦。", wordLearned: { word: "鳥", reading: "とり", meaning: "鸟" } },
        { text: "どんな鳥ですか？", translation: "是什么样的鸟？", response: "珍しい種類の鳥です。運が良いと見られます。", responseTranslation: "是稀有的鸟。运气好能看到。" },
      ],
    },
    {
      npcText: "ここでピクニックをする人もいますよ。",
      npcTranslation: "也有人在这里野餐哦。",
      options: [
        { text: "気持ちよさそうですね。", translation: "好像很舒服。", response: "ええ、天気のいい日は最高です。", responseTranslation: "是的，天气好的时候最棒了。" },
        { text: "どこがおすすめですか？", translation: "推荐哪里？", response: "あの木の下が日陰でいいですよ。", responseTranslation: "那棵树下面有阴凉很好。", wordLearned: { word: "おすすめ", reading: "おすすめ", meaning: "推荐" } },
      ],
    },
    {
      npcText: "自然は素晴らしいですね。また来てください。",
      npcTranslation: "大自然真棒呢。请再来。",
      options: [
        { text: "リフレッシュできました。", translation: "refresh了。", response: "よかったです。自然は心を癒してくれます。", responseTranslation: "太好了。大自然能治愈心灵。", wordLearned: { word: "自然", reading: "しぜん", meaning: "自然" } },
        { text: "また来たいです。", translation: "想再来。", response: "季節が変わるとまた違う景色ですよ。", responseTranslation: "季节不同景色也不同哦。" },
      ],
    },
  ],
  "ランドマーク": [
    {
      npcText: "ようこそ！このタワーは有名ですよ。",
      npcTranslation: "欢迎！这个塔很有名哦。",
      options: [
        { text: "上まで行けますか？", translation: "能到上面去吗？", response: "はい、エレベーターで上がれます。", responseTranslation: "是的，可以坐电梯上去。", wordLearned: { word: "エレベーター", reading: "エレベーター", meaning: "电梯" } },
        { text: "入場料はいくらですか？", translation: "门票多少钱？", response: "千円です。", responseTranslation: "1000日元。", wordLearned: { word: "入場料", reading: "にゅうじょうりょう", meaning: "门票" } },
      ],
    },
    {
      npcText: "夜景は最高ですよ！",
      npcTranslation: "夜景最棒了！",
      options: [
        { text: "夜に来たいです。", translation: "想晚上来。", response: "ええ、とてもきれいです。", responseTranslation: "是的，非常漂亮。" },
        { text: "写真スポットはどこですか？", translation: "拍照地点在哪里？", response: "あちらがおすすめです。", responseTranslation: "那边推荐。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } },
      ],
    },
    {
      npcText: "この建物は歴史的に重要な場所です。",
      npcTranslation: "这个建筑在历史上是重要的地方。",
      options: [
        { text: "いつ建てられましたか？", translation: "什么时候建的？", response: "数十年前に建てられました。", responseTranslation: "是几十年前建的。" },
        { text: "どんな歴史がありますか？", translation: "有什么历史？", response: "この街の発展を見守ってきました。", responseTranslation: "一直守护着这条街的发展。", wordLearned: { word: "発展", reading: "はってん", meaning: "发展" } },
      ],
    },
    {
      npcText: "展望台からの景色は絶景です。",
      npcTranslation: "展望台的景色是绝景。",
      options: [
        { text: "遠くまで見えますか？", translation: "能看到远处吗？", response: "天気が良ければ富士山も見えます。", responseTranslation: "天气好的话能看到富士山。" },
        { text: "どの方向がいいですか？", translation: "哪个方向好？", response: "全方向きれいですが、東が特におすすめです。", responseTranslation: "所有方向都漂亮，但特别推荐东边。", wordLearned: { word: "展望", reading: "てんぼう", meaning: "展望" } },
      ],
    },
    {
      npcText: "お土産ショップもありますよ。",
      npcTranslation: "也有纪念品商店哦。",
      options: [
        { text: "どんなお土産がありますか？", translation: "有什么纪念品？", response: "ここの限定グッズが人気です。", responseTranslation: "这里的限定商品很受欢迎。", wordLearned: { word: "お土産", reading: "おみやげ", meaning: "纪念品" } },
        { text: "見てみます。", translation: "去看看。", response: "いいものが見つかりますように！", responseTranslation: "希望能找到好东西！" },
      ],
    },
    {
      npcText: "良い思い出になりましたか？",
      npcTranslation: "成为好的回忆了吗？",
      options: [
        { text: "はい、素晴らしい体験でした！", translation: "是的，很棒的体验！", response: "よかったです！また来てください。", responseTranslation: "太好了！请再来。" },
        { text: "忘れられない思い出です。", translation: "是难忘的回忆。", response: "ありがとうございます。それが一番うれしいです。", responseTranslation: "谢谢。这是最高兴的事。", wordLearned: { word: "思い出", reading: "おもいで", meaning: "回忆" } },
      ],
    },
  ],
  "エンタメ": [
    {
      npcText: "ようこそ！楽しい一日にしましょう！",
      npcTranslation: "欢迎！让我们度过快乐的一天！",
      options: [
        { text: "何から始めればいいですか？", translation: "从什么开始好？", response: "まずマップをチェックしましょう！", responseTranslation: "先检查地图吧！" },
        { text: "わくわくします！", translation: "好兴奋！", response: "ええ、最高の一日になりますよ！", responseTranslation: "是的，会成为最棒的一天！", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } },
      ],
    },
    {
      npcText: "このアトラクションは人気があります。",
      npcTranslation: "这个游乐设施很受欢迎。",
      options: [
        { text: "どのくらい待ちますか？", translation: "要等多久？", response: "今は約30分です。", responseTranslation: "现在大约30分钟。" },
        { text: "怖くないですか？", translation: "不可怕吗？", response: "少し怖いですが、最高に楽しいです！", responseTranslation: "有点可怕但最快乐！", wordLearned: { word: "怖い", reading: "こわい", meaning: "可怕的" } },
      ],
    },
    {
      npcText: "パレードの時間ですよ！",
      npcTranslation: "游行时间到了！",
      options: [
        { text: "どこで見ればいいですか？", translation: "在哪里看？", response: "あそこがいい位置ですよ。", responseTranslation: "那里是好位置。" },
        { text: "楽しみにしていました！", translation: "一直期待着！", response: "すごいですよ。見ててください！", responseTranslation: "很厉害哦。请看吧！", wordLearned: { word: "楽しみ", reading: "たのしみ", meaning: "期待" } },
      ],
    },
    {
      npcText: "キャラクターに会えましたか？",
      npcTranslation: "见到角色了吗？",
      options: [
        { text: "はい、写真を撮りました！", translation: "是的，拍了照！", response: "いい記念になりますね。", responseTranslation: "会成为好的纪念呢。" },
        { text: "どこにいますか？", translation: "在哪里？", response: "あちらの広場にいますよ。", responseTranslation: "在那边的广场。" },
      ],
    },
    {
      npcText: "ショーはいかがでしたか？",
      npcTranslation: "表演怎么样？",
      options: [
        { text: "とても素晴らしかったです！", translation: "非常精彩！", response: "ありがとうございます！", responseTranslation: "谢谢！" },
        { text: "また見たいです。", translation: "想再看。", response: "毎日やっていますので、またどうぞ！", responseTranslation: "每天都有，请再来！", wordLearned: { word: "ショー", reading: "ショー", meaning: "表演" } },
      ],
    },
    {
      npcText: "楽しい一日でしたか？また来てください！",
      npcTranslation: "快乐的一天吗？请再来！",
      options: [
        { text: "最高でした！", translation: "最棒了！", response: "よかったです！またお待ちしています！", responseTranslation: "太好了！再等你哦！" },
        { text: "忘れられない一日です。", translation: "是难忘的一天。", response: "それが一番！ありがとう！", responseTranslation: "那是最好的！谢谢！", wordLearned: { word: "忘れる", reading: "わすれる", meaning: "忘记" } },
      ],
    },
  ],
  "ポップカルチャー": [
    {
      npcText: "ようこそ！ここはオタクの聖地です！",
      npcTranslation: "欢迎！这里是御宅族的圣地！",
      options: [
        { text: "何がありますか？", translation: "有什么？", response: "アニメ、マンガ、ゲーム全部！", responseTranslation: "动漫、漫画、游戏全都有！", wordLearned: { word: "聖地", reading: "せいち", meaning: "圣地" } },
        { text: "すごいですね！", translation: "好厉害！", response: "ええ、世界中から人が来ます。", responseTranslation: "是的，世界各地的人都会来。" },
      ],
    },
    {
      npcText: "新しいアニメがたくさんありますよ。",
      npcTranslation: "有很多新动漫哦。",
      options: [
        { text: "おすすめはどれですか？", translation: "推荐哪个？", response: "今期の一番人気はこれです！", responseTranslation: "本季最受欢迎的是这个！" },
        { text: "見たことないけど...", translation: "虽然没看过...", response: "大丈夫！ここから始めましょう！", responseTranslation: "没关系！从这里开始吧！", wordLearned: { word: "人気", reading: "にんき", meaning: "人气" } },
      ],
    },
    {
      npcText: "フィギュアコレクションもあります。",
      npcTranslation: "也有手办收藏。",
      options: [
        { text: "見せてください！", translation: "请给我看！", response: "レアものもありますよ。", responseTranslation: "也有稀有品哦。", wordLearned: { word: "コレクション", reading: "コレクション", meaning: "收藏" } },
        { text: "いくらですか？", translation: "多少钱？", response: "ピンキリですが、いいものがあります。", responseTranslation: "价格不等，有好东西。" },
      ],
    },
    {
      npcText: "メイドカフェも体験できますよ。",
      npcTranslation: "也可以体验女仆咖啡厅哦。",
      options: [
        { text: "どんなところですか？", translation: "是什么样的地方？", response: "楽しい体験ができます！", responseTranslation: "可以体验快乐！" },
        { text: "行ってみたいです。", translation: "想去看看。", response: "あそこがおすすめですよ！", responseTranslation: "推荐那里！", wordLearned: { word: "体験", reading: "たいけん", meaning: "体验" } },
      ],
    },
    {
      npcText: "コスプレしている人もいますよ。",
      npcTranslation: "也有cosplay的人哦。",
      options: [
        { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "ええ、事前に聞いてください。", responseTranslation: "好的，请先问一下。" },
        { text: "面白いですね。", translation: "真有趣。", response: "ここは表現の自由があります。", responseTranslation: "这里有表现自由。", wordLearned: { word: "面白い", reading: "おもしろい", meaning: "有趣的" } },
      ],
    },
    {
      npcText: "また来てくださいね！新しい商品が入ります！",
      npcTranslation: "请再来！会有新商品进货！",
      options: [
        { text: "楽しみにしています！", translation: "期待着！", response: "ありがとう！また会おうね！", responseTranslation: "谢谢！再见！" },
        { text: "ここは最高です！", translation: "这里最棒了！", response: "ええ、オタク天国でしょう！", responseTranslation: "是的，是御宅族天堂吧！", wordLearned: { word: "天国", reading: "てんごく", meaning: "天堂" } },
      ],
    },
  ],
  "温泉": [
    {
      npcText: "ようこそ！温泉でゆっくりしてください。",
      npcTranslation: "欢迎！请在温泉好好放松。",
      options: [
        { text: "どんな泉質ですか？", translation: "什么泉质？", response: "肌に優しいお湯ですよ。", responseTranslation: "是对皮肤温和的泉水。", wordLearned: { word: "温泉", reading: "おんせん", meaning: "温泉" } },
        { text: "楽しみです。", translation: "很期待。", response: "いい湯加減ですよ。", responseTranslation: "水温很好哦。" },
      ],
    },
    {
      npcText: "この温泉の歴史は古いですよ。",
      npcTranslation: "这个温泉的历史很悠久。",
      options: [
        { text: "どのくらい古いですか？", translation: "有多古老？", response: "千年以上続いています。", responseTranslation: "持续了千年以上。" },
        { text: "有名な人が来たことはありますか？", translation: "有名的人来过吗？", response: "はい、多くの文人が訪れました。", responseTranslation: "是的，很多文人来过。", wordLearned: { word: "有名", reading: "ゆうめい", meaning: "有名" } },
      ],
    },
    {
      npcText: "露天風呂がおすすめですよ。",
      npcTranslation: "推荐露天浴池。",
      options: [
        { text: "景色がいいですか？", translation: "景色好吗？", response: "四季の景色が楽しめます。", responseTranslation: "可以享受四季的景色。" },
        { text: "いつ入るのがいいですか？", translation: "什么时候入浴好？", response: "夕暮れ時が最高です。", responseTranslation: "黄昏时分最棒。", wordLearned: { word: "露天風呂", reading: "ろてんぶろ", meaning: "露天浴池" } },
      ],
    },
    {
      npcText: "温泉の後は休憩が大切です。",
      npcTranslation: "温泉之后休息很重要。",
      options: [
        { text: "何を食べればいいですか？", translation: "吃什么好？", response: "温泉卵がおすすめですよ。", responseTranslation: "推荐温泉蛋。", wordLearned: { word: "休憩", reading: "きゅうけい", meaning: "休息" } },
        { text: "何を飲めばいいですか？", translation: "喝什么好？", response: "冷たい牛乳が最高です。", responseTranslation: "冰牛奶最棒了。" },
      ],
    },
    {
      npcText: "温泉は体にいいですよ。",
      npcTranslation: "温泉对身体好哦。",
      options: [
        { text: "どんな効果がありますか？", translation: "有什么效果？", response: "疲れが取れて、肌もきれいになります。", responseTranslation: "能消除疲劳，皮肤也会变好。" },
        { text: "毎日入りたくなります。", translation: "想每天泡。", response: "ええ、温泉中毒になりますよ。", responseTranslation: "是的，会上瘾温泉的。", wordLearned: { word: "効果", reading: "こうか", meaning: "效果" } },
      ],
    },
    {
      npcText: "ゆっくり休んで、またお越しください。",
      npcTranslation: "好好休息，请再来。",
      options: [
        { text: "リフレッシュできました。", translation: "refresh了。", response: "よかったです。お肌がつるつるですね。", responseTranslation: "太好了。皮肤变得光滑了呢。" },
        { text: "また来たいです。", translation: "想再来。", response: "お待ちしています。次は違うお湯もどうぞ。", responseTranslation: "等你。下次请试试不同的泉水。", wordLearned: { word: "リフレッシュ", reading: "リフレッシュ", meaning: "refresh" } },
      ],
    },
  ],
  "デフォルト": [
    {
      npcText: "こんにちは！観光ですか？",
      npcTranslation: "你好！是来旅游的吗？",
      options: [
        { text: "はい、旅行です。", translation: "是的，是旅行。", response: "楽しんでくださいね！", responseTranslation: "请玩得开心！", wordLearned: { word: "旅行", reading: "りょこう", meaning: "旅行" } },
        { text: "おすすめはありますか？", translation: "有什么推荐吗？", response: "この辺りの食べ物がおいしいですよ。", responseTranslation: "这附近的食物很好吃哦。" },
      ],
    },
    {
      npcText: "この場所は地元の人に愛されています。",
      npcTranslation: "这个地方被当地人喜爱。",
      options: [
        { text: "なぜ人気があるのですか？", translation: "为什么受欢迎？", response: "歴史と自然が調和しているからです。", responseTranslation: "因为历史与自然和谐共存。" },
        { text: "私も好きになりました。", translation: "我也喜欢上了。", response: "よかったです！", responseTranslation: "太好了！", wordLearned: { word: "地元", reading: "じもと", meaning: "当地" } },
      ],
    },
    {
      npcText: "写真スポットがたくさんありますよ。",
      npcTranslation: "有很多拍照地点哦。",
      options: [
        { text: "どこがおすすめですか？", translation: "推荐哪里？", response: "あちらの眺めが最高ですよ。", responseTranslation: "那边的景色最棒。" },
        { text: "写真を撮ってください。", translation: "请帮我拍照。", response: "はい、いい写真が撮れますね！", responseTranslation: "好的，能拍出好照片呢！", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } },
      ],
    },
    {
      npcText: "ここでイベントが行われることもあります。",
      npcTranslation: "这里有时也会举办活动。",
      options: [
        { text: "どんなイベントですか？", translation: "什么样的活动？", response: "季節ごとに違うイベントがあります。", responseTranslation: "每个季节有不同的活动。", wordLearned: { word: "季節", reading: "きせつ", meaning: "季节" } },
        { text: "いつ行われますか？", translation: "什么时候举办？", response: "春と秋に多いです。", responseTranslation: "春秋比较多。" },
      ],
    },
    {
      npcText: "近くにおいしいカフェがありますよ。",
      npcTranslation: "附近有好吃咖啡厅。",
      options: [
        { text: "どんなカフェですか？", translation: "什么样的咖啡厅？", response: "地元の食材を使った甜品が人気です。", responseTranslation: "用当地食材做的甜品很受欢迎。" },
        { text: "行ってみます。", translation: "去看看。", response: "いいですね。楽しんでください。", responseTranslation: "好啊。请享受。", wordLearned: { word: "食材", reading: "しょくざい", meaning: "食材" } },
      ],
    },
    {
      npcText: "また来てくださいね！",
      npcTranslation: "请再来哦！",
      options: [
        { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして！", responseTranslation: "不客气！" },
        { text: "さようなら！", translation: "再见！", response: "さようなら！", responseTranslation: "再见！", wordLearned: { word: "さようなら", reading: "さようなら", meaning: "再见" } },
      ],
    },
  ],
};

// Theme mapping for attractions
function getAttractionTheme(attraction: Attraction): string {
  const theme = attraction.theme;
  if (themeTemplates[theme]) return theme;
  // Map similar themes
  if (theme === "歴史") return "歴史・文化";
  if (theme === "グルメ" || theme === "市場") return "グルメ";
  if (theme === "温泉") return "温泉";
  if (theme === "ポップカルチャー") return "ポップカルチャー";
  if (theme === "エンタメ") return "エンタメ";
  return "デフォルト";
}

// Get dialogue for a location based on theme and fixed NPC
export function getLocationDialogue(cityId: number, attraction: Attraction): LocationDialogue {
  const npc = getAttractionNPC(cityId, attraction.name);
  const theme = getAttractionTheme(attraction);
  const dialogues = themeTemplates[theme] || themeTemplates["デフォルト"];

  return {
    cityId,
    locationName: attraction.name,
    npcName: npc.npcName,
    npcRole: npc.npcRole,
    npcEmoji: npc.npcEmoji,
    dialogues: dialogues,
    rewardCoins: 10,
    rewardExp: 20,
  };
}

// Get dialogue for a city (welcome dialogue)
export function getCityDialogue(cityId: number, cityName: string): LocationDialogue {
  return {
    cityId,
    locationName: cityName,
    npcName: "案内人",
    npcRole: "城市向导",
    npcEmoji: "🗾",
    dialogues: [
      {
        npcText: `${cityName}へようこそ！楽しんでください！`,
        npcTranslation: `欢迎来到${cityName}！请玩得开心！`,
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして！", responseTranslation: "不客气！" },
          { text: "おすすめはどこですか？", translation: "推荐去哪里？", response: "有名な場所がたくさんありますよ！", responseTranslation: "有很多有名的地方哦！" },
        ],
      },
    ],
    rewardCoins: 5,
    rewardExp: 10,
  };
}
