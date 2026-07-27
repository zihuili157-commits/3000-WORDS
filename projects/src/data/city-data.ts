// City exploration data for Japanese adventure game

export interface Attraction {
  name: string;
  intro: string;
  longIntro?: string;
  theme: string;
  photoKeyword?: string;
}

export interface City {
  id: number;
  name: string;
  emoji: string;
  region: string;
  intro: string;
  longIntro?: string;
  photoKeyword?: string;
  attractions: Attraction[];
}

export interface NPC {
  type: string;
  name: string;
  emoji: string;
  theme: string;
  greeting: string;
}

export interface CityData {
  cities: City[];
  npcs: NPC[];
}

export const CITY_DATA: CityData = {
  cities: [
    {
      id: 1,
      name: "東京",
      emoji: "🗼",
      region: "関東",
      intro: "日本の首都。政治・経済・文化の中心地で、世界最大級の都市圏を形成する。",
      attractions: [
        {
          name: "浅草寺",
          intro: "東京最古の寺院。雷門の巨大な赤ちょうちんが有名。",
          theme: "歴史・文化",
        },
        {
          name: "渋谷スクランブル交差点",
          intro: "世界で最も人の往来が多い交差点。",
          theme: "都市",
        },
        {
          name: "秋葉原",
          intro: "アニメ・ゲーム・電子機器の聖地。",
          theme: "ポップカルチャー",
        },
        {
          name: "東京タワー",
          intro: "1958年完成、高さ333mのシンボルタワー。",
          theme: "ランドマーク",
        },
        {
          name: "明治神宮",
          intro: "渋谷にある大きな神社。自然に囲まれた神聖な空間。",
          theme: "神社",
        },
      ],
    },
    {
      id: 2,
      name: "大阪",
      emoji: "🐙",
      region: "関西",
      intro: "「食い倒れの街」。たこ焼きやお好み焼きなど、グルメの天堂。",
      attractions: [
        {
          name: "道頓堀",
          intro: "大阪最大の繁華街。グリコの看板が有名。",
          theme: "グルメ",
        },
        {
          name: "大阪城",
          intro: "豊臣秀吉が建てた壮大な城。",
          theme: "歴史",
        },
        {
          name: "通天閣",
          intro: "新世界のシンボルタワー。串カツの街。",
          theme: "ランドマーク",
        },
        {
          name: "ユニバーサルスタジオジャパン",
          intro: "世界的テーマパーク。",
          theme: "エンタメ",
        },
        {
          name: "黒門市場",
          intro: "「大阪の台所」と呼ばれる市場。",
          theme: "市場",
        },
      ],
    },
    {
      id: 3,
      name: "京都",
      emoji: "⛩️",
      region: "関西",
      intro: "794年から1868年まで日本の首都。寺院・神社・庭園が数多く残る古都。",
      attractions: [
        {
          name: "金閣寺",
          intro: "金箔で覆われた壮麗な禅寺。",
          theme: "寺院",
        },
        {
          name: "伏見稲荷大社",
          intro: "千本鳥居で有名な神社。",
          theme: "神社",
        },
        {
          name: "清水寺",
          intro: "京都東山の断崖に建つ名刹。",
          theme: "寺院",
        },
        {
          name: "嵐山",
          intro: "竹林の小径が美しい風光明媚な地域。",
          theme: "自然",
        },
        {
          name: "祇園",
          intro: "伝統的な花街。芸妓文化の中心地。",
          theme: "文化",
        },
      ],
    },
    {
      id: 4,
      name: "北海道",
      emoji: "🏔️",
      region: "北海道",
      intro: "日本最北の島。雄大な自然と新鮮な海鮮、スキーが有名。",
      attractions: [
        {
          name: "札幌時計台",
          intro: "札幌のシンボル。1878年建設。",
          theme: "歴史",
        },
        {
          name: "小樽運河",
          intro: "レトロな倉庫が並ぶ運河。ガラス工芸が有名。",
          theme: "景観",
        },
        {
          name: "富良野ラベンダー畑",
          intro: "夏に紫色のラベンダーが一面に咲く。",
          theme: "自然",
        },
        {
          name: "函館山",
          intro: "世界三大夜景の一つ。",
          theme: "夜景",
        },
        {
          name: "旭山動物園",
          intro: "企鹅散步闻名的动物园。",
          theme: "動物",
        },
      ],
    },
    {
      id: 5,
      name: "沖縄",
      emoji: "🌺",
      region: "沖縄",
      intro: "日本最南端の県。美しい海と独自の文化を持つリゾート地。",
      attractions: [
        {
          name: "美ら海水族館",
          intro: "世界最大級の水族館。ジンベエザメが有名。",
          theme: "水族館",
        },
        {
          name: "首里城",
          intro: "琉球王国の王城。独特の建築様式。",
          theme: "歴史",
        },
        {
          name: "万座毛",
          intro: "象の鼻のような断崖絶壁。",
          theme: "自然",
        },
        {
          name: "国際通り",
          intro: "那覇のメインストリート。お土産店が並ぶ。",
          theme: "ショッピング",
        },
        {
          name: "青の洞窟",
          intro: "真栄田岬にある神秘的な洞窟。",
          theme: "ダイビング",
        },
      ],
    },
    {
      id: 6,
      name: "名古屋",
      emoji: "🏯",
      region: "中部",
      intro: "中部地方の中心都市。産業都市であり、歴史文化も豊か。",
      attractions: [
        {
          name: "名古屋城",
          intro: "徳川家康が築城。金鯱がシンボル。",
          theme: "城",
        },
        {
          name: "熱田神宮",
          intro: "草薙剣を祀る由緒ある神社。",
          theme: "神社",
        },
        {
          name: "栄",
          intro: "名古屋最大の繁華街。",
          theme: "ショッピング",
        },
        {
          name: "大須商店街",
          intro: "賑やかなアーケード街。",
          theme: "商店街",
        },
        {
          name: "トヨタ産業技術記念館",
          intro: "自動車産業の歴史を展示。",
          theme: "産業",
        },
      ],
    },
    {
      id: 7,
      name: "神戸",
      emoji: "🥩",
      region: "関西",
      intro: "港町として国際色豊かな都市。神戸ビーフが世界的に有名。",
      attractions: [
        {
          name: "北野異人館",
          intro: "明治時代の外国人居住地区。",
          theme: "歴史",
        },
        {
          name: "南京町",
          intro: "日本三大中華街の一つ。",
          theme: "グルメ",
        },
        {
          name: "六甲山",
          intro: "夜景が美しい山。",
          theme: "自然",
        },
        {
          name: "有馬温泉",
          intro: "日本三古湯の一つ。",
          theme: "温泉",
        },
        {
          name: "ハーバーランド",
          intro: "港周辺のモダンな商業地区。",
          theme: "商業",
        },
      ],
    },
    {
      id: 8,
      name: "横浜",
      emoji: "🚢",
      region: "関東",
      intro: "日本最大の港町。異国文化と近代都市が融合する。",
      attractions: [
        {
          name: "みなとみらい21",
          intro: "港未来の近代的ウォーターフロント。",
          theme: "都市",
        },
        {
          name: "紅磚倉庫",
          intro: "明治時代のレンガ造り倉庫。",
          theme: "歴史",
        },
        {
          name: "中華街",
          intro: "日本最大の中華街。",
          theme: "グルメ",
        },
        {
          name: "山下公園",
          intro: "港を見渡す美しい公園。",
          theme: "公園",
        },
        {
          name: "八景島シーパラダイス",
          intro: "テーマパーク型の水族館。",
          theme: "水族館",
        },
      ],
    },
    {
      id: 9,
      name: "広島",
      emoji: "🕊️",
      region: "中国",
      intro: "平和の象徴としての歴史を持つ都市。お好み焼きが有名。",
      attractions: [
        {
          name: "厳島神社",
          intro: "海に浮かぶ大鳥居で有名。世界遺産。",
          theme: "神社",
        },
        {
          name: "原爆ドーム",
          intro: "平和記念公園のシンボル。",
          theme: "平和",
        },
        {
          name: "広島城",
          intro: "鯉城と呼ばれる美しい城。",
          theme: "城",
        },
        {
          name: "尾道",
          intro: "坂の多い港町。猫が多いことで有名。",
          theme: "景観",
        },
        {
          name: "宮島",
          intro: "鹿と紅葉饅頭が有名な島の町。",
          theme: "島",
        },
      ],
    },
    {
      id: 10,
      name: "福岡",
      emoji: "🍜",
      region: "九州",
      intro: "九州の玄関口。屋台文化と博多ラーメンが有名。",
      attractions: [
        {
          name: "太宰府天満宮",
          intro: "学問の神様を祀る神社。梅ヶ枝餅が名物。",
          theme: "神社",
        },
        {
          name: "中洲屋台",
          intro: "博多の屋台街。ラーメンやもつ鍋が人気。",
          theme: "グルメ",
        },
        {
          name: "キャナルシティ博多",
          intro: " shopping・エンタメの複合施設。",
          theme: "商業",
        },
        {
          name: "能古島",
          intro: "福岡近海の美しい島。",
          theme: "自然",
        },
        {
          name: "大濠公園",
          intro: "福岡市中心部の大きな公園。",
          theme: "公園",
        },
      ],
    },
    {
      id: 11,
      name: "仙台",
      emoji: "🎋",
      region: "東北",
      intro: "伊達政宗の城下町。牛タンと七夕祭りが有名。",
      attractions: [
        {
          name: "瑞巌寺",
          intro: "伊達政宗が再建した臨済宗の寺院。",
          theme: "寺院",
        },
        {
          name: "松島",
          intro: "日本三景の一つ。260の島々。",
          theme: "景観",
        },
        {
          name: "仙台城跡",
          intro: "伊達政宗の居城跡。",
          theme: "歴史",
        },
        {
          name: "牛タン通り",
          intro: "厚切り牛タンが名物の通り。",
          theme: "グルメ",
        },
        {
          name: "定禅寺通り",
          intro: "ケヤキ並木の美しい大通り。",
          theme: "景観",
        },
      ],
    },
    {
      id: 12,
      name: "奈良",
      emoji: "🦌",
      region: "関西",
      intro: "710年に日本で最初に造られた本格的な首都。鹿と大仏で有名。",
      attractions: [
        {
          name: "東大寺",
          intro: "世界最大の木造建築。大仏が安置。",
          theme: "寺院",
        },
        {
          name: "奈良公園",
          intro: "1000頭以上の鹿が自由に暮らす公園。",
          theme: "自然",
        },
        {
          name: "春日大社",
          intro: "3000基の灯篭が並ぶ神社。",
          theme: "神社",
        },
        {
          name: "興福寺",
          intro: "五重塔が有名な古寺。",
          theme: "寺院",
        },
        {
          name: "奈良町",
          intro: "伝統的な町並みが残る地区。",
          theme: "歴史",
        },
      ],
    },
    {
      id: 13,
      name: "箱根",
      emoji: "♨️",
      region: "関東",
      intro: "東京から近い温泉リゾート地。富士山の絶景が楽しめる。",
      attractions: [
        {
          name: "大涌谷",
          intro: "火山活動が活発な谷。黒たまごが名物。",
          theme: "自然",
        },
        {
          name: "芦ノ湖",
          intro: "箱根のカルデラ湖。海賊船が運行。",
          theme: "湖",
        },
        {
          name: "箱根神社",
          intro: "芦ノ湖畔に佇む神社。",
          theme: "神社",
        },
        {
          name: "強羅公園",
          intro: "フランス式整型庭園。",
          theme: "庭園",
        },
        {
          name: "箱根美術館",
          intro: "日本最古の美術館の一つ。",
          theme: "美術館",
        },
      ],
    },
    {
      id: 14,
      name: "長崎",
      emoji: "🌊",
      region: "九州",
      intro: "鎖国時代も海外と交流していた港町。異国文化が色濃く残る。",
      attractions: [
        {
          name: "ハウステンボス",
          intro: "オランダの街並みを再現したテーマパーク。",
          theme: "テーマパーク",
        },
        {
          name: "平和公園",
          intro: "原爆の平和を祈る公園。",
          theme: "平和",
        },
        {
          name: "グラバー園",
          intro: "異人館が並ぶ展望庭園。",
          theme: "歴史",
        },
        {
          name: "稲佐山",
          intro: "世界新三大夜景の一つ。",
          theme: "夜景",
        },
        {
          name: "軍艦島",
          intro: "端島。廃墟となった鉱山の島。世界遺産。",
          theme: "世界遺産",
        },
      ],
    },
    {
      id: 15,
      name: "金沢",
      emoji: "🎨",
      region: "中部",
      intro: "戦災を免れた城下町。伝統工芸と日本庭園が美しい。",
      attractions: [
        {
          name: "兼六園",
          intro: "日本三名園の一つ。四季折々の美しさ。",
          theme: "庭園",
        },
        {
          name: "21世紀美術館",
          intro: "現代アートの美術館。レアンドロのプールが有名。",
          theme: "美術館",
        },
        {
          name: "東茶屋街",
          intro: "江戸時代の茶屋街の面影が残る。",
          theme: "歴史",
        },
        {
          name: "近江町市場",
          intro: "「金沢の台所」。海鮮が豊富。",
          theme: "市場",
        },
        {
          name: "金沢城公園",
          intro: "前田利家の居城跡。",
          theme: "城",
        },
      ],
    },
  ],
  npcs: [
    {
      type: "restaurant",
      name: "料理人",
      emoji: "👨‍🍳",
      theme: "食べ物・食事",
      greeting: "いらっしゃいませ！ご注文は何にしますか？",
    },
    {
      type: "taxi",
      name: "タクシー運転手",
      emoji: "🚕",
      theme: "交通・方向",
      greeting: "どこまで行かれますか？",
    },
    {
      type: "hotel",
      name: "ホテルの受付",
      emoji: "🏨",
      theme: "宿泊・予約",
      greeting: "ようこそ！ご予約ですか？",
    },
    {
      type: "shop",
      name: "店の店員",
      emoji: "🛍️",
      theme: "買い物・値段",
      greeting: "いらっしゃい！何をお探しですか？",
    },
    {
      type: "guide",
      name: "案内人",
      emoji: "🧭",
      theme: "観光・歴史",
      greeting: "この場所の説明をしましょうか？",
    },
    {
      type: "student",
      name: "学生",
      emoji: "🎒",
      theme: "学校・勉強",
      greeting: "こんにちは！一緒に勉強しませんか？",
    },
    {
      type: "doctor",
      name: "医者",
      emoji: "👨‍⚕️",
      theme: "体・健康",
      greeting: "どこか調子が悪いですか？",
    },
    {
      type: "farmer",
      name: "農家の人",
      emoji: "👨‍🌾",
      theme: "自然・食べ物",
      greeting: "今日はいい天気ですね！",
    },
    {
      type: "artist",
      name: "芸術家",
      emoji: "🎨",
      theme: "文化・芸術",
      greeting: "美しいものですね。何が違いますか？",
    },
    {
      type: "police",
      name: "警察官",
      emoji: "👮",
      theme: "安全・道案内",
      greeting: "何かお困りですか？",
    },
  ],
};

// Merge long intros from city-extended data
import { CITY_EXTENDED_DATA } from "./city-extended";

const extendedMap = new Map(CITY_EXTENDED_DATA.map(e => [e.id, e]));

// Enrich cities with long intros
CITY_DATA.cities = CITY_DATA.cities.map(city => {
  const ext = extendedMap.get(city.id);
  if (ext) {
    city.longIntro = ext.longIntro;
    city.attractions = city.attractions.map(attr => {
      const attrExt = ext.attractions.find(a => a.name === attr.name);
      if (attrExt) {
        attr.longIntro = attrExt.longIntro;
      }
      return attr;
    });
  }
  return city;
});

export default CITY_DATA;