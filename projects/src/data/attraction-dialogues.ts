// Attraction-specific NPC dialogues
// Each attraction has unique dialogue content related to its features

import { DialogueNode } from "./city-dialogues";

export interface AttractionDialogue {
  attractionName: string;
  npc: { name: string; avatar: string };
  dialogues: DialogueNode[];
}

// Dialogue data for all 45 attractions
export const ATTRACTION_DIALOGUES: Record<string, AttractionDialogue> = {
  // ============ Tokyo ============
  "浅草寺": {
    attractionName: "浅草寺",
    npc: { name: "浴衣のお婆ちゃん", avatar: "👵" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。浅草寺へようこそ。雷門はご覧になりましたか？",
        npcTranslation: "欢迎光临。欢迎来到浅草寺。您看过雷门了吗？",
        options: [
          { text: "はい、とても大きかったです！", translation: "是的，非常大！", response: "でしょう？あの大きな提灯は浅草のシンボルですよ。", responseTranslation: "对吧？那个大灯笼是浅草的象征哦。" },
          { text: "まだ見ていません。", translation: "还没看过。", response: "それではまず雷門からどうぞ。写真スポットですよ。", responseTranslation: "那请先从雷门开始吧。是拍照的好地方哦。" },
        ],
      },
      {
        npcText: "このお寺は628年に建てられました。とても歴史があります。",
        npcTranslation: "这个寺庙建于628年。非常有历史。",
        options: [
          { text: "歴史についてもっと教えてください。", translation: "请告诉我更多历史。", response: "漁師の網にかかった観様を祀ったのが始まりです。", responseTranslation: "起源于渔夫网中捞起的观音像。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "観音様はどんな方ですか？", translation: "观音是什么样的？", response: "慈愛の仏様です。多くの人を救ってくださいます。", responseTranslation: "是慈悲的佛。会拯救很多人。" },
        ],
      },
      {
        npcText: "おみくじを引いてみますか？運を試してみましょう。",
        npcTranslation: "要抽签吗？试试运气吧。",
        options: [
          { text: "おみくじを引きたいです。", translation: "我想抽签。", response: "大吉が出るといいですね。素晴らしい一日になりますように。", responseTranslation: "希望能抽到大吉。祝您有美好的一天。", wordLearned: { word: "運", reading: "うん", meaning: "运气" } },
          { text: "おみくじとは何ですか？", translation: "抽签是什么？", response: "紙に書かれたお告げで、これからの運勢がわかります。", responseTranslation: "是写在纸上的神谕，可以知道今后的运势。" },
        ],
      },
      {
        npcText: "仲見世通りで食べ歩きも楽しいですよ。",
        npcTranslation: "在仲见世通边走边吃也很开心哦。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "人形焼きと雷おこしは人気ですよ。", responseTranslation: "人形烧和雷小饼很受欢迎哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "どこで買えますか？", translation: "在哪里能买到？", response: "この通りの両側にたくさんお店があります。", responseTranslation: "这条路的两侧有很多店。" },
        ],
      },
      {
        npcText: "五重塔も見事です。日本の美しい建築をご覧ください。",
        npcTranslation: "五重塔也很壮观。请欣赏日本美丽的建筑。",
        options: [
          { text: "美しいですね！", translation: "真美啊！", response: "ええ、特に夕暮れ時の姿は絶景ですよ。", responseTranslation: "是的，特别是黄昏时的姿态是绝景哦。" },
          { text: "何階建てですか？", translation: "有几层？", response: "五階です。でも中は非公開なんです。", responseTranslation: "五层。但是内部不公开。", wordLearned: { word: "建築", reading: "けんちく", meaning: "建筑" } },
        ],
      },
      {
        npcText: "今日は来てくれてありがとうございます。また来てくださいね！",
        npcTranslation: "今天谢谢你过来。请再来哦！",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！楽しい一日でした。", responseTranslation: "不客气！是快乐的一天。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！次は夜のライトアップも良いですよ。", responseTranslation: "等你哦！下次夜间的灯光也很好哦。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } },
        ],
      },
    ],
  },

  "渋谷スクランブル交差点": {
    attractionName: "渋谷スクランブル交差点",
    npc: { name: "若いサラリーマン", avatar: "👔" },
    dialogues: [
      {
        npcText: "すごい！この交差点、一回の信号で3000人渡るんですよ！",
        npcTranslation: "好厉害！这个十字路口，一次信号有3000人通过！",
        options: [
          { text: "本当ですか？！", translation: "真的吗？！", response: "本当です！世界一忙しい交差点と言われているんです。", responseTranslation: "真的！据说是世界上最繁忙的十字路口。" },
          { text: "どこから見るのがベストですか？", translation: "从哪里看最好？", response: "スターバックスの二階がおすすめですよ。", responseTranslation: "推荐星巴克的二楼哦。" },
        ],
      },
      {
        npcText: "渋谷は若者の街ですね。ファッションも食べ物も最先端！",
        npcTranslation: "涩谷是年轻人的街道。时尚和食物都是最前卫的！",
        options: [
          { text: "おすすめのお店は？", translation: "推荐的店？", response: "109はファッションの聖地ですよ！", responseTranslation: "109是时尚的圣地哦！", wordLearned: { word: "若者", reading: "わかもの", meaning: "年轻人" } },
          { text: "食べ物は何が有名ですか？", translation: "什么食物有名？", response: "スイーツとラーメンが人気ですね。", responseTranslation: "甜点和拉面很受欢迎。" },
        ],
      },
      {
        npcText: "ハチ公像は知っていますか？忠犬ハチ公の像ですよ。",
        npcTranslation: "你知道忠犬八公像吗？是忠犬八公的像哦。",
        options: [
          { text: "ハチ公の話を知っています。", translation: "我知道八公的故事。", response: "感動的な話ですね。毎日ここに待ち合わせている人がいます。", responseTranslation: "是感人的故事。每天都有人在这里等人。" },
          { text: "ハチ公とは誰ですか？", translation: "八公是谁？", response: "主人を待ち続けた忠犬です。とても良い話ですよ。", responseTranslation: "是一直等待主人的忠犬。是非常好的故事。", wordLearned: { word: "犬", reading: "いぬ", meaning: "狗" } },
        ],
      },
      {
        npcText: "夜になるとネオンがきれいだよ。渋谷の夜景は最高！",
        npcTranslation: "到了晚上霓虹灯很漂亮。涩谷的夜景最棒了！",
        options: [
          { text: "写真を撮りたいです！", translation: "想拍照！", response: "スクランブル交差点を上から撮ると最高だよ！", responseTranslation: "从上面拍十字路口最棒了！" },
          { text: "どこから見るのがいい？", translation: "从哪里看比较好？", response: "渋谷スカイがおすすめ！47階から見えるよ。", responseTranslation: "推荐涩谷天空！从47层可以看到。", wordLearned: { word: "夜景", reading: "やけい", meaning: "夜景" } },
        ],
      },
      {
        npcText: "また渋谷に来てね！いつでも楽しいことがあるよ！",
        npcTranslation: "再来涩谷哦！随时都有好玩的事！",
        options: [
          { text: "ありがとう！", translation: "谢谢！", response: "どういたしまして！また会おう！", responseTranslation: "不客气！再见！" },
          { text: "また来ます！", translation: "会再来的！", response: "待ってるね！次はイベントの時に！", responseTranslation: "等你哦！下次活动的时候！", wordLearned: { word: "イベント", reading: "いべんと", meaning: "活动" } },
        ],
      },
    ],
  },

  "秋葉原": {
    attractionName: "秋葉原",
    npc: { name: "オタクの店員", avatar: "🎮" },
    dialogues: [
      {
        npcText: "ようこそ秋葉原へ！アニメ・マンガ・ゲームの聖地だよ！",
        npcTranslation: "欢迎来到秋叶原！这里是动漫、漫画、游戏的圣地！",
        options: [
          { text: "何から見たらいい？", translation: "应该先看什么？", response: "まずはフィギュアショップを見てみよう！", responseTranslation: "先看看手办店吧！" },
          { text: "おすすめは？", translation: "推荐什么？", response: "メイドカフェは秋葉原ならではだよ！", responseTranslation: "女仆咖啡厅是秋叶原特有的！", wordLearned: { word: "聖地", reading: "せいち", meaning: "圣地" } },
        ],
      },
      {
        npcText: "この辺りは電気街としても有名なんだ。",
        npcTranslation: "这一带作为电器街也很有名。",
        options: [
          { text: "何を買えますか？", translation: "能买到什么？", response: "最新のパソコンからレアなパーツまで何でも！", responseTranslation: "从最新的电脑到稀有零件什么都有！" },
          { text: "安いですか？", translation: "便宜吗？", response: "お店によって違うから、比べてみるといいよ。", responseTranslation: "每家店不同，比较一下比较好。", wordLearned: { word: "電気", reading: "でんき", meaning: "电" } },
        ],
      },
      {
        npcText: "ガチャガチャ（カプセルトイ）はやった？",
        npcTranslation: "玩过扭蛋机吗？",
        options: [
          { text: "やってみたいです！", translation: "想试试！", response: "レアなものが出ると嬉しいよね！", responseTranslation: "出稀有的会很开心！", wordLearned: { word: "玩具", reading: "がんぐ", meaning: "玩具" } },
          { text: "ガチャガチャとは？", translation: "扭蛋机是什么？", response: "カプセルに入った小さなフィギュアが出る機械だよ。", responseTranslation: "是出装在胶囊里的小手办的机器。" },
        ],
      },
      {
        npcText: "コスプレしている人を見かけることもあるよ。",
        npcTranslation: "有时候也能看到穿cosplay服装的人。",
        options: [
          { text: "写真を撮ってもいい？", translation: "可以拍照吗？", response: "許可を取ってから撮ろうね。マナーだよ。", responseTranslation: "征得同意后再拍吧。是礼貌。" },
          { text: "コスプレとは？", translation: "cosplay是什么？", response: "アニメのキャラクターの格好をすることだよ。", responseTranslation: "是打扮成动画角色的样子。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } },
        ],
      },
      {
        npcText: "秋葉原はいつでも楽しい！また来てね！",
        npcTranslation: "秋叶原随时都好玩！再来哦！",
        options: [
          { text: "ありがとう！", translation: "谢谢！", response: "どういたしまして！", responseTranslation: "不客气！" },
          { text: "また来ます！", translation: "会再来的！", response: "新しいお店もできるから、楽しみに！", responseTranslation: "也会有新店开张，敬请期待！", wordLearned: { word: "新しい", reading: "あたらしい", meaning: "新的" } },
        ],
      },
    ],
  },

  "東京タワー": {
    attractionName: "東京タワー",
    npc: { name: "展望台スタッフ", avatar: "🧑‍💼" },
    dialogues: [
      {
        npcText: "東京タワーへようこそ！333メートル、東京のシンボルです。",
        npcTranslation: "欢迎来到东京塔！333米，是东京的象征。",
        options: [
          { text: "展望台まで行けますか？", translation: "能去展望台吗？", response: "はい、メインデッキとトップデッキの2種類あります。", responseTranslation: "是的，有主甲板和顶层甲板两种。" },
          { text: "いつ建てられましたか？", translation: "是什么时候建的？", response: "1958年です。当時は日本一高い建物でした。", responseTranslation: "1958年。当时是日本最高的建筑。", wordLearned: { word: "建物", reading: "たてもの", meaning: "建筑" } },
        ],
      },
      {
        npcText: "夜のライトアップはとてもきれいですよ。",
        npcTranslation: "晚上的灯光非常漂亮。",
        options: [
          { text: "どんな色ですか？", translation: "是什么颜色？", response: "季節によって色が違います。冬はオレンジです。", responseTranslation: "根据季节颜色不同。冬天是橙色。" },
          { text: "写真を撮りたいです。", translation: "想拍照。", response: "下の芝公園からのアングルがおすすめですよ。", responseTranslation: "推荐从下面的芝公园的角度。", wordLearned: { word: "色", reading: "いろ", meaning: "颜色" } },
        ],
      },
      {
        npcText: "スカイツリーと比べると、ちょっと小さいですが、味があります。",
        npcTranslation: "和天空树比有点小，但有味道。",
        options: [
          { text: "どちらが好きですか？", translation: "你更喜欢哪个？", response: "どちらも好きですが、東京タワーはレトロで良いですね。", responseTranslation: "两个都喜欢，但东京塔复古很好。" },
          { text: "高さは何メートル？", translation: "高度是多少米？", response: "333メートルです。スカイツリーは634メートル。", responseTranslation: "333米。天空树是634米。", wordLearned: { word: "高さ", reading: "たかさ", meaning: "高度" } },
        ],
      },
      {
        npcText: "フットタウンにはショップやレストランもあります。",
        npcTranslation: "Foot Town里也有商店和餐厅。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "東京タワーグッズはお土産に人気ですよ。", responseTranslation: "东京塔周边作为礼物很受欢迎。" },
          { text: "食べ物はありますか？", translation: "有食物吗？", response: "カレーやラーメンなど色々あります。", responseTranslation: "有咖喱、拉面等各种食物。", wordLearned: { word: "土産", reading: "みやげ", meaning: "礼物" } },
        ],
      },
      {
        npcText: "また来てくださいね。東京の思い出に！",
        npcTranslation: "请再来。作为东京的回忆！",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！", responseTranslation: "不客气！" },
          { text: "良い思い出になりました。", translation: "成了美好的回忆。", response: "よかったです！またお待ちしています。", responseTranslation: "太好了！再等你。", wordLearned: { word: "思い出", reading: "おもいで", meaning: "回忆" } },
        ],
      },
    ],
  },

  "明治神宮": {
    attractionName: "明治神宮",
    npc: { name: "神主さん", avatar: "⛩️" },
    dialogues: [
      {
        npcText: "明治神宮へようこそ。ここは明治天皇をお祀りしています。",
        npcTranslation: "欢迎来到明治神宫。这里供奉着明治天皇。",
        options: [
          { text: "神様について教えてください。", translation: "请告诉我关于神明。", response: "明治天皇は日本を近代化された偉大な天皇です。", responseTranslation: "明治天皇是让日本近代化的伟大天皇。" },
          { text: "いつ建てられましたか？", translation: "是什么时候建的？", response: "1920年に創建されました。", responseTranslation: "1920年创建。", wordLearned: { word: "神", reading: "かみ", meaning: "神" } },
        ],
      },
      {
        npcText: "この森は人工林ですが、100年かけて自然の森になりました。",
        npcTranslation: "这片森林是人工林，但经过100年成了自然森林。",
        options: [
          { text: "すごい！何本の木がありますか？", translation: "好厉害！有多少棵树？", response: "約12万本、365種類の木が植えられています。", responseTranslation: "约12万棵，种了365种树。" },
          { text: "静かですね。", translation: "真安静。", response: "都会の真ん中ですが、ここだけ別の世界のようです。", responseTranslation: "虽然在市中心，但这里像另一个世界。", wordLearned: { word: "森", reading: "もり", meaning: "森林" } },
        ],
      },
      {
        npcText: "絵馬に願い事を書いてみませんか？",
        npcTranslation: "要不要在绘马上写心愿？",
        options: [
          { text: "書いてみたいです。", translation: "想写写看。", response: "ここにペンと絵馬があります。願いを込めて。", responseTranslation: "这里有笔和绘马。请用心写。" },
          { text: "絵馬とは何ですか？", translation: "绘马是什么？", response: "神様に願いを届けるための木製の板です。", responseTranslation: "是向神明传达心愿的木板。", wordLearned: { word: "願い", reading: "ねがい", meaning: "心愿" } },
        ],
      },
      {
        npcText: "結婚式をしているカップルもいますよ。",
        npcTranslation: "也有在举行婚礼的情侣哦。",
        options: [
          { text: "神前結婚式ですか？", translation: "是神前婚礼吗？", response: "はい、伝統的な和装の結婚式です。", responseTranslation: "是的，是传统的和服婚礼。" },
          { text: "見てもいいですか？", translation: "可以看吗？", response: "遠くから静かに見てくださいね。", responseTranslation: "请从远处安静地看。", wordLearned: { word: "結婚", reading: "けっこん", meaning: "结婚" } },
        ],
      },
      {
        npcText: "お参りの方法を教えてあげましょう。",
        npcTranslation: "我来教你参拜的方法。",
        options: [
          { text: "教えてください。", translation: "请教我。", response: "二礼二拍手一礼です。心を込めて。", responseTranslation: "二拜二拍手一拜。用心参拜。" },
          { text: "難しいですか？", translation: "难吗？", response: "簡単ですよ。一緒にやりましょう。", responseTranslation: "很简单。一起做吧。", wordLearned: { word: "参拝", reading: "さんぱい", meaning: "参拜" } },
        ],
      },
    ],
  },

  // ============ Osaka ============
  "道頓堀": {
    attractionName: "道頓堀",
    npc: { name: "たこ焼き屋の店主", avatar: "🐙" },
    dialogues: [
      {
        npcText: "いらっしゃい！道頓堀へようこそ！たこ焼き食べる？",
        npcTranslation: "欢迎！欢迎来到道顿堀！吃章鱼烧吗？",
        options: [
          { text: "食べたいです！", translation: "想吃！", response: "ほな、うちのお店でどうや？アツアツやで！", responseTranslation: "那，在我家店里怎么样？热乎乎的哦！" },
          { text: "たこ焼きとは？", translation: "章鱼烧是什么？", response: "タコが入ったボール型の食べ物や。大阪のソウルフードや！", responseTranslation: "是里面有章鱼的球状食物。是大阪的灵魂食物！", wordLearned: { word: "食べ物", reading: "たべもの", meaning: "食物" } },
        ],
      },
      {
        npcText: "道頓堀は食い倒れの街や！美味しいものばっかりや！",
        npcTranslation: "道顿堀是吃到倒的街道！全是好吃的！",
        options: [
          { text: "何が一番おすすめ？", translation: "最推荐什么？", response: "お好み焼きに串カツ、ラーメンも最高や！", responseTranslation: "御好烧、串炸、拉面也最棒！" },
          { text: "高いですか？", translation: "贵吗？", response: "安いし美味しい！最高やろ！", responseTranslation: "又便宜又好吃！最棒了吧！", wordLearned: { word: "美味しい", reading: "おいしい", meaning: "好吃的" } },
        ],
      },
      {
        npcText: "グリコの看板、見たことあるやろ？あれが道頓堀のシンボルや！",
        npcTranslation: "格力的招牌，见过吧？那就是道顿堀的象征！",
        options: [
          { text: "写真を撮りたい！", translation: "想拍照！", response: "ブリッジの上から撮るとええ写真撮れるで！", responseTranslation: "从桥上拍能拍出好照片！" },
          { text: "いつからあるの？", translation: "从什么时候开始有的？", response: "1935年からや。もう90年近くになるんや。", responseTranslation: "从1935年开始。已经快90年了。", wordLearned: { word: "看板", reading: "かんばん", meaning: "招牌" } },
        ],
      },
      {
        npcText: "戎橋筋商店街も見ていってや。買い物にもええで。",
        npcTranslation: "也去看看戎桥筋商店街。购物也很好。",
        options: [
          { text: "何を買えますか？", translation: "能买到什么？", response: "薬にコスメにお土産！何でも揃うで！", responseTranslation: "药、化妆品、礼物！什么都有！" },
          { text: "安いですか？", translation: "便宜吗？", response: "安いし、値切りもできるかも？", responseTranslation: "便宜，也许还能砍价？", wordLearned: { word: "買い物", reading: "かいもの", meaning: "购物" } },
        ],
      },
      {
        npcText: "また道頓堀に来てな！いつでも待ってるで！",
        npcTranslation: "再来道顿堀哦！随时等你！",
        options: [
          { text: "ありがとう！", translation: "谢谢！", response: "ほな、またな！", responseTranslation: "那，再见！" },
          { text: "楽しかったです！", translation: "很开心！", response: "よかった！次は何食べよっか？", responseTranslation: "太好了！下次吃什么？", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "开心的" } },
        ],
      },
    ],
  },

  "大阪城": {
    attractionName: "大阪城",
    npc: { name: "歴史ガイド", avatar: "📜" },
    dialogues: [
      {
        npcText: "大阪城へようこそ！豊臣秀吉が建てたお城ですよ。",
        npcTranslation: "欢迎来到大阪城！是丰臣秀吉建造的城堡。",
        options: [
          { text: "いつ建てられましたか？", translation: "是什么时候建的？", response: "1583年に建てられました。400年以上の歴史です。", responseTranslation: "1583年建造。有400多年的历史。" },
          { text: "秀吉とはどんな人？", translation: "秀吉是什么样的人？", response: "农民から天下人になった、日本史上最も出世した人です。", responseTranslation: "是从农民成为天下人，日本历史上最成功的人。", wordLearned: { word: "城", reading: "しろ", meaning: "城堡" } },
        ],
      },
      {
        npcText: "天守閣からの景色は最高ですよ。大阪の街が一望できます。",
        npcTranslation: "从天守阁看到的景色最棒了。可以一览大阪的街道。",
        options: [
          { text: "展望台まで行きたい！", translation: "想去展望台！", response: "エレベーターもありますから、安心してください。", responseTranslation: "也有电梯，请放心。" },
          { text: "何が見えますか？", translation: "能看到什么？", response: "大阪の街並みと、遠くは神戸まで見えます。", responseTranslation: "能看到大阪的街道，远处还能看到神户。", wordLearned: { word: "景色", reading: "けしき", meaning: "景色" } },
        ],
      },
      {
        npcText: "金鯱（きんしゃち）は大阪城のシンボルです。",
        npcTranslation: "金鯱是大阪城的象征。",
        options: [
          { text: "金鯱とは何ですか？", translation: "金鯱是什么？", response: "シャチの形をした金色の飾りです。魔除けの意味があります。", responseTranslation: "是鲨鱼形状的金色装饰。有驱邪的意义。" },
          { text: "本物ですか？", translation: "是真的吗？", response: "本物は中に展示しています。外のはレプリカです。", responseTranslation: "真品展示在里面。外面的是复制品。", wordLearned: { word: "金", reading: "きん", meaning: "金" } },
        ],
      },
      {
        npcText: "春は桜がきれいです。お花見も楽しめます。",
        npcTranslation: "春天樱花很漂亮。也能赏花。",
        options: [
          { text: "桜が咲く時期は？", translation: "樱花开的时候？", response: "3月下旬から4月上旬です。", responseTranslation: "3月下旬到4月上旬。" },
          { text: "お花見とは？", translation: "赏花是什么？", response: "桜の下で食事やお酒を楽しむ行事です。", responseTranslation: "是在樱花下吃饭喝酒的活动。", wordLearned: { word: "桜", reading: "さくら", meaning: "樱花" } },
        ],
      },
      {
        npcText: "また大阪城に来てください。歴史のロマンを感じてください！",
        npcTranslation: "请再来大阪城。感受历史的浪漫！",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！", responseTranslation: "不客气！" },
          { text: "歴史は面白いです。", translation: "历史很有趣。", response: "よかったです！またお待ちしています。", responseTranslation: "太好了！再等你。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
        ],
      },
    ],
  },

  "通天閣": {
    attractionName: "通天閣",
    npc: { name: "地元のおじちゃん", avatar: "👴" },
    dialogues: [
      {
        npcText: "通天閣へようこそ！新世界のシンボルやで！",
        npcTranslation: "欢迎来到通天阁！是新世界的象征！",
        options: [
          { text: "いつ建てられたの？", translation: "是什么时候建的？", response: "1956年に再建されたんや。初代は1912年や。", responseTranslation: "1956年重建的。初代是1912年。" },
          { text: "高さは？", translation: "高度是？", response: "108メートルや。そこまで大きくないけど、味があるんや。", responseTranslation: "108米。虽然不太大，但有味道。", wordLearned: { word: "新世界", reading: "しんせかい", meaning: "新世界" } },
        ],
      },
      {
        npcText: "ここは串カツの発祥地や！食べなきゃ帰れへんで！",
        npcTranslation: "这里是串炸的发源地！不吃不能回去！",
        options: [
          { text: "串カツ食べたい！", translation: "想吃串炸！", response: "ソースの二度づけは禁止や！マナーやで。", responseTranslation: "禁止酱汁二次蘸！是礼貌。" },
          { text: "他におすすめは？", translation: "还有其他推荐？", response: "どて焼きも美味しいで！", responseTranslation: "土手烧也好吃！", wordLearned: { word: "串", reading: "くし", meaning: "串" } },
        ],
      },
      {
        npcText: "ビリケンさんを知ってるか？幸運の神様や！",
        npcTranslation: "你知道比利肯吗？是幸运之神！",
        options: [
          { text: "ビリケンとは？", translation: "比利肯是什么？", response: "足の裏を撫でると幸運が来るんや！", responseTranslation: "抚摸脚底会来幸运！" },
          { text: "どこにいるの？", translation: "在哪里？", response: "展望台におるで。撫でてこい！", responseTranslation: "在展望台。去摸摸吧！", wordLearned: { word: "幸運", reading: "こううん", meaning: "幸运" } },
        ],
      },
      {
        npcText: "新世界はレトロで楽しい街や。また来てな！",
        npcTranslation: "新世界是复古有趣的街道。再来哦！",
        options: [
          { text: "ありがとう！", translation: "谢谢！", response: "ほな、またな！", responseTranslation: "那，再见！" },
          { text: "楽しい街ですね。", translation: "有趣的街道。", response: "やろ？また来いよ！", responseTranslation: "对吧？再来！", wordLearned: { word: "レトロ", reading: "れとろ", meaning: "复古" } },
        ],
      },
    ],
  },

  "ユニバーサルスタジオジャパン": {
    attractionName: "ユニバーサルスタジオジャパン",
    npc: { name: "パークキャスト", avatar: "🎭" },
    dialogues: [
      {
        npcText: "USJへようこそ！映画の世界を体験しよう！",
        npcTranslation: "欢迎来到USJ！体验电影的世界！",
        options: [
          { text: "何のアトラクションがいい？", translation: "什么游乐设施好？", response: "ハリポタは絶対おすすめ！", responseTranslation: "哈利波特绝对推荐！" },
          { text: "混んでいますか？", translation: "拥挤吗？", response: "土日祝は混むから、平日がおすすめ！", responseTranslation: "周末假日拥挤，推荐平日！", wordLearned: { word: "映画", reading: "えいが", meaning: "电影" } },
        ],
      },
      {
        npcText: "ミニオンのエリアは楽しいよ！",
        npcTranslation: "小黄人区域很有趣！",
        options: [
          { text: "ミニオンとは？", translation: "小黄人是什么？", response: "黄色くて可愛いキャラクター！", responseTranslation: "黄色可爱的角色！" },
          { text: "乗ってみたいです！", translation: "想坐！", response: "絶叫マシンが苦手でも大丈夫！", responseTranslation: "不擅长尖叫机器也没关系！", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "有趣的" } },
        ],
      },
      {
        npcText: "パレードも見逃さないで！",
        npcTranslation: "游行也不要错过！",
        options: [
          { text: "いつ始まりますか？", translation: "什么时候开始？", response: "午後1時と午後の2回あるよ！", responseTranslation: "下午1点和下午2次！" },
          { text: "どこで見れますか？", translation: "在哪里能看？", response: "メインストリートがおすすめ！", responseTranslation: "主街推荐！", wordLearned: { word: "パレード", reading: "ぱれーど", meaning: "游行" } },
        ],
      },
      {
        npcText: "USJは一日じゃ足りないくらい！",
        npcTranslation: "USJ一天都不够！",
        options: [
          { text: "また来たい！", translation: "想再来！", response: "季節ごとにイベントが変わるよ！", responseTranslation: "每个季节活动都会变！" },
          { text: "楽しかった！", translation: "很开心！", response: "よかった！また来てね！", responseTranslation: "太好了！再来！", wordLearned: { word: "一日", reading: "いちにち", meaning: "一天" } },
        ],
      },
    ],
  },

  "黒門市場": {
    attractionName: "黒門市場",
    npc: { name: "魚屋の店主", avatar: "🐟" },
    dialogues: [
      {
        npcText: "黒門市場へようこそ！大阪の台所や！",
        npcTranslation: "欢迎来到黑门市场！是大阪的厨房！",
        options: [
          { text: "何がありますか？", translation: "有什么？", response: "魚に野菜に肉！新鮮な食材ばっかりや！", responseTranslation: "鱼、蔬菜、肉！全是新鲜食材！" },
          { text: "食べ歩きできますか？", translation: "能边走边吃吗？", response: "もちろん！その場で食べられる店がたくさん！", responseTranslation: "当然！有很多可以当场吃的店！", wordLearned: { word: "市場", reading: "しじょう", meaning: "市场" } },
        ],
      },
      {
        npcText: "この魚、見てみ！ピチピチやで！",
        npcTranslation: "看看这鱼！活蹦乱跳的！",
        options: [
          { text: "何の魚ですか？", translation: "是什么鱼？", response: "マグロや！今日仕入れたばかりや！", responseTranslation: "是金枪鱼！今天刚进货的！" },
          { text: "食べられますか？", translation: "能吃吗？", response: "刺身で食べられるで！美味しい！", responseTranslation: "能做成生鱼片吃！好吃！", wordLearned: { word: "魚", reading: "さかな", meaning: "鱼" } },
        ],
      },
      {
        npcText: "果物も新鮮や！試食してみて！",
        npcTranslation: "水果也新鲜！试吃看看！",
        options: [
          { text: "何がおすすめ？", translation: "推荐什么？", response: "今の季節はイチゴが甘い！", responseTranslation: "这个季节草莓甜！" },
          { text: "高いですか？", translation: "贵吗？", response: "ちょっと高めやけど、味は保証する！", responseTranslation: "有点贵，但味道保证！", wordLearned: { word: "果物", reading: "くだもの", meaning: "水果" } },
        ],
      },
      {
        npcText: "また黒門市場に来てな！新鮮な食材待ってるで！",
        npcTranslation: "再来黑门市场！新鲜食材等你！",
        options: [
          { text: "ありがとう！", translation: "谢谢！", response: "ほな、またな！", responseTranslation: "那，再见！" },
          { text: "楽しかった！", translation: "很开心！", response: "よかった！また来いよ！", responseTranslation: "太好了！再来！", wordLearned: { word: "新鮮", reading: "しんせん", meaning: "新鲜" } },
        ],
      },
    ],
  },

  // ============ Kyoto ============
  "金閣寺": {
    attractionName: "金閣寺",
    npc: { name: "着物姿の女性ガイド", avatar: "👘" },
    dialogues: [
      {
        npcText: "ようこそ金閣寺へ。この黄金の寺は室町時代に建てられました。",
        npcTranslation: "欢迎来到金阁寺。这座黄金寺庙建于室町时代。",
        options: [
          { text: "本当に金色ですか？", translation: "真的是金色的吗？", response: "はい、金箔が貼られています。太陽の光できらめきます。", responseTranslation: "是的，贴着金箔。在阳光下闪闪发光。" },
          { text: "誰が建てましたか？", translation: "是谁建的？", response: "足利義満です。将軍であり、文化人でもありました。", responseTranslation: "是足利义满。是将军，也是文化人。", wordLearned: { word: "金", reading: "きん", meaning: "金" } },
        ],
      },
      {
        npcText: "池に映る金閣の姿をご覧ください。鏡湖池と言います。",
        npcTranslation: "请看映在池塘里的金阁。叫做镜湖池。",
        options: [
          { text: "美しいですね！", translation: "真美！", response: "ええ、特に秋の紅葉との対比は絶景です。", responseTranslation: "是的，特别是和秋天红叶的对比是绝景。" },
          { text: "写真撮ってもいいですか？", translation: "可以拍照吗？", response: "はい、どうぞ。どの角度からも美しいです。", responseTranslation: "好的，请。从哪个角度都很美。", wordLearned: { word: "池", reading: "いけ", meaning: "池塘" } },
        ],
      },
      {
        npcText: "金閣寺は三層構造で、各層に異なる様式があります。",
        npcTranslation: "金阁寺是三层结构，每层有不同的样式。",
        options: [
          { text: "どんな様式ですか？", translation: "是什么样的样式？", response: "一層は寝殿造、二層は武家造、三層は禅宗様です。", responseTranslation: "一层是寝殿造，二层是武家造，三层是禅宗样式。" },
          { text: "中に入れますか？", translation: "能进去吗？", response: "残念ながら中は公開されていません。外からの鑑賞です。", responseTranslation: "很遗憾内部不公开。是从外面观赏。", wordLearned: { word: "様式", reading: "ようしき", meaning: "样式" } },
        ],
      },
      {
        npcText: "お茶を飲みながら、ゆっくりご覧ください。",
        npcTranslation: "请边喝茶边慢慢欣赏。",
        options: [
          { text: "お茶ありますか？", translation: "有茶吗？", response: "抹茶と和菓子があります。おすすめです。", responseTranslation: "有抹茶和日式点心。推荐。" },
          { text: "いくらですか？", translation: "多少钱？", response: "500円です。庭を眺めながらどうぞ。", responseTranslation: "500日元。请边看庭院边享用。", wordLearned: { word: "茶", reading: "ちゃ", meaning: "茶" } },
        ],
      },
      {
        npcText: "またお越しください。季節ごとに違う美しさがあります。",
        npcTranslation: "请再来。每个季节有不同的美。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして。またお待ちしています。", responseTranslation: "不客气。再等你。" },
          { text: "冬もきれいですか？", translation: "冬天也美吗？", response: "雪化粧した金閣は格別ですよ。", responseTranslation: "雪妆的金阁格外美。", wordLearned: { word: "季節", reading: "きせつ", meaning: "季节" } },
        ],
      },
    ],
  },

  // 京都 - 清水寺
  "清水寺": {
    attractionName: "清水寺",
    npc: { name: "修験者のガイド", avatar: "🧘" },
    dialogues: [
      {
        npcText: "ようこそ清水寺へ！このお寺は778年に建てられました。",
        npcTranslation: "欢迎来到清水寺！这座寺庙建于778年。",
        options: [
          { text: "とても歴史があるんですね。", translation: "很有历史呢。", response: "はい、1200年以上の歴史があります。", responseTranslation: "是的，有1200多年的历史。" },
          { text: "有名な舞台は見ましたか？", translation: "看过著名的舞台了吗？", response: "清水の舞台は絶景ポイントですよ。", responseTranslation: "清水舞台是绝景点哦。" },
        ],
      },
      {
        npcText: "清水の舞台から飛び降りる、という言葉があります。",
        npcTranslation: "有'从清水舞台跳下去'这句话。",
        options: [
          { text: "どんな意味ですか？", translation: "什么意思？", response: "大きな決断をすることです。もちろん実際は危ないですよ。", responseTranslation: "意思是做出重大决定。当然实际上很危险哦。", wordLearned: { word: "決断", reading: "けつだん", meaning: "决断" } },
          { text: "舞台から何が見えますか？", translation: "从舞台能看到什么？", response: "京都の町並みと四季の自然が見えます。", responseTranslation: "能看到京都的街景和四季的自然。" },
        ],
      },
      {
        npcText: "音羽の滝で水を飲んでみてください。健康にご利益があります。",
        npcTranslation: "请试着在音羽瀑布喝水。对健康有益。",
        options: [
          { text: "飲んでみたいです。", translation: "想试着喝。", response: "三つの水流があり、それぞれ長寿・学業・恋愛にご利益があります。", responseTranslation: "有三道水流，分别对长寿、学业、恋爱有益。" },
          { text: "お水がきれいですね。", translation: "水很干净呢。", response: "山から湧き出る天然水です。", responseTranslation: "是从山上涌出的天然水。", wordLearned: { word: "天然", reading: "てんねん", meaning: "天然" } },
        ],
      },
    ],
  },

  // 京都 - 伏見稲荷大社
  "伏見稲荷大社": {
    attractionName: "伏見稲荷大社",
    npc: { name: "巫女さん", avatar: "🎋" },
    dialogues: [
      {
        npcText: "伏見稲荷大社へようこそ！千本鳥居で有名ですね。",
        npcTranslation: "欢迎来到伏见稻荷大社！以千本鸟居闻名。",
        options: [
          { text: "鳥居は何本ありますか？", translation: "有多少根鸟居？", response: "約1万本あります。全部通ると山頂まで行けます。", responseTranslation: "大约有1万根。全部走完可以到达山顶。" },
          { text: "千本鳥居を歩きたいです。", translation: "想走千本鸟居。", response: "片道約30分です。良い運動になりますよ。", responseTranslation: "单程约30分钟。是很好的运动哦。" },
        ],
      },
      {
        npcText: "お稲荷さんは商売繁盛の神様です。",
        npcTranslation: "稻荷神是商业繁荣的神。",
        options: [
          { text: "お詣りしたいです。", translation: "想参拜。", response: "狐が使いなので、油揚げをお供えします。", responseTranslation: "因为狐狸是使者，所以供奉油炸豆腐。" },
          { text: "狐の像がありますね。", translation: "有狐狸的雕像呢。", response: "鍵や巻物をくわえた狐がいます。", responseTranslation: "有叼着钥匙或卷轴的狐狸。", wordLearned: { word: "商売", reading: "しょうばい", meaning: "生意" } },
        ],
      },
      {
        npcText: "山頂まで登ると、京都を一望できます。",
        npcTranslation: "登上山顶可以眺望京都全景。",
        options: [
          { text: "頑張ります！", translation: "加油！", response: "途中に休憩所もあります。ゆっくり登ってください。", responseTranslation: "途中也有休息处。请慢慢攀登。" },
          { text: "夜はライトアップされますか？", translation: "晚上会点灯吗？", response: "24時間参拝可能です。夜の鳥居も幻想的です。", responseTranslation: "24小时都可以参拜。夜晚的鸟居也很梦幻。", wordLearned: { word: "一望", reading: "いちぼう", meaning: "一望" } },
        ],
      },
    ],
  },

  // 京都 - 銀閣寺
  "銀閣寺": {
    attractionName: "銀閣寺",
    npc: { name: "庭師のおじいちゃん", avatar: "🌿" },
    dialogues: [
      {
        npcText: "銀閣寺へようこそ。実は銀箔は貼られていないんですよ。",
        npcTranslation: "欢迎来到银阁寺。其实并没有贴银箔哦。",
        options: [
          { text: "えっ、そうなんですか？", translation: "诶，是这样吗？", response: "はい、計画だけで終わりました。侘び寂びの美しさがあります。", responseTranslation: "是的，只停留在计划阶段。有侘寂之美。" },
          { text: "それでも美しいですね。", translation: "即便如此也很美呢。", response: "自然のままの美しさを大切にしています。", responseTranslation: "重视自然本身的美。" },
        ],
      },
      {
        npcText: "この庭園は東山文化を代表するものです。",
        npcTranslation: "这个庭园代表东山文化。",
        options: [
          { text: "砂の山は何ですか？", translation: "沙山是什么？", response: "銀沙灘と向月台です。月明かりで美しく見えます。", responseTranslation: "是银沙滩和向月台。在月光下很美。" },
          { text: "苔がきれいですね。", translation: "苔藓很美呢。", response: "長い年月をかけて育った苔です。", responseTranslation: "是长年累月培育的苔藓。", wordLearned: { word: "年月", reading: "ねんげつ", meaning: "年月" } },
        ],
      },
      {
        npcText: "哲学の道もおすすめです。春は桜がきれいです。",
        npcTranslation: "也推荐哲学之道。春天樱花很美。",
        options: [
          { text: "哲学の道はどこですか？", translation: "哲学之道在哪里？", response: "この近くです。西田幾多郎が散歩した道です。", responseTranslation: "就在这附近。是西田几多郎散步的道路。" },
          { text: "桜の時期に来たいです。", translation: "想樱花季节来。", response: "4月上旬がおすすめです。夜桜も美しいですよ。", responseTranslation: "推荐4月上旬。夜樱也很美。", wordLearned: { word: "哲学", reading: "てつがく", meaning: "哲学" } },
        ],
      },
    ],
  },

  // 京都 - 二条城
  "二条城": {
    attractionName: "二条城",
    npc: { name: "城の管理人", avatar: "🏯" },
    dialogues: [
      {
        npcText: "二条城へようこそ！徳川家康が建てたお城です。",
        npcTranslation: "欢迎来到二条城！是德川家康建造的城堡。",
        options: [
          { text: "大政奉還の場所ですね。", translation: "是大政奉还的场所呢。", response: "はい、15代将軍慶喜が朝廷に権力を返した場所です。", responseTranslation: "是的，是第15代将军庆喜向朝廷归还权力的场所。" },
          { text: "天守閣はありますか？", translation: "有天守阁吗？", response: "残念ながら天守閣は焼失しました。本丸御殿が残っています。", responseTranslation: "很遗憾天守阁已烧毁。本丸御殿还在。" },
        ],
      },
      {
        npcText: "鶯張りの廊下をご存知ですか？",
        npcTranslation: "您知道莺声地板吗？",
        options: [
          { text: "鳥の声がするのですか？", translation: "会发出鸟的声音吗？", response: "歩くと鶯の鳴き声のような音がします。防犯のためです。", responseTranslation: "走起来会发出黄莺叫声般的声音。是为了防盗。" },
          { text: "踏んでみたいです。", translation: "想试着踩踩。", response: "実際に歩いて体験できます。キィキィと鳴きますよ。", responseTranslation: "可以实际走体验。会发出叽叽的声音哦。", wordLearned: { word: "防犯", reading: "ぼうはん", meaning: "防盗" } },
        ],
      },
      {
        npcText: "庭園も素晴らしいです。四季折々の花が楽しめます。",
        npcTranslation: "庭园也很棒。可以享受四季的花。",
        options: [
          { text: "今は何の花が咲いていますか？", translation: "现在开什么花？", response: "季節によって違います。またお越しください。", responseTranslation: "根据季节不同。请再来。" },
          { text: "写真撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！美しい景色をたくさん撮ってください。", responseTranslation: "当然！请拍很多美丽的景色。", wordLearned: { word: "庭園", reading: "ていえん", meaning: "庭园" } },
        ],
      },
    ],
  },

  // 京都 - 龍安寺
  "龍安寺": {
    attractionName: "龍安寺",
    npc: { name: "禅僧", avatar: "🧘‍♂️" },
    dialogues: [
      {
        npcText: "龍安寺へようこそ。石庭で有名ですね。",
        npcTranslation: "欢迎来到龙安寺。以石庭闻名。",
        options: [
          { text: "石庭の意味は何ですか？", translation: "石庭的含义是什么？", response: "白砂が海や雲を表し、石が島や山を表しています。", responseTranslation: "白砂代表海或云，石代表岛或山。" },
          { text: "なぜ石が15個あるのですか？", translation: "为什么有15块石头？", response: "どの角度から見ても14個しか見えない仕組みです。", responseTranslation: "从任何角度看都只能看到14块的构造。" },
        ],
      },
      {
        npcText: "座ってゆっくりご覧ください。",
        npcTranslation: "请坐下来慢慢欣赏。",
        options: [
          { text: "静かですね。", translation: "很安静呢。", response: "瞑想の時間を過ごしてください。心が落ち着きます。", responseTranslation: "请度过冥想的时间。心会平静下来。" },
          { text: "何を考えて見ればいいですか？", translation: "想什么看比较好？", response: "無になることです。余計なことを考えないでください。", responseTranslation: "就是放空。请不要想多余的事。", wordLearned: { word: "瞑想", reading: "めいそう", meaning: "冥想" } },
        ],
      },
      {
        npcText: "侘び寂びを感じてください。",
        npcTranslation: "请感受侘寂。",
        options: [
          { text: "侘び寂びとは何ですか？", translation: "侘寂是什么？", response: "簡素の中に美しさを見つける心のあり方です。", responseTranslation: "是在简素中发现美的心灵方式。" },
          { text: "美しいです。", translation: "很美。", response: "あなたの心が感じているのです。", responseTranslation: "是你的心在感受。", wordLearned: { word: "簡素", reading: "かんそ", meaning: "简素" } },
        ],
      },
    ],
  },

  // 奈良 - 東大寺
  "東大寺": {
    attractionName: "東大寺",
    npc: { name: "奈良の僧侶", avatar: "🙏" },
    dialogues: [
      {
        npcText: "東大寺へようこそ！大仏様をお詣りください。",
        npcTranslation: "欢迎来到东大寺！请参拜大佛。",
        options: [
          { text: "大仏はどのくらい大きいですか？", translation: "大佛有多大？", response: "高さ15メートル、重さ500トンです。", responseTranslation: "高15米，重500吨。" },
          { text: "いつ建てられたのですか？", translation: "什么时候建的？", response: "752年に開眼供養が行われました。", responseTranslation: "752年举行了开眼供养。" },
        ],
      },
      {
        npcText: "大仏殿は世界最大の木造建築です。",
        npcTranslation: "大佛殿是世界最大的木造建筑。",
        options: [
          { text: "本当に木でできているのですか？", translation: "真的是木头做的吗？", response: "はい、釘を一本も使っていない伝統工法です。", responseTranslation: "是的，是不用一根钉子的传统工法。" },
          { text: "中に入れますか？", translation: "能进去吗？", response: "はい、中でお詣りできます。大仏様の近くまで行けます。", responseTranslation: "可以，可以在里面参拜。可以走到大佛附近。", wordLearned: { word: "伝統", reading: "でんとう", meaning: "传统" } },
        ],
      },
      {
        npcText: "大仏様の鼻の穴と同じ大きさの柱があります。",
        npcTranslation: "有和大佛鼻孔一样大的柱子。",
        options: [
          { text: "くぐってみてもいいですか？", translation: "可以试着钻过去吗？", response: "はい、無病息災のご利益があります。どうぞお試しください。", responseTranslation: "可以，有无病消灾的功德。请试试。" },
          { text: "小さく見えますね。", translation: "看起来很小呢。", response: "実際は大人でもくぐれます。驚かれますよ。", responseTranslation: "实际上大人也能钻过去。会让人惊讶哦。", wordLearned: { word: "無病", reading: "むびょう", meaning: "无病" } },
        ],
      },
    ],
  },

  // 奈良 - 春日大社
  "春日大社": {
    attractionName: "春日大社",
    npc: { name: "神官", avatar: "🦌" },
    dialogues: [
      {
        npcText: "春日大社へようこそ！鹿の使いが迎えています。",
        npcTranslation: "欢迎来到春日大社！鹿的使者在迎接。",
        options: [
          { text: "鹿がたくさんいますね。", translation: "有很多鹿呢。", response: "約1000頭が境内で暮らしています。", responseTranslation: "大约1000头在境内生活。" },
          { text: "鹿は神様なのですか？", translation: "鹿是神吗？", response: "武甕槌命が白鹿に乗って来たという伝説があります。", responseTranslation: "有传说武瓮槌命骑着白鹿而来。" },
        ],
      },
      {
        npcText: "釣灯笼が1000基以上あります。",
        npcTranslation: "有1000多座钓灯笼。",
        options: [
          { text: "いつ灯るのですか？", translation: "什么时候点灯？", response: "2月と8月に万燈籠が行われます。", responseTranslation: "2月和8月会举行万灯笼。" },
          { text: "きれいですね。", translation: "很美呢。", response: "幻想的な光景ですよ。ぜひ万燈籠の時期に来てください。", responseTranslation: "是幻想般的光景。请一定在万灯笼时期来。", wordLearned: { word: "幻想", reading: "げんそう", meaning: "幻想" } },
        ],
      },
      {
        npcText: "鹿せんべいをあげてみてください。",
        npcTranslation: "请试着喂鹿仙贝。",
        options: [
          { text: "鹿に食べられますか？", translation: "会被鹿吃吗？", response: "優しく食べますよ。でも噛まれないように注意してください。", responseTranslation: "会温柔地吃。但请注意不要被咬到。" },
          { text: "鹿はどこにいますか？", translation: "鹿在哪里？", response: "公園内にたくさんいます。すぐに見つかりますよ。", responseTranslation: "在公园里有很多。马上就能找到。", wordLearned: { word: "公園", reading: "こうえん", meaning: "公园" } },
        ],
      },
    ],
  },

  // 奈良 - 奈良公園
  "奈良公園": {
    attractionName: "奈良公園",
    npc: { name: "鹿せんべい売り", avatar: "🦌" },
    dialogues: [
      {
        npcText: "奈良公園へようこそ！鹿と触れ合えますよ。",
        npcTranslation: "欢迎来到奈良公园！可以和鹿接触哦。",
        options: [
          { text: "鹿に会いたいです。", translation: "想见鹿。", response: "すぐ近くにいます。鹿せんべいを持ってくださいね。", responseTranslation: "就在附近。请带着鹿仙贝。" },
          { text: "鹿は何頭いますか？", translation: "有多少头鹿？", response: "約1200頭が自由に暮らしています。", responseTranslation: "大约1200头自由地生活着。" },
        ],
      },
      {
        npcText: "鹿は国の天然記念物に指定されています。",
        npcTranslation: "鹿被指定为国家的天然纪念物。",
        options: [
          { text: "守られているのですね。", translation: "被保护着呢。", response: "はい、大切に見守られています。", responseTranslation: "是的，被珍重地守护着。" },
          { text: "餌をあげてもいいですか？", translation: "可以喂食吗？", response: "鹿せんべいをあげてください。他のものはあげないでください。", responseTranslation: "请给鹿仙贝。请不要给其他东西。", wordLearned: { word: "天然", reading: "てんねん", meaning: "天然" } },
        ],
      },
      {
        npcText: "公園内には多くの寺社があります。",
        npcTranslation: "公园内有很多寺庙神社。",
        options: [
          { text: "どこがおすすめですか？", translation: "哪里推荐？", response: "東大寺、春日大社、興福寺が有名です。", responseTranslation: "东大寺、春日大社、兴福寺很有名。" },
          { text: "一日で全部回れますか？", translation: "一天能全部逛完吗？", response: "ゆっくり回れば一日かかります。", responseTranslation: "慢慢逛的话需要一天。", wordLearned: { word: "寺社", reading: "じしゃ", meaning: "寺庙神社" } },
        ],
      },
    ],
  },

  // 奈良 - 興福寺
  "興福寺": {
    attractionName: "興福寺",
    npc: { name: "歴史ガイド", avatar: "📜" },
    dialogues: [
      {
        npcText: "興福寺へようこそ！五重塔がシンボルです。",
        npcTranslation: "欢迎来到兴福寺！五重塔是象征。",
        options: [
          { text: "五重塔は何メートルですか？", translation: "五重塔有多少米？", response: "約50メートルです。奈良の町からよく見えます。", responseTranslation: "大约50米。从奈良镇上也能看得很清楚。" },
          { text: "中に登れますか？", translation: "能登上去吗？", response: "特別公開時のみ登れます。普段は外からの鑑賞です。", responseTranslation: "只有特别公开时才能登上去。平时是从外面观赏。" },
        ],
      },
      {
        npcText: "阿修羅像が有名ですね。",
        npcTranslation: "阿修罗像很有名呢。",
        options: [
          { text: "国宝館にありますか？", translation: "在国宝馆吗？", response: "はい、国宝館に安置されています。", responseTranslation: "是的，安置在国宝馆。" },
          { text: "どんな顔ですか？", translation: "什么样的脸？", response: "三面六臂の姿で、若々しい表情をしています。", responseTranslation: "是三面六臂的姿态，有年轻的表情。", wordLearned: { word: "国宝", reading: "こくほう", meaning: "国宝" } },
        ],
      },
      {
        npcText: "藤原氏ゆかりの寺です。",
        npcTranslation: "是与藤原氏有缘的寺庙。",
        options: [
          { text: "藤原氏とは誰ですか？", translation: "藤原氏是谁？", response: "平安時代に栄えた貴族です。", responseTranslation: "是平安时代繁荣的贵族。" },
          { text: "歴史を感じますね。", translation: "能感受到历史呢。", response: "1300年の歴史があります。", responseTranslation: "有1300年的历史。", wordLearned: { word: "貴族", reading: "きぞく", meaning: "贵族" } },
        ],
      },
    ],
  },

  // 北海道 - 札幌時計台
  "札幌時計台": {
    attractionName: "札幌時計台",
    npc: { name: "北海道ガイド", avatar: "🏔️" },
    dialogues: [
      {
        npcText: "札幌時計台へようこそ！札幌のシンボルです。",
        npcTranslation: "欢迎来到札幌时计台！是札幌的象征。",
        options: [
          { text: "いつ建てられたのですか？", translation: "什么时候建的？", response: "1878年に建てられました。", responseTranslation: "建于1878年。" },
          { text: "時計は今も動いていますか？", translation: "时钟现在还在走吗？", response: "はい、今も時を刻んでいます。", responseTranslation: "是的，现在也在报时。" },
        ],
      },
      {
        npcText: "周りはビルに囲まれていますが、昔は広々としていました。",
        npcTranslation: "周围被高楼环绕，但以前很开阔。",
        options: [
          { text: "写真スポットはどこですか？", translation: "拍照地点在哪里？", response: "向かいのビルの上階がおすすめです。", responseTranslation: "推荐对面大楼的高层。" },
          { text: "中に入れますか？", translation: "能进去吗？", response: "はい、内部は資料館になっています。", responseTranslation: "可以，内部是资料馆。", wordLearned: { word: "時計台", reading: "とけいだい", meaning: "钟楼" } },
        ],
      },
      {
        npcText: "冬は雪まつりで賑わいます。",
        npcTranslation: "冬天因雪祭而热闹。",
        options: [
          { text: "雪まつりを見たいです。", translation: "想看雪祭。", response: "2月に行われます。大きな雪像が作られます。", responseTranslation: "在2月举行。会制作大雪雕。" },
          { text: "寒くないですか？", translation: "不冷吗？", response: "とても寒いです。暖かい服装で来てください。", responseTranslation: "非常冷。请穿暖和来。", wordLearned: { word: "雪まつり", reading: "ゆきまつり", meaning: "雪祭" } },
        ],
      },
    ],
  },

  // 北海道 - 小樽運河
  "小樽運河": {
    attractionName: "小樽運河",
    npc: { name: "ガラス職人", avatar: "🎨" },
    dialogues: [
      {
        npcText: "小樽運河へようこそ！レトロな雰囲気が魅力です。",
        npcTranslation: "欢迎来到小樽运河！魅力在于复古氛围。",
        options: [
          { text: "いつ建てられたのですか？", translation: "什么时候建的？", response: "1923年に完成しました。", responseTranslation: "1923年完工。" },
          { text: "倉庫群がきれいですね。", translation: "仓库群很美呢。", response: "石造りの倉庫が並びます。夜はライトアップされます。", responseTranslation: "石造仓库林立。夜晚会点灯。" },
        ],
      },
      {
        npcText: "ガラス工芸が有名ですね。",
        npcTranslation: "玻璃工艺很有名呢。",
        options: [
          { text: "お店はありますか？", translation: "有店吗？", response: "運河沿いにたくさんあります。お土産にも最適です。", responseTranslation: "运河沿岸有很多。作为礼物也最合适。" },
          { text: "体験できますか？", translation: "可以体验吗？", response: "ガラス作り体験ができます。世界に一つだけの作品を作れます。", responseTranslation: "可以体验玻璃制作。能制作世界上独一无二的作品。", wordLearned: { word: "工芸", reading: "こうげい", meaning: "工艺" } },
        ],
      },
      {
        npcText: "寿司も新鮮で美味しいですよ。",
        npcTranslation: "寿司也很新鲜美味哦。",
        options: [
          { text: "おすすめはありますか？", translation: "有推荐吗？", response: "ウニ、イクラ、カニがおすすめです。", responseTranslation: "推荐海胆、鲑鱼子、螃蟹。" },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "運河近くの寿司屋通りがおすすめです。", responseTranslation: "推荐运河附近的寿司屋街。", wordLearned: { word: "新鮮", reading: "しんせん", meaning: "新鲜" } },
        ],
      },
    ],
  },

  // 北海道 - 富良野ラベンダー畑
  "富良野ラベンダー畑": {
    attractionName: "富良野ラベンダー畑",
    npc: { name: "農家のおばちゃん", avatar: "💐" },
    dialogues: [
      {
        npcText: "富良野のラベンダー畑へようこそ！7月が見頃ですよ。",
        npcTranslation: "欢迎来到富良野的薰衣草田！7月是最佳观赏期。",
        options: [
          { text: "きれいに咲いていますね。", translation: "开得很漂亮呢。", response: "いい香りがしますでしょう。", responseTranslation: "能闻到好香味吧。" },
          { text: "いつまで咲いていますか？", translation: "开到什么时候？", response: "7月中旬から8月上旬までです。", responseTranslation: "从7月中旬到8月上旬。" },
        ],
      },
      {
        npcText: "ラベンダーソフトクリームをどうぞ！",
        npcTranslation: "请吃薰衣草冰淇淋！",
        options: [
          { text: "美味しいです！", translation: "很好吃！", response: "でしょう！ラベンダーの味がします。", responseTranslation: "对吧！能尝到薰衣草的味道。" },
          { text: "お土産はありますか？", translation: "有礼物吗？", response: "ラベンダーオイル、石鹸、ポプリがあります。", responseTranslation: "有薰衣草精油、肥皂、干花。", wordLearned: { word: "花畑", reading: "はなばたけ", meaning: "花田" } },
        ],
      },
      {
        npcText: "冬はスキーも楽しめます。",
        npcTranslation: "冬天也能享受滑雪。",
        options: [
          { text: "スキー場はありますか？", translation: "有滑雪场吗？", response: "富良野スキー場があります。初心者向けもあります。", responseTranslation: "有富良野滑雪场。也有适合初学者的。" },
          { text: "冬も来たいです。", translation: "冬天也想来。", response: "雪景色も美しいですよ。ぜひ来てください。", responseTranslation: "雪景也很美哦。请一定来。", wordLearned: { word: "冬", reading: "ふゆ", meaning: "冬天" } },
        ],
      },
    ],
  },
  "新宿": {
    attractionName: "新宿",
    npc: { name: "夜の街の案内人", avatar: "🌃" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。新宿へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到新宿。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "新宿は素晴らしい場所ですよ。", responseTranslation: "新宿是很棒的地方哦。" }
        ],
      },
      {
        npcText: "新宿は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "新宿是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "新宿には長い歴史があります。",
        npcTranslation: "新宿有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は新宿に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来新宿。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "心斎橋": {
    attractionName: "心斎橋",
    npc: { name: "ファッション好きの女子", avatar: "🛍️" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。心斎橋へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到心斎橋。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "心斎橋は素晴らしい場所ですよ。", responseTranslation: "心斎橋是很棒的地方哦。" }
        ],
      },
      {
        npcText: "心斎橋は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "心斎橋是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "心斎橋には長い歴史があります。",
        npcTranslation: "心斎橋有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は心斎橋に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来心斎橋。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "嵐山": {
    attractionName: "嵐山",
    npc: { name: "嵐山の船頭", avatar: "" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。嵐山へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到嵐山。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "嵐山は素晴らしい場所ですよ。", responseTranslation: "嵐山是很棒的地方哦。" }
        ],
      },
      {
        npcText: "嵐山は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "嵐山是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "嵐山には長い歴史があります。",
        npcTranslation: "嵐山有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は嵐山に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来嵐山。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "祇園": {
    attractionName: "祇園",
    npc: { name: "舞妓さん", avatar: "🌸" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。祇園へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到祇園。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "祇園は素晴らしい場所ですよ。", responseTranslation: "祇園是很棒的地方哦。" }
        ],
      },
      {
        npcText: "祇園は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "祇園是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "祇園には長い歴史があります。",
        npcTranslation: "祇園有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は祇園に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来祇園。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "函館山": {
    attractionName: "函館山",
    npc: { name: "函館山の案内人", avatar: "🌊" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。函館山へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到函館山。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "函館山は素晴らしい場所ですよ。", responseTranslation: "函館山是很棒的地方哦。" }
        ],
      },
      {
        npcText: "函館山は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "函館山是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "函館山には長い歴史があります。",
        npcTranslation: "函館山有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は函館山に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来函館山。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "旭山動物園": {
    attractionName: "旭山動物園",
    npc: { name: "動物園の飼育員", avatar: "🐧" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。旭山動物園へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到旭山動物園。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "旭山動物園は素晴らしい場所ですよ。", responseTranslation: "旭山動物園是很棒的地方哦。" }
        ],
      },
      {
        npcText: "旭山動物園は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "旭山動物園是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "旭山動物園には長い歴史があります。",
        npcTranslation: "旭山動物園有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は旭山動物園に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来旭山動物園。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "首里城": {
    attractionName: "首里城",
    npc: { name: "首里城のガイド", avatar: "🏯" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。首里城へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到首里城。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "首里城は素晴らしい場所ですよ。", responseTranslation: "首里城是很棒的地方哦。" }
        ],
      },
      {
        npcText: "首里城は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "首里城是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "首里城には長い歴史があります。",
        npcTranslation: "首里城有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は首里城に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来首里城。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "美ら海水族館": {
    attractionName: "美ら海水族館",
    npc: { name: "水族館のスタッフ", avatar: "🐋" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。美ら海水族館へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到美ら海水族館。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "美ら海水族館は素晴らしい場所ですよ。", responseTranslation: "美ら海水族館是很棒的地方哦。" }
        ],
      },
      {
        npcText: "美ら海水族館は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "美ら海水族館是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "美ら海水族館には長い歴史があります。",
        npcTranslation: "美ら海水族館有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は美ら海水族館に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来美ら海水族館。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "万座毛": {
    attractionName: "万座毛",
    npc: { name: "沖縄の漁師", avatar: "🌊" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。万座毛へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到万座毛。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "万座毛は素晴らしい場所ですよ。", responseTranslation: "万座毛是很棒的地方哦。" }
        ],
      },
      {
        npcText: "万座毛は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "万座毛是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "万座毛には長い歴史があります。",
        npcTranslation: "万座毛有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は万座毛に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来万座毛。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "国際通り": {
    attractionName: "国際通り",
    npc: { name: "国際通りの店員", avatar: "" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。国際通りへようこそ。",
        npcTranslation: "欢迎光临。欢迎来到国際通り。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "国際通りは素晴らしい場所ですよ。", responseTranslation: "国際通り是很棒的地方哦。" }
        ],
      },
      {
        npcText: "国際通りは多くの観光客が訪れる人気スポットです。",
        npcTranslation: "国際通り是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "国際通りには長い歴史があります。",
        npcTranslation: "国際通り有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は国際通りに来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来国際通り。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "青の洞窟": {
    attractionName: "青の洞窟",
    npc: { name: "ダイビングインストラクター", avatar: "🤿" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。青の洞窟へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到青の洞窟。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "青の洞窟は素晴らしい場所ですよ。", responseTranslation: "青の洞窟是很棒的地方哦。" }
        ],
      },
      {
        npcText: "青の洞窟は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "青の洞窟是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "青の洞窟には長い歴史があります。",
        npcTranslation: "青の洞窟有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は青の洞窟に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来青の洞窟。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "名古屋城": {
    attractionName: "名古屋城",
    npc: { name: "名古屋城のガイド", avatar: "🏯" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。名古屋城へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到名古屋城。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "名古屋城は素晴らしい場所ですよ。", responseTranslation: "名古屋城是很棒的地方哦。" }
        ],
      },
      {
        npcText: "名古屋城は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "名古屋城是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "名古屋城には長い歴史があります。",
        npcTranslation: "名古屋城有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は名古屋城に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来名古屋城。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "熱田神宮": {
    attractionName: "熱田神宮",
    npc: { name: "熱田神宮の神主", avatar: "⛩️" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。熱田神宮へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到熱田神宮。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "熱田神宮は素晴らしい場所ですよ。", responseTranslation: "熱田神宮是很棒的地方哦。" }
        ],
      },
      {
        npcText: "熱田神宮は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "熱田神宮是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "熱田神宮には長い歴史があります。",
        npcTranslation: "熱田神宮有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は熱田神宮に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来熱田神宮。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "大須商店街": {
    attractionName: "大須商店街",
    npc: { name: "大須の店員", avatar: "🛒" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。大須商店街へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到大須商店街。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "大須商店街は素晴らしい場所ですよ。", responseTranslation: "大須商店街是很棒的地方哦。" }
        ],
      },
      {
        npcText: "大須商店街は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "大須商店街是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "大須商店街には長い歴史があります。",
        npcTranslation: "大須商店街有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は大須商店街に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来大須商店街。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "栄": {
    attractionName: "栄",
    npc: { name: "栄の案内人", avatar: "🌆" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。栄へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到栄。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "栄は素晴らしい場所ですよ。", responseTranslation: "栄是很棒的地方哦。" }
        ],
      },
      {
        npcText: "栄は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "栄是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "栄には長い歴史があります。",
        npcTranslation: "栄有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は栄に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来栄。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "ポートメッセなごや": {
    attractionName: "ポートメッセなごや",
    npc: { name: "イベントスタッフ", avatar: "" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。ポートメッセなごやへようこそ。",
        npcTranslation: "欢迎光临。欢迎来到ポートメッセなごや。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "ポートメッセなごやは素晴らしい場所ですよ。", responseTranslation: "ポートメッセなごや是很棒的地方哦。" }
        ],
      },
      {
        npcText: "ポートメッセなごやは多くの観光客が訪れる人気スポットです。",
        npcTranslation: "ポートメッセなごや是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "ポートメッセなごやには長い歴史があります。",
        npcTranslation: "ポートメッセなごや有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日はポートメッセなごやに来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来ポートメッセなごや。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "神戸ポートタワー": {
    attractionName: "神戸ポートタワー",
    npc: { name: "ポートタワーのガイド", avatar: "" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。神戸ポートタワーへようこそ。",
        npcTranslation: "欢迎光临。欢迎来到神戸ポートタワー。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "神戸ポートタワーは素晴らしい場所ですよ。", responseTranslation: "神戸ポートタワー是很棒的地方哦。" }
        ],
      },
      {
        npcText: "神戸ポートタワーは多くの観光客が訪れる人気スポットです。",
        npcTranslation: "神戸ポートタワー是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "神戸ポートタワーには長い歴史があります。",
        npcTranslation: "神戸ポートタワー有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は神戸ポートタワーに来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来神戸ポートタワー。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "北野異人館": {
    attractionName: "北野異人館",
    npc: { name: "異人館の管理人", avatar: "🏠" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。北野異人館へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到北野異人館。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "北野異人館は素晴らしい場所ですよ。", responseTranslation: "北野異人館是很棒的地方哦。" }
        ],
      },
      {
        npcText: "北野異人館は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "北野異人館是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "北野異人館には長い歴史があります。",
        npcTranslation: "北野異人館有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は北野異人館に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来北野異人館。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "南京町": {
    attractionName: "南京町",
    npc: { name: "南京町の店員", avatar: "🥟" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。南京町へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到南京町。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "南京町は素晴らしい場所ですよ。", responseTranslation: "南京町是很棒的地方哦。" }
        ],
      },
      {
        npcText: "南京町は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "南京町是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "南京町には長い歴史があります。",
        npcTranslation: "南京町有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は南京町に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来南京町。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "有馬温泉": {
    attractionName: "有馬温泉",
    npc: { name: "温泉の女将", avatar: "♨️" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。有馬温泉へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到有馬温泉。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "有馬温泉は素晴らしい場所ですよ。", responseTranslation: "有馬温泉是很棒的地方哦。" }
        ],
      },
      {
        npcText: "有馬温泉は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "有馬温泉是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "有馬温泉には長い歴史があります。",
        npcTranslation: "有馬温泉有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は有馬温泉に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来有馬温泉。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "六甲山": {
    attractionName: "六甲山",
    npc: { name: "六甲山のガイド", avatar: "⛰️" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。六甲山へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到六甲山。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "六甲山は素晴らしい場所ですよ。", responseTranslation: "六甲山是很棒的地方哦。" }
        ],
      },
      {
        npcText: "六甲山は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "六甲山是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "六甲山には長い歴史があります。",
        npcTranslation: "六甲山有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は六甲山に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来六甲山。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "横浜ランドマークタワー": {
    attractionName: "横浜ランドマークタワー",
    npc: { name: "ランドマークのガイド", avatar: "🌆" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。横浜ランドマークタワーへようこそ。",
        npcTranslation: "欢迎光临。欢迎来到横浜ランドマークタワー。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "横浜ランドマークタワーは素晴らしい場所ですよ。", responseTranslation: "横浜ランドマークタワー是很棒的地方哦。" }
        ],
      },
      {
        npcText: "横浜ランドマークタワーは多くの観光客が訪れる人気スポットです。",
        npcTranslation: "横浜ランドマークタワー是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "横浜ランドマークタワーには長い歴史があります。",
        npcTranslation: "横浜ランドマークタワー有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は横浜ランドマークタワーに来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来横浜ランドマークタワー。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "中華街": {
    attractionName: "中華街",
    npc: { name: "中華街のシェフ", avatar: "" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。中華街へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到中華街。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "中華街は素晴らしい場所ですよ。", responseTranslation: "中華街是很棒的地方哦。" }
        ],
      },
      {
        npcText: "中華街は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "中華街是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "中華街には長い歴史があります。",
        npcTranslation: "中華街有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は中華街に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来中華街。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "みなとみらい": {
    attractionName: "みなとみらい",
    npc: { name: "みなとみらいの案内人", avatar: "⚓" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。みなとみらいへようこそ。",
        npcTranslation: "欢迎光临。欢迎来到みなとみらい。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "みなとみらいは素晴らしい場所ですよ。", responseTranslation: "みなとみらい是很棒的地方哦。" }
        ],
      },
      {
        npcText: "みなとみらいは多くの観光客が訪れる人気スポットです。",
        npcTranslation: "みなとみらい是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "みなとみらいには長い歴史があります。",
        npcTranslation: "みなとみらい有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日はみなとみらいに来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来みなとみらい。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "山下公園": {
    attractionName: "山下公園",
    npc: { name: "山下公園の散歩者", avatar: "🌹" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。山下公園へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到山下公園。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "山下公園は素晴らしい場所ですよ。", responseTranslation: "山下公園是很棒的地方哦。" }
        ],
      },
      {
        npcText: "山下公園は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "山下公園是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "山下公園には長い歴史があります。",
        npcTranslation: "山下公園有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は山下公園に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来山下公園。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "赤レンガ倉庫": {
    attractionName: "赤レンガ倉庫",
    npc: { name: "赤レンガのガイド", avatar: "🧱" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。赤レンガ倉庫へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到赤レンガ倉庫。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "赤レンガ倉庫は素晴らしい場所ですよ。", responseTranslation: "赤レンガ倉庫是很棒的地方哦。" }
        ],
      },
      {
        npcText: "赤レンガ倉庫は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "赤レンガ倉庫是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "赤レンガ倉庫には長い歴史があります。",
        npcTranslation: "赤レンガ倉庫有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は赤レンガ倉庫に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来赤レンガ倉庫。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "博多駅": {
    attractionName: "博多駅",
    npc: { name: "博多駅の駅員", avatar: "🚄" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。博多駅へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到博多駅。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "博多駅は素晴らしい場所ですよ。", responseTranslation: "博多駅是很棒的地方哦。" }
        ],
      },
      {
        npcText: "博多駅は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "博多駅是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "博多駅には長い歴史があります。",
        npcTranslation: "博多駅有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は博多駅に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来博多駅。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "太宰府天満宮": {
    attractionName: "太宰府天満宮",
    npc: { name: "太宰府のガイド", avatar: "📚" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。太宰府天満宮へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到太宰府天満宮。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "太宰府天満宮は素晴らしい場所ですよ。", responseTranslation: "太宰府天満宮是很棒的地方哦。" }
        ],
      },
      {
        npcText: "太宰府天満宮は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "太宰府天満宮是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "太宰府天満宮には長い歴史があります。",
        npcTranslation: "太宰府天満宮有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は太宰府天満宮に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来太宰府天満宮。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "屋台": {
    attractionName: "屋台",
    npc: { name: "屋台の親父", avatar: "🍜" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。屋台へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到屋台。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "屋台は素晴らしい場所ですよ。", responseTranslation: "屋台是很棒的地方哦。" }
        ],
      },
      {
        npcText: "屋台は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "屋台是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "屋台には長い歴史があります。",
        npcTranslation: "屋台有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は屋台に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来屋台。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "大濠公園": {
    attractionName: "大濠公園",
    npc: { name: "大濠公園の散歩者", avatar: "🌳" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。大濠公園へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到大濠公園。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "大濠公園は素晴らしい場所ですよ。", responseTranslation: "大濠公園是很棒的地方哦。" }
        ],
      },
      {
        npcText: "大濠公園は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "大濠公園是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "大濠公園には長い歴史があります。",
        npcTranslation: "大濠公園有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は大濠公園に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来大濠公園。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "マリンワールド": {
    attractionName: "マリンワールド",
    npc: { name: "マリンワールドのスタッフ", avatar: "" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。マリンワールドへようこそ。",
        npcTranslation: "欢迎光临。欢迎来到マリンワールド。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "マリンワールドは素晴らしい場所ですよ。", responseTranslation: "マリンワールド是很棒的地方哦。" }
        ],
      },
      {
        npcText: "マリンワールドは多くの観光客が訪れる人気スポットです。",
        npcTranslation: "マリンワールド是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "マリンワールドには長い歴史があります。",
        npcTranslation: "マリンワールド有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日はマリンワールドに来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来マリンワールド。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "大通公園": {
    attractionName: "大通公園",
    npc: { name: "大通公園のガイド", avatar: "" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。大通公園へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到大通公園。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "大通公園は素晴らしい場所ですよ。", responseTranslation: "大通公園是很棒的地方哦。" }
        ],
      },
      {
        npcText: "大通公園は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "大通公園是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "大通公園には長い歴史があります。",
        npcTranslation: "大通公園有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は大通公園に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来大通公園。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "さっぽろテレビ塔": {
    attractionName: "さっぽろテレビ塔",
    npc: { name: "テレビ塔の案内人", avatar: "" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。さっぽろテレビ塔へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到さっぽろテレビ塔。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "さっぽろテレビ塔は素晴らしい場所ですよ。", responseTranslation: "さっぽろテレビ塔是很棒的地方哦。" }
        ],
      },
      {
        npcText: "さっぽろテレビ塔は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "さっぽろテレビ塔是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "さっぽろテレビ塔には長い歴史があります。",
        npcTranslation: "さっぽろテレビ塔有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日はさっぽろテレビ塔に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来さっぽろテレビ塔。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "白い恋人パーク": {
    attractionName: "白い恋人パーク",
    npc: { name: "白い恋人のガイド", avatar: "🍫" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。白い恋人パークへようこそ。",
        npcTranslation: "欢迎光临。欢迎来到白い恋人パーク。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "白い恋人パークは素晴らしい場所ですよ。", responseTranslation: "白い恋人パーク是很棒的地方哦。" }
        ],
      },
      {
        npcText: "白い恋人パークは多くの観光客が訪れる人気スポットです。",
        npcTranslation: "白い恋人パーク是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "白い恋人パークには長い歴史があります。",
        npcTranslation: "白い恋人パーク有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は白い恋人パークに来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来白い恋人パーク。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "藻岩山": {
    attractionName: "藻岩山",
    npc: { name: "藻岩山のガイド", avatar: "🌄" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。藻岩山へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到藻岩山。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "藻岩山は素晴らしい場所ですよ。", responseTranslation: "藻岩山是很棒的地方哦。" }
        ],
      },
      {
        npcText: "藻岩山は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "藻岩山是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "藻岩山には長い歴史があります。",
        npcTranslation: "藻岩山有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は藻岩山に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来藻岩山。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "北海道神宮": {
    attractionName: "北海道神宮",
    npc: { name: "北海道神宮の神主", avatar: "️" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。北海道神宮へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到北海道神宮。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "北海道神宮は素晴らしい場所ですよ。", responseTranslation: "北海道神宮是很棒的地方哦。" }
        ],
      },
      {
        npcText: "北海道神宮は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "北海道神宮是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "北海道神宮には長い歴史があります。",
        npcTranslation: "北海道神宮有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は北海道神宮に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来北海道神宮。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "仙台城": {
    attractionName: "仙台城",
    npc: { name: "仙台城のガイド", avatar: "🏯" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。仙台城へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到仙台城。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "仙台城は素晴らしい場所ですよ。", responseTranslation: "仙台城是很棒的地方哦。" }
        ],
      },
      {
        npcText: "仙台城は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "仙台城是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "仙台城には長い歴史があります。",
        npcTranslation: "仙台城有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は仙台城に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来仙台城。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "瑞鳳殿": {
    attractionName: "瑞鳳殿",
    npc: { name: "瑞鳳殿の管理人", avatar: "⛩️" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。瑞鳳殿へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到瑞鳳殿。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "瑞鳳殿は素晴らしい場所ですよ。", responseTranslation: "瑞鳳殿是很棒的地方哦。" }
        ],
      },
      {
        npcText: "瑞鳳殿は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "瑞鳳殿是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "瑞鳳殿には長い歴史があります。",
        npcTranslation: "瑞鳳殿有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は瑞鳳殿に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来瑞鳳殿。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "松島": {
    attractionName: "松島",
    npc: { name: "松島の船頭", avatar: "🌊" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。松島へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到松島。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "松島は素晴らしい場所ですよ。", responseTranslation: "松島是很棒的地方哦。" }
        ],
      },
      {
        npcText: "松島は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "松島是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "松島には長い歴史があります。",
        npcTranslation: "松島有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は松島に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来松島。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "牛舌通り": {
    attractionName: "牛舌通り",
    npc: { name: "牛舌屋の主人", avatar: "🥩" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。牛舌通りへようこそ。",
        npcTranslation: "欢迎光临。欢迎来到牛舌通り。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "牛舌通りは素晴らしい場所ですよ。", responseTranslation: "牛舌通り是很棒的地方哦。" }
        ],
      },
      {
        npcText: "牛舌通りは多くの観光客が訪れる人気スポットです。",
        npcTranslation: "牛舌通り是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "牛舌通りには長い歴史があります。",
        npcTranslation: "牛舌通り有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は牛舌通りに来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来牛舌通り。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "定禅寺通り": {
    attractionName: "定禅寺通り",
    npc: { name: "定禅寺通りの案内人", avatar: "🌳" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。定禅寺通りへようこそ。",
        npcTranslation: "欢迎光临。欢迎来到定禅寺通り。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "定禅寺通りは素晴らしい場所ですよ。", responseTranslation: "定禅寺通り是很棒的地方哦。" }
        ],
      },
      {
        npcText: "定禅寺通りは多くの観光客が訪れる人気スポットです。",
        npcTranslation: "定禅寺通り是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "定禅寺通りには長い歴史があります。",
        npcTranslation: "定禅寺通り有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は定禅寺通りに来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来定禅寺通り。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "原爆ドーム": {
    attractionName: "原爆ドーム",
    npc: { name: "平和ガイド", avatar: "🕊️" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。原爆ドームへようこそ。",
        npcTranslation: "欢迎光临。欢迎来到原爆ドーム。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "原爆ドームは素晴らしい場所ですよ。", responseTranslation: "原爆ドーム是很棒的地方哦。" }
        ],
      },
      {
        npcText: "原爆ドームは多くの観光客が訪れる人気スポットです。",
        npcTranslation: "原爆ドーム是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "原爆ドームには長い歴史があります。",
        npcTranslation: "原爆ドーム有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は原爆ドームに来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来原爆ドーム。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "厳島神社": {
    attractionName: "厳島神社",
    npc: { name: "厳島神社の神主", avatar: "⛩️" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。厳島神社へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到厳島神社。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "厳島神社は素晴らしい場所ですよ。", responseTranslation: "厳島神社是很棒的地方哦。" }
        ],
      },
      {
        npcText: "厳島神社は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "厳島神社是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "厳島神社には長い歴史があります。",
        npcTranslation: "厳島神社有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は厳島神社に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来厳島神社。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "平和記念公園": {
    attractionName: "平和記念公園",
    npc: { name: "平和公園のガイド", avatar: "🕊️" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。平和記念公園へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到平和記念公園。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "平和記念公園は素晴らしい場所ですよ。", responseTranslation: "平和記念公園是很棒的地方哦。" }
        ],
      },
      {
        npcText: "平和記念公園は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "平和記念公園是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "平和記念公園には長い歴史があります。",
        npcTranslation: "平和記念公園有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は平和記念公園に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来平和記念公園。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "尾道": {
    attractionName: "尾道",
    npc: { name: "尾道の猫", avatar: "🐱" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。尾道へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到尾道。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "尾道は素晴らしい場所ですよ。", responseTranslation: "尾道是很棒的地方哦。" }
        ],
      },
      {
        npcText: "尾道は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "尾道是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "尾道には長い歴史があります。",
        npcTranslation: "尾道有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は尾道に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来尾道。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "宮島": {
    attractionName: "宮島",
    npc: { name: "宮島の鹿", avatar: "🦌" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。宮島へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到宮島。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "宮島は素晴らしい場所ですよ。", responseTranslation: "宮島是很棒的地方哦。" }
        ],
      },
      {
        npcText: "宮島は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "宮島是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "宮島には長い歴史があります。",
        npcTranslation: "宮島有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は宮島に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来宮島。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "若草山": {
    attractionName: "若草山",
    npc: { name: "若草山のガイド", avatar: "⛰️" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。若草山へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到若草山。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "若草山は素晴らしい場所ですよ。", responseTranslation: "若草山是很棒的地方哦。" }
        ],
      },
      {
        npcText: "若草山は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "若草山是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "若草山には長い歴史があります。",
        npcTranslation: "若草山有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は若草山に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来若草山。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "兼六園": {
    attractionName: "兼六園",
    npc: { name: "兼六園のガイド", avatar: "🌸" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。兼六園へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到兼六園。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "兼六園は素晴らしい場所ですよ。", responseTranslation: "兼六園是很棒的地方哦。" }
        ],
      },
      {
        npcText: "兼六園は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "兼六園是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "兼六園には長い歴史があります。",
        npcTranslation: "兼六園有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は兼六園に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来兼六園。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "金沢城": {
    attractionName: "金沢城",
    npc: { name: "金沢城のガイド", avatar: "🏯" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。金沢城へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到金沢城。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "金沢城は素晴らしい場所ですよ。", responseTranslation: "金沢城是很棒的地方哦。" }
        ],
      },
      {
        npcText: "金沢城は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "金沢城是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "金沢城には長い歴史があります。",
        npcTranslation: "金沢城有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は金沢城に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来金沢城。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "ひがし茶屋街": {
    attractionName: "ひがし茶屋街",
    npc: { name: "茶屋の女将", avatar: "🍵" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。ひがし茶屋街へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到ひがし茶屋街。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "ひがし茶屋街は素晴らしい場所ですよ。", responseTranslation: "ひがし茶屋街是很棒的地方哦。" }
        ],
      },
      {
        npcText: "ひがし茶屋街は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "ひがし茶屋街是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "ひがし茶屋街には長い歴史があります。",
        npcTranslation: "ひがし茶屋街有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日はひがし茶屋街に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来ひがし茶屋街。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "近江町市場": {
    attractionName: "近江町市場",
    npc: { name: "近江町市場の店員", avatar: "🦀" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。近江町市場へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到近江町市場。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "近江町市場は素晴らしい場所ですよ。", responseTranslation: "近江町市場是很棒的地方哦。" }
        ],
      },
      {
        npcText: "近江町市場は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "近江町市場是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "近江町市場には長い歴史があります。",
        npcTranslation: "近江町市場有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は近江町市場に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来近江町市場。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "21世紀美術館": {
    attractionName: "21世紀美術館",
    npc: { name: "美術館のスタッフ", avatar: "🎨" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。21世紀美術館へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到21世紀美術館。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "21世紀美術館は素晴らしい場所ですよ。", responseTranslation: "21世紀美術館是很棒的地方哦。" }
        ],
      },
      {
        npcText: "21世紀美術館は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "21世紀美術館是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "21世紀美術館には長い歴史があります。",
        npcTranslation: "21世紀美術館有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は21世紀美術館に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来21世紀美術館。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "鶴岡八幡宮": {
    attractionName: "鶴岡八幡宮",
    npc: { name: "鶴岡八幡宮の神主", avatar: "⛩️" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。鶴岡八幡宮へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到鶴岡八幡宮。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "鶴岡八幡宮は素晴らしい場所ですよ。", responseTranslation: "鶴岡八幡宮是很棒的地方哦。" }
        ],
      },
      {
        npcText: "鶴岡八幡宮は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "鶴岡八幡宮是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "鶴岡八幡宮には長い歴史があります。",
        npcTranslation: "鶴岡八幡宮有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は鶴岡八幡宮に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来鶴岡八幡宮。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "大仏": {
    attractionName: "大仏",
    npc: { name: "大仏のガイド", avatar: "🙏" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。大仏へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到大仏。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "大仏は素晴らしい場所ですよ。", responseTranslation: "大仏是很棒的地方哦。" }
        ],
      },
      {
        npcText: "大仏は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "大仏是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "大仏には長い歴史があります。",
        npcTranslation: "大仏有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は大仏に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来大仏。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "江ノ島": {
    attractionName: "江ノ島",
    npc: { name: "江ノ島の漁師", avatar: "🌊" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。江ノ島へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到江ノ島。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "江ノ島は素晴らしい場所ですよ。", responseTranslation: "江ノ島是很棒的地方哦。" }
        ],
      },
      {
        npcText: "江ノ島は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "江ノ島是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "江ノ島には長い歴史があります。",
        npcTranslation: "江ノ島有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は江ノ島に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来江ノ島。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "長谷寺": {
    attractionName: "長谷寺",
    npc: { name: "長谷寺の僧侶", avatar: "🌸" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。長谷寺へようこそ。",
        npcTranslation: "欢迎光临。欢迎来到長谷寺。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "長谷寺は素晴らしい場所ですよ。", responseTranslation: "長谷寺是很棒的地方哦。" }
        ],
      },
      {
        npcText: "長谷寺は多くの観光客が訪れる人気スポットです。",
        npcTranslation: "長谷寺是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "長谷寺には長い歴史があります。",
        npcTranslation: "長谷寺有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は長谷寺に来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来長谷寺。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },

  "小町通り": {
    attractionName: "小町通り",
    npc: { name: "小町通りの店員", avatar: "🛍️" },
    dialogues: [
      {
        npcText: "いらっしゃいませ。小町通りへようこそ。",
        npcTranslation: "欢迎光临。欢迎来到小町通り。",
        options: [
          { text: "ありがとうございます！", translation: "谢谢！", response: "どういたしまして。楽しんでくださいね。", responseTranslation: "不客气。请好好享受。" },
          { text: "ここはどんなところですか？", translation: "这里是什么样的地方？", response: "小町通りは素晴らしい場所ですよ。", responseTranslation: "小町通り是很棒的地方哦。" }
        ],
      },
      {
        npcText: "小町通りは多くの観光客が訪れる人気スポットです。",
        npcTranslation: "小町通り是许多游客来访的热门景点。",
        options: [
          { text: "見どころは何ですか？", translation: "看点是什么？", response: "たくさんの見どころがありますよ。", responseTranslation: "有很多看点哦。", wordLearned: { word: "人気", reading: "にんき", meaning: "受欢迎" } },
          { text: "いつがベストですか？", translation: "什么时候最好？", response: "朝早くか夕方がおすすめですよ。", responseTranslation: "推荐清晨或傍晚哦。" }
        ],
      },
      {
        npcText: "小町通りには長い歴史があります。",
        npcTranslation: "小町通り有悠久的历史。",
        options: [
          { text: "歴史について教えてください。", translation: "请告诉我历史。", response: "昔から多くの人に愛されてきました。", responseTranslation: "自古以来就被很多人喜爱。", wordLearned: { word: "歴史", reading: "れきし", meaning: "历史" } },
          { text: "面白い話はありますか？", translation: "有什么有趣的故事吗？", response: "たくさん面白い話がありますよ。", responseTranslation: "有很多有趣的故事哦。" }
        ],
      },
      {
        npcText: "この近くには美味しいお店がたくさんあります。",
        npcTranslation: "这附近有很多美味的店。",
        options: [
          { text: "おすすめは何ですか？", translation: "推荐什么？", response: "地元の名物をお試しください。", responseTranslation: "请品尝当地名物。", wordLearned: { word: "名物", reading: "めいぶつ", meaning: "名物" } },
          { text: "どこで食べられますか？", translation: "在哪里能吃？", response: "この周辺にたくさんお店があります。", responseTranslation: "这周边有很多店。" }
        ],
      },
      {
        npcText: "写真スポットをご存知ですか？",
        npcTranslation: "您知道拍照地点吗？",
        options: [
          { text: "どこがベストですか？", translation: "哪里最好？", response: "あそこが最高の写真スポットですよ。", responseTranslation: "那里是最好的拍照地点哦。" },
          { text: "写真を撮ってもいいですか？", translation: "可以拍照吗？", response: "もちろん！たくさん写真を撮ってください。", responseTranslation: "当然！请多拍些照片。", wordLearned: { word: "写真", reading: "しゃしん", meaning: "照片" } }
        ],
      },
      {
        npcText: "今日は小町通りに来てくれてありがとうございます。",
        npcTranslation: "今天谢谢您来小町通り。",
        options: [
          { text: "ありがとうございました！", translation: "谢谢！", response: "どういたしまして！また来てくださいね。", responseTranslation: "不客气！请再来哦。" },
          { text: "また来たいです。", translation: "想再来。", response: "お待ちしています！楽しい一日でした。", responseTranslation: "等您哦！是快乐的一天。", wordLearned: { word: "楽しい", reading: "たのしい", meaning: "快乐的" } }
        ],
      },
    ],
  },
};

// Helper function to get dialogue for an attraction
export function getAttractionDialogue(attractionName: string): AttractionDialogue | null {
  return ATTRACTION_DIALOGUES[attractionName] || null;
}
