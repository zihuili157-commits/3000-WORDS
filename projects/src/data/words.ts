// 日语单词词库 - 3000词完整版
// 数据源：words-data.ts + conjugations.ts + examples.ts
import { Word } from '@/types';
import { WORDS_DATA } from './words-data';
import { CONJUGATIONS_DATA } from './conjugations';
import { EXAMPLES_DATA } from './examples';

// 合并变形数据和例句到单词
const mergeWordData = (words: Word[]): Word[] => {
  return words.map(w => ({
    ...w,
    conjugations: CONJUGATIONS_DATA[w.id] || undefined,
    example: EXAMPLES_DATA[w.id] || undefined,
  }));
};

// 主词库（含变形数据和例句）
export const WORDS: Word[] = mergeWordData(WORDS_DATA);

// 辅助函数：获取中文释义
export const getMeaningCn = (word: Word): string => {
  return word.meaning_cn || word.meaning_en || '';
};

// 关卡配置
export const WORDS_PER_LEVEL = 50;
export const TOTAL_LEVELS = Math.ceil(WORDS.length / WORDS_PER_LEVEL); // 60关

// 获取指定关卡的单词
export const getLevelWords = (level: number): Word[] => {
  const start = (level - 1) * WORDS_PER_LEVEL;
  const end = start + WORDS_PER_LEVEL;
  return WORDS.slice(start, end);
};

// 获取单词所在的关卡
export const getWordLevel = (wordId: number): number => {
  return Math.ceil(wordId / WORDS_PER_LEVEL);
};

// 获取所有关卡信息
export const getAllLevels = () => {
  return Array.from({ length: TOTAL_LEVELS }, (_, i) => ({
    level: i + 1,
    words: getLevelWords(i + 1),
    wordCount: getLevelWords(i + 1).length,
  }));
};

// 按词性分类
export const getWordsByPos = (pos: string): Word[] => {
  return WORDS.filter(w => w.pos === pos);
};

// 获取所有词性
export const getAllPos = (): string[] => {
  return [...new Set(WORDS.map(w => w.pos))];
};

// 获取所有场景（从例句中提取）
export const getAllScenes = (): string[] => {
  const scenes = new Set<string>();
  WORDS.forEach(word => {
    word.examples?.forEach(ex => {
      if (ex.scene) scenes.add(ex.scene);
    });
  });
  return Array.from(scenes);
};

// 获取指定场景的例句
export const getSentencesByScene = (scene: string) => {
  const results: { sentence: string; translation: string; word: Word }[] = [];
  WORDS.forEach(word => {
    word.examples?.forEach(ex => {
      if (ex.scene === scene) {
        results.push({
          sentence: ex.japanese,
          translation: getMeaningCn(word),
          word,
        });
      }
    });
  });
  return results;
};

export default WORDS;
