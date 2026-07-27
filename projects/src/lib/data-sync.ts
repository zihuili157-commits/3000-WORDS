/**
 * 数据同步服务 - 在 localStorage 和 Supabase 之间同步学习进度
 */

import { supabase } from "./supabase-client";
import type { UserProgress, ReviewSchedule } from "@/types";

const STORAGE_KEY = "sakura-jp-progress";

/**
 * 从 localStorage 读取本地进度
 */
export function loadLocalProgress(): UserProgress | null {
  if (typeof window === "undefined") return null;
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    if (!data) return null;
    return JSON.parse(data);
  } catch {
    return null;
  }
}

/**
 * 保存进度到 localStorage
 */
export function saveLocalProgress(progress: UserProgress): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch {
    // Ignore storage errors
  }
}

/**
 * 从 Supabase 读取云端进度
 */
export async function loadCloudProgress(): Promise<UserProgress | null> {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session?.user) return null;

  try {
    const { data, error } = await supabase
      .from("user_progress")
      .select("*")
      .eq("user_id", session.user.id)
      .maybeSingle();

    if (error) throw error;
    if (!data) return null;

    // Convert database format to UserProgress format
    return {
      learnedWords: (data.learned_words as number[]) || [],
      reviewSchedule: (data.review_schedule as ReviewSchedule[]) || [],
      coins: data.coins || 0,
      totalCoinsEarned: data.coins || 0,
      xp: data.experience || 0,
      level: data.current_level || 1,
      nextLearnIndex: data.next_learn_index || 0,
      dailyGoal: 50,
      streak: data.daily_streak || 0,
      lastCheckIn: data.last_login_date || "",
      studyCalendar: [],
      dailyRecords: [],
      completedLevels: [],
      levelStars: {},
      explorationProgress: {},
      wrongWords: [],
      reviewWords: [],
      shopItems: [],
      correctAnswers: 0,
      wrongAnswers: 0,
      hearts: 5,
      soundEnabled: true,
      currentSession: null,
    };
  } catch (error) {
    console.error("Failed to load cloud progress:", error);
    return null;
  }
}

/**
 * 保存进度到 Supabase
 */
export async function saveCloudProgress(progress: UserProgress): Promise<boolean> {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session?.user) return false;

  try {
    const progressData = {
      user_id: session.user.id,
      learned_words: progress.learnedWords,
      review_schedule: progress.reviewSchedule,
      coins: progress.coins,
      experience: progress.xp,
      current_level: progress.level,
      next_learn_index: progress.nextLearnIndex,
      daily_streak: progress.streak,
      last_login_date: progress.lastCheckIn || new Date().toISOString().split("T")[0],
      updated_at: new Date().toISOString(),
    };

    const { error } = await supabase
      .from("user_progress")
      .upsert(progressData, { onConflict: "user_id" });

    if (error) throw error;
    return true;
  } catch (error) {
    console.error("Failed to save cloud progress:", error);
    return false;
  }
}

/**
 * 记录每日学习历史
 */
export async function recordLearningHistory(
  wordsLearned: number,
  wordsReviewed: number,
  coinsEarned: number
): Promise<boolean> {
  const { data: { session } } = await supabase.auth.getSession();
  if (!session?.user) return false;

  try {
    const today = new Date().toISOString().split("T")[0];

    // Check if today's record exists
    const { data: existing } = await supabase
      .from("learning_history")
      .select("id, words_learned, words_reviewed, coins_earned")
      .eq("user_id", session.user.id)
      .eq("date", today)
      .maybeSingle();

    if (existing) {
      // Update existing record
      const { error } = await supabase
        .from("learning_history")
        .update({
          words_learned: existing.words_learned + wordsLearned,
          words_reviewed: existing.words_reviewed + wordsReviewed,
          coins_earned: existing.coins_earned + coinsEarned,
        })
        .eq("id", existing.id);

      if (error) throw error;
    } else {
      // Insert new record
      const { error } = await supabase
        .from("learning_history")
        .insert({
          user_id: session.user.id,
          date: today,
          words_learned: wordsLearned,
          words_reviewed: wordsReviewed,
          coins_earned: coinsEarned,
        });

      if (error) throw error;
    }

    return true;
  } catch (error) {
    console.error("Failed to record learning history:", error);
    return false;
  }
}

/**
 * 同步数据：合并本地和云端数据
 * 策略：取两者中更新的版本，合并数据
 */
export async function syncProgress(localProgress: UserProgress): Promise<UserProgress> {
  const cloudProgress = await loadCloudProgress();

  if (!cloudProgress) {
    // No cloud data, upload local
    await saveCloudProgress(localProgress);
    return localProgress;
  }

  // Merge: take the union of learned words, max of other values
  // For reviewSchedule, combine arrays and dedupe by wordId
  const mergedSchedule = [...localProgress.reviewSchedule];
  for (const item of cloudProgress.reviewSchedule) {
    if (!mergedSchedule.find(s => s.wordId === item.wordId)) {
      mergedSchedule.push(item);
    }
  }

  const merged: UserProgress = {
    ...localProgress,
    learnedWords: Array.from(new Set([...localProgress.learnedWords, ...cloudProgress.learnedWords])),
    coins: Math.max(localProgress.coins, cloudProgress.coins),
    xp: Math.max(localProgress.xp, cloudProgress.xp),
    level: Math.max(localProgress.level, cloudProgress.level),
    nextLearnIndex: Math.max(localProgress.nextLearnIndex, cloudProgress.nextLearnIndex),
    streak: Math.max(localProgress.streak, cloudProgress.streak),
    reviewSchedule: mergedSchedule,
  };

  // Save merged to both local and cloud
  saveLocalProgress(merged);
  await saveCloudProgress(merged);

  return merged;
}

/**
 * 检查用户是否已登录
 */
export async function checkAuth(): Promise<boolean> {
  const { data: { session } } = await supabase.auth.getSession();
  return !!session?.user;
}

/**
 * 登出
 */
export async function signOut(): Promise<void> {
  await supabase.auth.signOut();
}
