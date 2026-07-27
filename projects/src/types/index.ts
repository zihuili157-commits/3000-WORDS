// 单词类型定义
export interface Word {
  id: number;
  japanese: string;
  kana: string;
  romaji: string;
  pos: string;
  meaning_en: string;
  meaning_zh?: string;  // 可选，兼容旧数据
  meaning_cn?: string;  // 新增，支持用户数据格式
  examples?: ExampleSentence[];
  example_sentences?: ExampleSentence[];  // 新增，支持用户数据格式
  conjugations?: WordConjugations;  // 语尾变形数据
  example?: WordExample;  // 单个例句（新格式）
}

// 单词例句（新格式）
export interface WordExample {
  jp: string;    // 日文原文
  kana: string;  // 假名标注
  cn: string;    // 中文翻译
}

// 单词变形数据结构
export interface WordConjugations {
  [key: string]: {
    form: string;   // 变形后的词形
    desc: string;   // 变形说明
  };
}

// 带变形的例句
export interface ExampleSentence {
  japanese: string;
  kana: string;
  chinese: string;
  scene: string;
  conjugations?: Conjugation[];
}

// 语尾变形
export interface Conjugation {
  form: string;     // 如 "ます形"、"て形"、"ない形"
  japanese: string; // 变形后的日文
  kana: string;     // 假名
  romaji: string;   // 罗马音
}

// 艾宾浩斯复习节点
export interface ReviewSchedule {
  wordId: number;
  firstLearned: string;  // 首次学习日期
  reviewCount: number;   // 已复习次数
  nextReview: string;    // 下次复习日期
  interval: number;      // 当前间隔天数
  easeFactor: number;    // 难度因子
}

// 复习间隔（天）
export const EBBINGHAUS_INTERVALS = [1, 2, 4, 7, 15, 30];

// 商店物品
export interface ShopItem {
  id: string;
  name: string;
  price: number;
  image?: string;
  purchased: boolean;
  addedAt: string;
}

// 每日学习记录
export interface DailyRecord {
  date: string;
  newWordsLearned: number;
  wordsReviewed: number;
  coinsEarned: number;
  gamesPlayed: number;
  levelsCompleted: number[];
}

// 当前学习会话
export interface LearningSession {
  mode: 'new' | 'review' | 'continue';  // 学习模式
  wordIds: number[];                      // 本次要学习的单词ID列表
  currentIndex: number;                   // 当前进度索引
  startedAt: string;                      // 开始时间
  date: string;                           // 日期
}

// 用户学习状态
export interface UserProgress {
  // 基础数据
  learnedWords: number[];
  reviewWords: number[];
  wrongWords: number[];

  // 艾宾浩斯复习
  reviewSchedule: ReviewSchedule[];

  // 金币系统
  coins: number;
  totalCoinsEarned: number;

  // 商店
  shopItems: ShopItem[];

  // 关卡进度
  completedLevels: number[];
  levelStars: Record<number, { stars: number; coins: number }>;

  // 每日记录
  dailyRecords: DailyRecord[];

  // 打卡
  streak: number;
  lastCheckIn: string;
  studyCalendar: string[];

  // 等级
  level: number;
  xp: number;

  // 统计
  correctAnswers: number;
  wrongAnswers: number;

  // 生命值
  hearts: number;

  // 设置
  dailyGoal: number;
  soundEnabled: boolean;

  // 城市探险进度
  explorationProgress: Record<number, { completedAttractions: string[]; badges: string[] }>;

  // 当前学习会话（用于继续学习）
  currentSession: LearningSession | null;

  // 学习进度索引（下一个要学的单词索引）
  nextLearnIndex: number;

  // 云端同步字段
  lastStudyDate?: string;
  studyHistory?: { date: string; wordsLearned: number; wordsReviewed: number }[];
}

// 默认用户进度
export const defaultProgress: UserProgress = {
  learnedWords: [],
  reviewWords: [],
  wrongWords: [],
  reviewSchedule: [],
  coins: 100,
  totalCoinsEarned: 100,
  shopItems: [],
  completedLevels: [],
  levelStars: {},
  dailyRecords: [],
  streak: 0,
  lastCheckIn: '',
  studyCalendar: [],
  level: 1,
  xp: 0,
  correctAnswers: 0,
  wrongAnswers: 0,
  hearts: 5,
  dailyGoal: 50,
  soundEnabled: true,
  explorationProgress: {},
  currentSession: null,
  nextLearnIndex: 0,
};

// 迷你游戏类型
export type MiniGameType =
  | 'quiz-jp-cn'      // 1. 四选一(日→中)
  | 'quiz-cn-jp'      // 2. 四选一(中→日)
  | 'listen-quiz'     // 3. 听音选词
  | 'fill-blank'      // 4. 看例句选词填空
  | 'spell-challenge' // 5. 拼写挑战
  | 'speed-quiz'      // 6. 限时快答
  | 'combo-challenge' // 7. 连击挑战
  | 'match-pair'      // 8. 消消乐
  | 'memory-flip'     // 9. 记忆翻牌
  | 'bubble-pop'      // 10. 泡泡消除
  | 'swipe-right'     // 11. 快速滑动
  | 'balloon-pop'     // 12. 气球爆破
  | 'true-false'      // 13. 真假判断
  | 'sort-challenge'  // 14. 排序挑战
  | 'word-chain'      // 15. 单词接龙
  | 'category-sort'   // 16. 分类大挑战
  | 'antonym-match'   // 17. 反义词配对
  | 'synonym-match'   // 18. 同义词配对
  | 'counter-match'   // 19. 量词匹配
  | 'keigo-convert'   // 20. 敬语转换
  | 'kana-writing'    // 21. 假名书写
  | 'image-match'     // 22. 图片配对
  | 'fill-sentence'   // 23. 填空造句
  | 'bingo'           // 24. 单词BINGO
  | 'story-fill'      // 25. 故事填空
  | 'whack-a-mole'    // 26. 打地鼠
  | 'word-rain'       // 27. 单词雨
  | 'boss-battle';    // 28. 终极BOSS战

// 关卡定义
export interface LevelDefinition {
  id: number;
  name: string;
  gameType: MiniGameType;
  wordIds: number[];
  description: string;
  icon: string;
}

// 60关游戏映射
export const LEVEL_GAMES: { type: MiniGameType; name: string; icon: string }[] = [
  { type: 'quiz-jp-cn', name: '四选一(日→中)', icon: '🎯' },
  { type: 'quiz-cn-jp', name: '四选一(中→日)', icon: '🎯' },
  { type: 'listen-quiz', name: '听音选词', icon: '🎧' },
  { type: 'fill-blank', name: '例句填空', icon: '📝' },
  { type: 'spell-challenge', name: '拼写挑战', icon: '⌨️' },
  { type: 'speed-quiz', name: '限时快答', icon: '⏱️' },
  { type: 'combo-challenge', name: '连击挑战', icon: '🔥' },
  { type: 'match-pair', name: '消消乐', icon: '🎮' },
  { type: 'memory-flip', name: '记忆翻牌', icon: '🃏' },
  { type: 'bubble-pop', name: '泡泡消除', icon: '🫧' },
  { type: 'swipe-right', name: '快速滑动', icon: '👉' },
  { type: 'balloon-pop', name: '气球爆破', icon: '🎈' },
  { type: 'true-false', name: '真假判断', icon: '✅' },
  { type: 'sort-challenge', name: '排序挑战', icon: '🔢' },
  { type: 'word-chain', name: '单词接龙', icon: '🔗' },
  { type: 'category-sort', name: '分类大挑战', icon: '📂' },
  { type: 'antonym-match', name: '反义词配对', icon: '↔️' },
  { type: 'synonym-match', name: '同义词配对', icon: '🤝' },
  { type: 'counter-match', name: '量词匹配', icon: '🔢' },
  { type: 'keigo-convert', name: '敬语转换', icon: '🎩' },
  { type: 'kana-writing', name: '假名书写', icon: '✍️' },
  { type: 'image-match', name: '图片配对', icon: '🖼️' },
  { type: 'fill-sentence', name: '填空造句', icon: '💬' },
  { type: 'bingo', name: '单词BINGO', icon: '🎰' },
  { type: 'story-fill', name: '故事填空', icon: '📖' },
  { type: 'whack-a-mole', name: '打地鼠', icon: '🐹' },
  { type: 'word-rain', name: '单词雨', icon: '🌧️' },
  { type: 'boss-battle', name: 'BOSS战', icon: '👹' },
  // 27-60 循环使用前面的游戏类型
  { type: 'quiz-jp-cn', name: '四选一(日→中)', icon: '🎯' },
  { type: 'quiz-cn-jp', name: '四选一(中→日)', icon: '🎯' },
  { type: 'listen-quiz', name: '听音选词', icon: '🎧' },
  { type: 'fill-blank', name: '例句填空', icon: '📝' },
  { type: 'spell-challenge', name: '拼写挑战', icon: '⌨️' },
  { type: 'speed-quiz', name: '限时快答', icon: '⏱️' },
  { type: 'combo-challenge', name: '连击挑战', icon: '🔥' },
  { type: 'match-pair', name: '消消乐', icon: '🎮' },
  { type: 'memory-flip', name: '记忆翻牌', icon: '🃏' },
  { type: 'bubble-pop', name: '泡泡消除', icon: '🫧' },
  { type: 'swipe-right', name: '快速滑动', icon: '👉' },
  { type: 'balloon-pop', name: '气球爆破', icon: '🎈' },
  { type: 'true-false', name: '真假判断', icon: '✅' },
  { type: 'sort-challenge', name: '排序挑战', icon: '🔢' },
  { type: 'word-chain', name: '单词接龙', icon: '🔗' },
  { type: 'category-sort', name: '分类大挑战', icon: '📂' },
  { type: 'antonym-match', name: '反义词配对', icon: '↔️' },
  { type: 'synonym-match', name: '同义词配对', icon: '🤝' },
  { type: 'counter-match', name: '量词匹配', icon: '🔢' },
  { type: 'keigo-convert', name: '敬语转换', icon: '🎩' },
  { type: 'kana-writing', name: '假名书写', icon: '✍️' },
  { type: 'image-match', name: '图片配对', icon: '🖼️' },
  { type: 'fill-sentence', name: '填空造句', icon: '💬' },
  { type: 'bingo', name: '单词BINGO', icon: '🎰' },
  { type: 'story-fill', name: '故事填空', icon: '📖' },
  { type: 'boss-battle', name: 'BOSS战', icon: '👹' },
  { type: 'quiz-jp-cn', name: '四选一(日→中)', icon: '🎯' },
  { type: 'quiz-cn-jp', name: '四选一(中→日)', icon: '🎯' },
  { type: 'listen-quiz', name: '听音选词', icon: '🎧' },
  { type: 'fill-blank', name: '例句填空', icon: '📝' },
  { type: 'spell-challenge', name: '拼写挑战', icon: '⌨️' },
  { type: 'speed-quiz', name: '限时快答', icon: '⏱️' },
  { type: 'combo-challenge', name: '连击挑战', icon: '🔥' },
  { type: 'match-pair', name: '消消乐', icon: '🎮' },
  { type: 'boss-battle', name: '终极BOSS战', icon: '👹' },
];
