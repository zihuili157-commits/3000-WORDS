'use client';

import { useState, useEffect, useCallback } from 'react';
import {
  UserProgress,
  defaultProgress,
  ReviewSchedule,
  ShopItem,
  DailyRecord,
  LearningSession,
  EBBINGHAUS_INTERVALS,
} from '@/types';
import { WORDS } from '@/data/words';
import { supabase } from '@/lib/supabase';

const STORAGE_KEY = 'sakura-jp-progress';

const getToday = (): string => new Date().toISOString().split('T')[0];

const addDays = (dateStr: string, days: number): string => {
  const d = new Date(dateStr);
  d.setDate(d.getDate() + days);
  return d.toISOString().split('T')[0];
};

// Synchronous localStorage read to avoid flash of default data
const loadProgress = (): UserProgress => {
  if (typeof window === 'undefined') return defaultProgress;
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved) as UserProgress;
      return { ...defaultProgress, ...parsed };
    }
  } catch (e) {
    console.error('Failed to parse saved progress:', e);
  }
  return defaultProgress;
};

// Load progress from Supabase
const loadProgressFromSupabase = async (userId: string): Promise<UserProgress | null> => {
  try {
    const { data, error } = await supabase
      .from('user_progress')
      .select('*')
      .eq('user_id', userId)
      .single();

    if (error || !data) return null;

    return {
      ...defaultProgress,
      nextLearnIndex: data.next_learn_index || 0,
      learnedWords: data.learned_words || [],
      reviewWords: data.review_words || [],
      coins: data.coins || 0,
      streak: data.streak_days || 0,
      lastStudyDate: data.last_study_date || '',
      studyHistory: data.study_history || [],
    };
  } catch (e) {
    console.error('Failed to load progress from Supabase:', e);
    return null;
  }
};

// Save progress to Supabase
const saveProgressToSupabase = async (userId: string, progress: UserProgress): Promise<void> => {
  try {
    // 先确保用户在 app_users 表中存在
    const { data: existingUser } = await supabase
      .from('app_users')
      .select('id')
      .eq('id', userId)
      .maybeSingle();

    if (!existingUser) {
      // 用户不存在，先创建用户记录
      const { error: userError } = await supabase
        .from('app_users')
        .insert({ id: userId, email: userId }); // email 暂时用 userId 占位

      if (userError) {
        console.error('Failed to create user record:', userError);
        return;
      }
    }

    const { error } = await supabase
      .from('user_progress')
      .upsert(
        {
          user_id: userId,
          next_learn_index: progress.nextLearnIndex,
          learned_words: progress.learnedWords,
          review_words: progress.reviewWords,
          coins: progress.coins,
          streak_days: progress.streak,
          last_study_date: progress.lastStudyDate,
          study_history: progress.studyHistory,
        },
        { onConflict: 'user_id' }
      );

    if (error) {
      console.error('Failed to save progress to Supabase:', error);
    }
  } catch (e) {
    console.error('Failed to save progress to Supabase:', e);
  }
};

export function useProgress(userId?: string | null) {
  const [progress, setProgress] = useState<UserProgress>(loadProgress);
  const [isLoaded, setIsLoaded] = useState(false);
  const [isSynced, setIsSynced] = useState(false);

  // Load progress from Supabase when userId is available
  useEffect(() => {
    if (!userId) {
      setIsLoaded(true);
      setIsSynced(true);
      return;
    }

    let cancelled = false;

    const loadCloudProgress = async () => {
      const cloudProgress = await loadProgressFromSupabase(userId);
      if (cancelled) return;

      if (cloudProgress) {
        // Merge: use cloud progress if it exists, otherwise keep local
        const localProgress = loadProgress();
        const mergedProgress = {
          ...localProgress,
          ...cloudProgress,
          // Keep the higher values for some fields
          coins: Math.max(localProgress.coins, cloudProgress.coins),
          streak: Math.max(localProgress.streak, cloudProgress.streak),
        };
        setProgress(mergedProgress);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(mergedProgress));
      }

      setIsLoaded(true);
      setIsSynced(true);
    };

    loadCloudProgress();

    return () => {
      cancelled = true;
    };
  }, [userId]);

  // Mark as loaded after mount (fallback if no userId)
  useEffect(() => {
    if (!userId) {
      setIsLoaded(true);
    }
  }, [userId]);

  const save = useCallback(
    (data: UserProgress | ((prev: UserProgress) => UserProgress)) => {
      if (typeof data === 'function') {
        setProgress((prev) => {
          const newData = data(prev);
          if (typeof window !== 'undefined') {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
          }
          // Sync to Supabase if userId is available
          if (userId) {
            saveProgressToSupabase(userId, newData);
          }
          return newData;
        });
      } else {
        setProgress(data);
        if (typeof window !== 'undefined') {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
        }
        // Sync to Supabase if userId is available
        if (userId) {
          saveProgressToSupabase(userId, data);
        }
      }
    },
    [userId]
  );

  // ===== 打卡系统 =====
  const checkIn = useCallback(() => {
    const today = getToday();

    save((prev) => {
      if (prev.lastCheckIn === today) return prev;

      const yesterday = addDays(today, -1);
      const isConsecutive = prev.lastCheckIn === yesterday;
      const newStreak = isConsecutive ? prev.streak + 1 : 1;

      // 连续打卡奖励
      let bonusCoins = 0;
      if (newStreak === 3) bonusCoins = 10;
      else if (newStreak === 7) bonusCoins = 30;
      else if (newStreak === 30) bonusCoins = 100;

      return {
        ...prev,
        lastCheckIn: today,
        streak: newStreak,
        studyCalendar: prev.studyCalendar.includes(today)
          ? prev.studyCalendar
          : [...prev.studyCalendar, today],
        coins: prev.coins + bonusCoins,
        totalCoinsEarned: prev.totalCoinsEarned + bonusCoins,
      };
    });
  }, [save]);

  // ===== 学习单词 =====
  const learnWord = useCallback((wordId: number) => {
    const today = getToday();

    save((prev) => {
      if (prev.learnedWords.includes(wordId)) return prev;

      const schedule: ReviewSchedule = {
        wordId,
        firstLearned: today,
        reviewCount: 0,
        nextReview: addDays(today, EBBINGHAUS_INTERVALS[0]),
        interval: EBBINGHAUS_INTERVALS[0],
        easeFactor: 2.5,
      };

      const newProgress: UserProgress = {
        ...prev,
        learnedWords: [...prev.learnedWords, wordId],
        reviewSchedule: [...prev.reviewSchedule, schedule],
        xp: prev.xp + 10,
      };

      // 升级检查
      const expForNext = newProgress.level * 100;
      if (newProgress.xp >= expForNext) {
        newProgress.level += 1;
        newProgress.xp -= expForNext;
      }

      return newProgress;
    });
  }, [save]);

  // ===== 艾宾浩斯复习 =====
  const getWordsDueForReview = useCallback((): number[] => {
    const today = getToday();
    return progress.reviewSchedule
      .filter((s) => s.nextReview <= today)
      .map((s) => s.wordId);
  }, [progress.reviewSchedule]);

  const completeReview = useCallback((wordId: number, quality: 'good' | 'hard' | 'again') => {
    const today = getToday();

    save((prev) => {
      const schedule = prev.reviewSchedule.find((s) => s.wordId === wordId);
      if (!schedule) return prev;

      let newCount = schedule.reviewCount + 1;
      let newInterval: number;
      let newEase = schedule.easeFactor;

      if (quality === 'again') {
        newInterval = EBBINGHAUS_INTERVALS[0];
        newEase = Math.max(1.3, schedule.easeFactor - 0.2);
        newCount = Math.max(0, schedule.reviewCount);
      } else if (quality === 'hard') {
        const idx = Math.min(schedule.reviewCount, EBBINGHAUS_INTERVALS.length - 1);
        newInterval = EBBINGHAUS_INTERVALS[idx];
        newEase = Math.max(1.3, schedule.easeFactor - 0.15);
      } else {
        const idx = Math.min(schedule.reviewCount, EBBINGHAUS_INTERVALS.length - 1);
        newInterval = EBBINGHAUS_INTERVALS[idx];
        newEase = schedule.easeFactor + 0.1;
      }

      const newSchedule = prev.reviewSchedule.map((s) =>
        s.wordId === wordId
          ? {
              ...s,
              reviewCount: newCount,
              nextReview: addDays(today, newInterval),
              interval: newInterval,
              easeFactor: newEase,
            }
          : s
      );

      return {
        ...prev,
        reviewSchedule: newSchedule,
        correctAnswers: prev.correctAnswers + (quality !== 'again' ? 1 : 0),
        wrongAnswers: prev.wrongAnswers + (quality === 'again' ? 1 : 0),
      };
    });
  }, [save]);

  // ===== 金币系统 =====
  const addCoins = useCallback((amount: number) => {
    save((prev) => ({
      ...prev,
      coins: prev.coins + amount,
      totalCoinsEarned: prev.totalCoinsEarned + amount,
    }));
  }, [save]);

  // ===== 经验值系统 =====
  const addExp = useCallback((amount: number) => {
    save((prev) => {
      let newXp = prev.xp + amount;
      let newLevel = prev.level;
      const expForNext = newLevel * 100;
      if (newXp >= expForNext) {
        newLevel += 1;
        newXp -= expForNext;
      }
      return { ...prev, xp: newXp, level: newLevel };
    });
  }, [save]);

  const spendCoins = useCallback((amount: number): boolean => {
    let success = false;
    save((prev) => {
      if (prev.coins < amount) return prev;
      success = true;
      return { ...prev, coins: prev.coins - amount };
    });
    return success;
  }, [save]);

  // ===== 商店系统 =====
  const addShopItem = useCallback((name: string) => {
    const price = Math.floor(Math.random() * 4900) + 100; // 100-5000
    const item: ShopItem = {
      id: `item-${Date.now()}`,
      name,
      price,
      purchased: false,
      addedAt: getToday(),
    };
    save((prev) => ({ ...prev, shopItems: [...prev.shopItems, item] }));
  }, [save]);

  const purchaseShopItem = useCallback((itemId: string): boolean => {
    let success = false;
    save((prev) => {
      const item = prev.shopItems.find((i) => i.id === itemId);
      if (!item || item.purchased || prev.coins < item.price) return prev;

      const newItems = prev.shopItems.map((i) =>
        i.id === itemId ? { ...i, purchased: true } : i
      );
      success = true;
      return {
        ...prev,
        shopItems: newItems,
        coins: prev.coins - item.price,
      };
    });
    return success;
  }, [save]);

  const removeShopItem = useCallback((itemId: string) => {
    save((prev) => ({
      ...prev,
      shopItems: prev.shopItems.filter((i) => i.id !== itemId),
    }));
  }, [save]);

  // 使用道具（按名称消耗一个已购买的道具）
  const useShopItemByName = useCallback((name: string): boolean => {
    let success = false;
    save((prev) => {
      const idx = prev.shopItems.findIndex((i) => i.name === name && i.purchased);
      if (idx === -1) return prev;
      success = true;
      const newItems = [...prev.shopItems];
      newItems.splice(idx, 1);
      return { ...prev, shopItems: newItems };
    });
    return success;
  }, [save]);

  // 获取某道具的已购买数量
  const getShopItemCount = useCallback((name: string): number => {
    return progress.shopItems.filter((i) => i.name === name && i.purchased).length;
  }, [progress.shopItems]);

  // ===== 关卡系统 =====
  const completeLevel = useCallback((levelId: number, stars: number) => {
    const coinReward = stars * 10 + 5;

    save((prev) => {
      const newCompleted = prev.completedLevels.includes(levelId)
        ? prev.completedLevels
        : [...prev.completedLevels, levelId];

      return {
        ...prev,
        completedLevels: newCompleted,
        levelStars: {
          ...prev.levelStars,
          [levelId]: { stars, coins: coinReward },
        },
        coins: prev.coins + coinReward,
        totalCoinsEarned: prev.totalCoinsEarned + coinReward,
        xp: prev.xp + stars * 20,
      };
    });
  }, [save]);

  // ===== 每日记录 =====
  const updateDailyRecord = useCallback((updates: Partial<DailyRecord>) => {
    const today = getToday();

    save((prev) => {
      const existing = prev.dailyRecords.find((r) => r.date === today);

      if (existing) {
        const newRecords = prev.dailyRecords.map((r) =>
          r.date === today ? { ...r, ...updates } : r
        );
        return { ...prev, dailyRecords: newRecords };
      } else {
        const record: DailyRecord = {
          date: today,
          newWordsLearned: 0,
          wordsReviewed: 0,
          coinsEarned: 0,
          gamesPlayed: 0,
          levelsCompleted: [],
          ...updates,
        };
        return { ...prev, dailyRecords: [...prev.dailyRecords, record] };
      }
    });
  }, [save]);

  const completeDailyTask = useCallback(() => {
    const today = getToday();

    save((prev) => {
      const todayRecord = prev.dailyRecords.find((r) => r.date === today);
      if (!todayRecord) return prev;

      if (todayRecord.newWordsLearned >= prev.dailyGoal) {
        return {
          ...prev,
          coins: prev.coins + 50,
          totalCoinsEarned: prev.totalCoinsEarned + 50,
        };
      }
      return prev;
    });
  }, [save]);

  // ===== 辅助方法 =====
  const getTodayWords = useCallback(() => {
    const reviewIds = getWordsDueForReview();
    const learnedSet = new Set(progress.learnedWords);
    const reviewSet = new Set(reviewIds);
    const newWords = WORDS.filter((w) => !learnedSet.has(w.id) && !reviewSet.has(w.id)).slice(0, 50);
    const reviewWords = WORDS.filter((w) => reviewSet.has(w.id));
    return { newWords, reviewWords, allWords: [...reviewWords, ...newWords] };
  }, [progress.learnedWords, getWordsDueForReview]);

  const markWordLearned = useCallback((wordId: number) => {
    const today = getToday();

    save((prev) => {
      const isNewWord = !prev.learnedWords.includes(wordId);
      let newProgress = prev;

      // 如果是新单词，添加到 learnedWords 和 reviewSchedule
      if (isNewWord) {
        const schedule: ReviewSchedule = {
          wordId,
          firstLearned: today,
          reviewCount: 0,
          nextReview: addDays(today, EBBINGHAUS_INTERVALS[0]),
          interval: EBBINGHAUS_INTERVALS[0],
          easeFactor: 2.5,
        };

        newProgress = {
          ...newProgress,
          learnedWords: [...newProgress.learnedWords, wordId],
          reviewSchedule: [...newProgress.reviewSchedule, schedule],
          xp: newProgress.xp + 10,
        };

        // 升级检查
        const expForNext = newProgress.level * 100;
        if (newProgress.xp >= expForNext) {
          newProgress = {
            ...newProgress,
            level: newProgress.level + 1,
            xp: newProgress.xp - expForNext,
          };
        }
      }

      // 更新每日记录
      const existing = newProgress.dailyRecords.find((r) => r.date === today);

      if (existing) {
        const newRecords = newProgress.dailyRecords.map((r) => {
          if (r.date !== today) return r;
          return isNewWord
            ? { ...r, newWordsLearned: r.newWordsLearned + 1 }
            : { ...r, wordsReviewed: r.wordsReviewed + 1 };
        });
        newProgress = { ...newProgress, dailyRecords: newRecords };
      } else {
        const record: DailyRecord = {
          date: today,
          newWordsLearned: isNewWord ? 1 : 0,
          wordsReviewed: isNewWord ? 0 : 1,
          coinsEarned: 0,
          gamesPlayed: 0,
          levelsCompleted: [],
        };
        newProgress = { ...newProgress, dailyRecords: [...newProgress.dailyRecords, record] };
      }

      return newProgress;
    });
  }, [save]);

  const markWordForReview = useCallback((wordId: number) => {
    save((prev) => {
      if (prev.wrongWords.includes(wordId)) return prev;
      return { ...prev, wrongWords: [...prev.wrongWords, wordId] };
    });
  }, [save]);

  const loseHeart = useCallback(() => {
    save((prev) => {
      if (prev.hearts <= 0) return prev;
      return { ...prev, hearts: prev.hearts - 1 };
    });
  }, [save]);

  const restoreHearts = useCallback((amount: number = 1) => {
    save((prev) => ({ ...prev, hearts: Math.min(5, (prev.hearts ?? 5) + amount) }));
  }, [save]);

  const removeReviewWord = useCallback((wordId: number) => {
    save((prev) => ({
      ...prev,
      reviewSchedule: prev.reviewSchedule.filter((s) => s.wordId !== wordId),
    }));
  }, [save]);

  // 获取今日学习数据
  const getTodayData = useCallback(() => {
    const today = getToday();
    return progress.dailyRecords.find((r) => r.date === today) || {
      date: today,
      newWordsLearned: 0,
      wordsReviewed: 0,
      coinsEarned: 0,
      gamesPlayed: 0,
      levelsCompleted: [],
    };
  }, [progress.dailyRecords]);

  // 获取日历热力图数据
  const getCalendarHeatmap = useCallback(() => {
    const map: Record<string, number> = {};
    progress.dailyRecords.forEach((r) => {
      map[r.date] = r.newWordsLearned + r.wordsReviewed;
    });
    // 也包含打卡日
    progress.studyCalendar.forEach((d) => {
      if (!map[d]) map[d] = 1;
    });
    return map;
  }, [progress.dailyRecords, progress.studyCalendar]);

  // ===== 城市探险系统 =====
  const completeAttraction = useCallback((cityId: number, attractionName: string) => {
    save((prev) => {
      const cityProgress = prev.explorationProgress[cityId] || { completedAttractions: [], badges: [] };
      const newCompleted = cityProgress.completedAttractions.includes(attractionName)
        ? cityProgress.completedAttractions
        : [...cityProgress.completedAttractions, attractionName];
      
      // 检查是否完成所有景点（假设每个城市5个景点）
      const totalAttractions = 5;
      const newBadges = [...cityProgress.badges];
      if (newCompleted.length >= totalAttractions && !cityProgress.badges.includes(cityId.toString())) {
        newBadges.push(cityId.toString());
      }
      
      return {
        ...prev,
        explorationProgress: {
          ...prev.explorationProgress,
          [cityId]: {
            completedAttractions: newCompleted,
            badges: newBadges,
          },
        },
      };
    });
  }, [save]);

  // ===== 学习会话管理 =====
  
  // 获取未学单词数量（剩余未学的单词数）
  const getUnlearnedCount = useCallback((): number => {
    const nextIndex = progress.nextLearnIndex || 0;
    return Math.max(0, WORDS.length - nextIndex);
  }, [progress.nextLearnIndex]);

  // 获取待复习单词数量
  const getReviewCount = useCallback((): number => {
    return getWordsDueForReview().length;
  }, [getWordsDueForReview]);

  // 开始新学习会话（50个新单词）
  const startNewLearningSession = useCallback(() => {
    // 直接从 localStorage 读取最新的 nextLearnIndex，避免闭包问题
    const savedData = localStorage.getItem(STORAGE_KEY);
    const currentProgress = savedData ? JSON.parse(savedData) : defaultProgress;
    const startIndex = currentProgress.nextLearnIndex || 0;
    
    // 从 startIndex 开始取50个单词（不管是否已学，按顺序取）
    const newWords = WORDS.slice(startIndex, startIndex + 50);
    
    if (newWords.length === 0) return null;

    const session: LearningSession = {
      mode: 'new',
      wordIds: newWords.map((w) => w.id),
      currentIndex: 0,
      startedAt: new Date().toISOString(),
      date: getToday(),
    };

    const newNextLearnIndex = startIndex + newWords.length;
    
    // 使用 save 函数统一更新，确保一致性
    save((prev) => ({
      ...prev,
      currentSession: session,
      nextLearnIndex: newNextLearnIndex,
    }));
    
    return session;
  }, [save]);

  // 开始复习会话
  const startReviewSession = useCallback(() => {
    const reviewIds = getWordsDueForReview();
    
    if (reviewIds.length === 0) return null;

    const session: LearningSession = {
      mode: 'review',
      wordIds: reviewIds,
      currentIndex: 0,
      startedAt: new Date().toISOString(),
      date: getToday(),
    };

    save((prev) => ({ ...prev, currentSession: session }));
    return session;
  }, [save, getWordsDueForReview]);

  // 继续当前会话
  const continueSession = useCallback(() => {
    return progress.currentSession;
  }, [progress.currentSession]);

  // 更新会话进度
  const updateSessionProgress = useCallback((currentIndex: number) => {
    save((prev) => {
      if (!prev.currentSession) return prev;
      return {
        ...prev,
        currentSession: {
          ...prev.currentSession,
          currentIndex,
        },
      };
    });
  }, [save]);

  // 清除当前会话（完成时调用）
  const clearSession = useCallback(() => {
    save((prev) => ({ ...prev, currentSession: null }));
  }, [save]);

  // 检查是否有可继续的会话
  const hasContinuableSession = useCallback((): boolean => {
    const session = progress.currentSession;
    if (!session) return false;
    
    // 检查是否是今天的会话
    const today = getToday();
    if (session.date !== today) return false;
    
    // 检查是否还有未完成的单词
    if (session.currentIndex >= session.wordIds.length) return false;
    
    return true;
  }, [progress.currentSession]);

  // 获取剩余单词数（用于继续学习）
  const getRemainingWordsInSession = useCallback((): number => {
    const session = progress.currentSession;
    if (!session) return 0;
    return session.wordIds.length - session.currentIndex;
  }, [progress.currentSession]);

  return {
    progress,
    isLoaded,
    checkIn,
    learnWord,
    markWordLearned,
    markWordForReview,
    getTodayWords,
    getWordsDueForReview,
    completeReview,
    addCoins,
    addExp,
    spendCoins,
    addShopItem,
    purchaseShopItem,
    removeShopItem,
    useShopItemByName,
    getShopItemCount,
    completeLevel,
    updateDailyRecord,
    completeDailyTask,
    loseHeart,
    restoreHearts,
    removeReviewWord,
    getTodayData,
    getCalendarHeatmap,
    completeAttraction,
    // Session management
    getUnlearnedCount,
    getReviewCount,
    startNewLearningSession,
    startReviewSession,
    continueSession,
    updateSessionProgress,
    clearSession,
    hasContinuableSession,
    getRemainingWordsInSession,
  };
}
