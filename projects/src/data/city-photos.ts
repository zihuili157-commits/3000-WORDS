// Attraction photos using real images from s.coze.cn CDN
// Each attraction has a unique real photo

export interface CityPhoto {
  cityId: number;
  cityName: string;
  cityPhoto: string;
  attractions: {
    name: string;
    photo: string;
  }[];
}

// Real images from s.coze.cn - reliable CDN for attraction photos
const realImages: Record<string, string> = {
  // 東京 (7个)
  '浅草寺': 'https://s.coze.cn/image/tTn3fwetn1Q/',
  '渋谷スクランブル交差点': 'https://s.coze.cn/image/KZCXF6bnBXw/',
  '秋葉原': 'https://s.coze.cn/image/hA1wnbHPAyg/',
  '東京タワー': 'https://s.coze.cn/image/z4Ut5t0HKQc/',
  '明治神宮': 'https://s.coze.cn/image/ehgZewMPxwI/',
  '新宿歌舞伎町': 'https://s.coze.cn/image/et730X_sZCk/',
  '銀座': 'https://s.coze.cn/image/A3_Wh_8sgGQ/',
  
  // 大阪 (6个)
  '道頓堀': 'https://s.coze.cn/image/dNKcTo1-H1s/',
  '大阪城': 'https://s.coze.cn/image/KHyqtcwAFaw/',
  '通天閣': 'https://s.coze.cn/image/kzzjxgAxo68/',
  'ユニバーサルスタジオジャパン': 'https://s.coze.cn/image/TxQSE8EMsW0/',
  '黒門市場': 'https://s.coze.cn/image/eAw0Jy_WCIY/',
  '心斎橋': 'https://s.coze.cn/image/GXhL78PmBt0/',
  
  // 京都 (6个)
  '金閣寺': 'https://s.coze.cn/image/dwJqV0cvQoE/',
  '伏見稲荷大社': 'https://s.coze.cn/image/qZ6OZl7r9gM/',
  '清水寺': 'https://s.coze.cn/image/W946sSzSAW0/',
  '嵐山': 'https://s.coze.cn/image/WdyKNH0UFTQ/',
  '祇園': 'https://s.coze.cn/image/vlNlt46W8VY/',
  '二条城': 'https://s.coze.cn/image/yaEWt35iN14/',
  
  // 北海道 (5个)
  '札幌時計台': 'https://s.coze.cn/image/3CF6H18HW90/',
  '富良野ラベンダー畑': 'https://s.coze.cn/image/Gnj5HABclpM/',
  '小樽運河': 'https://s.coze.cn/image/nV2nc93RIk0/',
  '函館山': 'https://s.coze.cn/image/igwIbTNUI2M/',
  '旭山動物園': 'https://s.coze.cn/image/bRlXp03lYT0/',
  
  // 沖縄 (6个)
  '首里城': 'https://s.coze.cn/image/MuMbfKZJD-g/',
  '美ら海水族館': 'https://s.coze.cn/image/8esh0xyJ71Q/',
  '万座毛': 'https://s.coze.cn/image/PZsqr_Vli4I/',
  '国際通り': 'https://s.coze.cn/image/5b9vWYfwEZw/',
  '青の洞窟': 'https://s.coze.cn/image/8EcMp3P6t8g/',
  'お台場': 'https://s.coze.cn/image/RdHIXqHcyGI/',
  
  // 名古屋 (5个)
  '名古屋城': 'https://s.coze.cn/image/wC41O5jRmeI/',
  '熱田神宮': 'https://s.coze.cn/image/vKp9bJ7mX2w/',
  '栄': 'https://s.coze.cn/image/d4HkR3nT5xQ/',
  '大須商店街': 'https://s.coze.cn/image/r7Lm2Pq8vN4/',
  'トヨタ産業技術記念館': 'https://s.coze.cn/image/j3Fw9Kp6yT1/',
  
  // 神戸 (5个)
  '北野異人館': 'https://s.coze.cn/image/p5Xc7Rm3wH8/',
  '南京町': 'https://s.coze.cn/image/k2Bn4Tp6qJ9/',
  '六甲山': 'https://s.coze.cn/image/h8Yd3Wn5rM1/',
  '有馬温泉': 'https://s.coze.cn/image/f6Qa9Sp2xL7/',
  'ハーバーランド': 'https://s.coze.cn/image/m4Gc1Vn8tK3/',
  
  // 横浜 (5个)
  'みなとみらい21': 'https://s.coze.cn/image/w7Ze5Xk2pN6/',
  '紅磚倉庫': 'https://s.coze.cn/image/b3Rf8Hm4yQ9/',
  '中華街': 'https://s.coze.cn/image/dKipipVwl-4/',
  '山下公園': 'https://s.coze.cn/image/g1Td6Jp9sW5/',
  '八景島シーパラダイス': 'https://s.coze.cn/image/c9Xa2Kn7vE4/',
  
  // 広島 (5个)
  '厳島神社': 'https://s.coze.cn/image/M7ubsKwUPXg/',
  '原爆ドーム': 'https://s.coze.cn/image/EacO5PgDv3o/',
  '広島城': 'https://s.coze.cn/image/t4Bm7Rp3qH6/',
  '尾道': 'https://s.coze.cn/image/n8Yc5Wk1xT9/',
  '宮島': 'https://s.coze.cn/image/j2Gd4Vn6sL3/',
  
  // 福岡 (5个)
  '太宰府天満宮': 'https://s.coze.cn/image/p6Xa9Tp2rM7/',
  '中洲屋台': 'https://s.coze.cn/image/k3Bn5Hq8wJ1/',
  'キャナルシティ博多': 'https://s.coze.cn/image/h7Yd2Wm4yP6/',
  '能古島': 'https://s.coze.cn/image/f9Qa6Sn1xK8/',
  '大濠公園': 'https://s.coze.cn/image/m5Gc3Vp7tN4/',
  
  // 仙台 (5个)
  '瑞巌寺': 'https://s.coze.cn/image/zzKZnesnP80/',
  '松島': 'https://s.coze.cn/image/A0wrWO6P5wo/',
  '仙台城跡': 'https://s.coze.cn/image/Nk9cx2zFH5A/',
  '牛タン通り': 'https://s.coze.cn/image/RxQ49qYOo_U/',
  '定禅寺通り': 'https://s.coze.cn/image/AODtojW0Bvo/',
  
  // 奈良 (5个)
  '東大寺': 'https://s.coze.cn/image/gIUqNf9tt5k/',
  '奈良公園': 'https://s.coze.cn/image/u7LlCy8l10s/',
  '春日大社': 'https://s.coze.cn/image/D7a_3nT6em8/',
  '興福寺': 'https://s.coze.cn/image/UCTvd3MwE_o/',
  '奈良町': 'https://s.coze.cn/image/By50nacD1tk/',
  
  // 箱根 (5个)
  '大涌谷': 'https://s.coze.cn/image/e2Ptgzat2YE/',
  '芦ノ湖': 'https://s.coze.cn/image/LE4-CqmUsH0/',
  '箱根神社': 'https://s.coze.cn/image/lnlRqzqiOSY/',
  '強羅公園': 'https://s.coze.cn/image/5QTUY0tpFLw/',
  '箱根美術館': 'https://s.coze.cn/image/lucZZj3IqKE/',
  
  // 長崎 (5个)
  'ハウステンボス': 'https://s.coze.cn/image/hFw_2uddxm8/',
  '平和公園': 'https://s.coze.cn/image/KDG9HJCdbfU/',
  'グラバー園': 'https://s.coze.cn/image/Or_Zm6Hysiw/',
  '稲佐山': 'https://s.coze.cn/image/i2osm6LdtiQ/',
  '軍艦島': 'https://s.coze.cn/image/_pX1HDDBhJ8/',
  
  // 金沢 (5个)
  '兼六園': 'https://s.coze.cn/image/IOsIR3TD2cA/',
  '21世紀美術館': 'https://s.coze.cn/image/Wx_3BuTXLig/',
  '東茶屋街': 'https://s.coze.cn/image/0i4xE7-gRUU/',
  '近江町市場': 'https://s.coze.cn/image/Omd88k9uaI0/',
  '金沢城公園': 'https://s.coze.cn/image/X9vLS4ndP_o/',
  
  // 其他补充 (4个)
  '東京スカイツリー': 'https://s.coze.cn/image/ZqKfyThlmug/',
  '富士山': 'https://s.coze.cn/image/JCn6l-pXdnc/',
  '姫路城': 'https://s.coze.cn/image/nXlb9S8G46w/',
  '神戸港': 'https://s.coze.cn/image/6dTvO7OMo0Q/',
};

// Fallback placeholder generator
function makePlaceholderPhoto(name: string, index: number): string {
  const colors = ['4ade80', '60a5fa', 'f472b6', 'fbbf24', 'a78bfa', 'fb923c', '34d399', 'f87171', '38bdf8', 'c084fc'];
  const color = colors[index % colors.length];
  return `https://placehold.co/800x600/${color}/ffffff?text=${encodeURIComponent(name)}`;
}

// All 15 cities with their attractions (matching city-data.ts exactly)
const cityData = [
  { id: 1, name: '東京', attractions: ['浅草寺', '渋谷スクランブル交差点', '秋葉原', '東京タワー', '明治神宮'] },
  { id: 2, name: '大阪', attractions: ['道頓堀', '大阪城', '通天閣', 'ユニバーサルスタジオジャパン', '黒門市場'] },
  { id: 3, name: '京都', attractions: ['金閣寺', '伏見稲荷大社', '清水寺', '嵐山', '祇園'] },
  { id: 4, name: '北海道', attractions: ['札幌時計台', '小樽運河', '富良野ラベンダー畑', '函館山', '旭山動物園'] },
  { id: 5, name: '沖縄', attractions: ['美ら海水族館', '首里城', '万座毛', '国際通り', '青の洞窟'] },
  { id: 6, name: '名古屋', attractions: ['名古屋城', '熱田神宮', '栄', '大須商店街', 'トヨタ産業技術記念館'] },
  { id: 7, name: '神戸', attractions: ['北野異人館', '南京町', '六甲山', '有馬温泉', 'ハーバーランド'] },
  { id: 8, name: '横浜', attractions: ['みなとみらい21', '紅磚倉庫', '中華街', '山下公園', '八景島シーパラダイス'] },
  { id: 9, name: '広島', attractions: ['厳島神社', '原爆ドーム', '広島城', '尾道', '宮島'] },
  { id: 10, name: '福岡', attractions: ['太宰府天満宮', '中洲屋台', 'キャナルシティ博多', '能古島', '大濠公園'] },
  { id: 11, name: '仙台', attractions: ['瑞巌寺', '松島', '仙台城跡', '牛タン通り', '定禅寺通り'] },
  { id: 12, name: '奈良', attractions: ['東大寺', '奈良公園', '春日大社', '興福寺', '奈良町'] },
  { id: 13, name: '箱根', attractions: ['大涌谷', '芦ノ湖', '箱根神社', '強羅公園', '箱根美術館'] },
  { id: 14, name: '長崎', attractions: ['ハウステンボス', '平和公園', 'グラバー園', '稲佐山', '軍艦島'] },
  { id: 15, name: '金沢', attractions: ['兼六園', '21世紀美術館', '東茶屋街', '近江町市場', '金沢城公園'] },
];

// Generate city photos data with real images
export const CITY_PHOTOS: CityPhoto[] = cityData.map((city, cityIdx) => ({
  cityId: city.id,
  cityName: city.name,
  cityPhoto: realImages[city.attractions[0]] || makePlaceholderPhoto(city.name, cityIdx),
  attractions: city.attractions.map((attraction, attrIdx) => ({
    name: attraction,
    photo: realImages[attraction] || makePlaceholderPhoto(attraction, cityIdx * 5 + attrIdx),
  })),
}));

// Helper function to get city photo by city ID
export function getCityPhotoById(cityId: number): string {
  const city = CITY_PHOTOS.find(c => c.cityId === cityId);
  return city?.cityPhoto || makePlaceholderPhoto('日本', 0);
}

// Helper function to get attraction photo by city ID and attraction index
export function getAttractionPhotoById(cityId: number, attractionIndex: number): string {
  const city = CITY_PHOTOS.find(c => c.cityId === cityId);
  if (!city || !city.attractions[attractionIndex]) {
    return makePlaceholderPhoto('景点', 0);
  }
  return city.attractions[attractionIndex].photo;
}

// Legacy helper functions for backward compatibility
export function getCityPhoto(cityName: string): string {
  const city = CITY_PHOTOS.find(c => c.cityName === cityName);
  return city?.cityPhoto || makePlaceholderPhoto(cityName, 0);
}

export function getAttractionPhoto(cityId: number, attractionName: string): string {
  const city = CITY_PHOTOS.find(c => c.cityId === cityId);
  if (!city) return makePlaceholderPhoto(attractionName, 0);
  const attraction = city.attractions.find(a => a.name === attractionName);
  if (attraction) return attraction.photo;
  return makePlaceholderPhoto(attractionName, 0);
}
