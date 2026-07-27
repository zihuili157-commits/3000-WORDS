'use client';

import { useEffect } from 'react';
import { useProgress } from '@/hooks/useProgress';
import { useAuth } from '@/hooks/useAuth';
import { WORDS } from '@/data/words';
import { Heart, BookOpen, Trophy, Flame, Star, Zap, Coins, Calendar } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  const { user, profile } = useAuth();
  const { progress, checkIn, getTodayWords, getTodayData } = useProgress(user?.id);

  useEffect(() => {
    checkIn();
  }, [checkIn]);

  const todayData = getTodayWords();
  const todayRecord = getTodayData();
  const totalWords = WORDS.length;
  const learnedWords = progress.learnedWords.length;
  const progressPercent = Math.round((learnedWords / totalWords) * 100);
  const dailyGoalMet = todayRecord.newWordsLearned >= progress.dailyGoal;
  const reviewDue = todayData.reviewWords.length;

  // 获取用户显示名
  const displayName = profile?.username || profile?.email?.split('@')[0] || '同学';

  // 根据时间生成问候语
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 6) return '夜深了';
    if (hour < 12) return '早上好';
    if (hour < 14) return '中午好';
    if (hour < 18) return '下午好';
    return '晚上好';
  };
  const greeting = getGreeting();

  return (
    <div className="container mx-auto px-4 py-6 max-w-2xl pb-24">
      {/* Header */}
      <div className="flex items-center gap-3 mb-6">
        <div className="w-12 h-12 rounded-full bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center text-2xl shadow-sm flex-shrink-0">
          {profile?.avatar_url || '🌸'}
        </div>
        <div>
          <h1 className="text-xl font-bold text-gray-900">
            {greeting}，{displayName}
          </h1>
          <p className="text-gray-500 text-sm">游戏化背单词，让学习更有趣</p>
        </div>
      </div>

      {/* Top Stats Row */}
      <div className="grid grid-cols-4 gap-3 mb-5">
        <div className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 text-center">
          <Flame className="w-5 h-5 text-orange-500 mx-auto mb-1" />
          <p className="text-lg font-bold text-gray-900">{progress.streak}</p>
          <p className="text-xs text-gray-500">连续打卡</p>
        </div>
        <div className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 text-center">
          <Coins className="w-5 h-5 text-yellow-500 mx-auto mb-1" />
          <p className="text-lg font-bold text-gray-900">{progress.coins}</p>
          <p className="text-xs text-gray-500">金币</p>
        </div>
        <div className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 text-center">
          <Star className="w-5 h-5 text-yellow-500 mx-auto mb-1 fill-yellow-500" />
          <p className="text-lg font-bold text-gray-900">Lv.{progress.level}</p>
          <p className="text-xs text-gray-500">等级</p>
        </div>
        <div className="bg-white rounded-2xl p-3 shadow-sm border border-gray-100 text-center">
          <Heart className="w-5 h-5 text-red-500 mx-auto mb-1 fill-red-500" />
          <p className="text-lg font-bold text-gray-900">{progress.hearts ?? 5}/5</p>
          <p className="text-xs text-gray-500">生命值</p>
        </div>
      </div>

      {/* Daily Task Card */}
      <div className={`rounded-2xl p-5 shadow-lg mb-5 text-white ${
        dailyGoalMet
          ? 'bg-gradient-to-br from-green-500 to-emerald-600'
          : 'bg-gradient-to-br from-indigo-500 to-purple-600'
      }`}>
        <div className="flex justify-between items-start mb-3">
          <div>
            <h2 className="text-lg font-bold flex items-center gap-2">
              {dailyGoalMet ? '🎉 今日任务完成！' : '📚 今日任务'}
            </h2>
            <p className="text-sm opacity-90 mt-1">
              目标：学习 {progress.dailyGoal} 个新词
            </p>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold">{todayRecord.newWordsLearned}/{progress.dailyGoal}</p>
          </div>
        </div>
        <div className="w-full bg-white/20 rounded-full h-2.5 mb-3">
          <div
            className="bg-white h-2.5 rounded-full transition-all duration-500"
            style={{ width: `${Math.min(100, (todayRecord.newWordsLearned / progress.dailyGoal) * 100)}%` }}
          />
        </div>
        <div className="flex gap-2">
          <Link
            href="/learn"
            className="flex-1 bg-white text-indigo-600 font-bold py-2.5 px-4 rounded-xl text-center text-sm hover:bg-indigo-50 transition-all active:scale-95"
          >
            <BookOpen className="w-4 h-4 inline-block mr-1" />
            {todayRecord.newWordsLearned > 0 ? '继续学习' : '开始学习'}
          </Link>
          <Link
            href="/quiz"
            className="flex-1 bg-white/20 text-white font-bold py-2.5 px-4 rounded-xl text-center text-sm hover:bg-white/30 transition-all active:scale-95"
          >
            <Trophy className="w-4 h-4 inline-block mr-1" />
            闯关模式
          </Link>
        </div>
      </div>

      {/* Review Reminder */}
      {reviewDue > 0 && (
        <Link
          href="/learn?mode=review"
          className="block bg-gradient-to-r from-amber-50 to-orange-50 rounded-2xl p-4 shadow-sm border border-amber-200 mb-5 hover:shadow-md transition-shadow"
        >
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-amber-100 rounded-full flex items-center justify-center">
              <Calendar className="w-5 h-5 text-amber-600" />
            </div>
            <div className="flex-1">
              <p className="font-bold text-amber-900">复习提醒</p>
              <p className="text-sm text-amber-700">
                有 <span className="font-bold">{reviewDue}</span> 个单词需要复习（艾宾浩斯遗忘曲线）
              </p>
            </div>
            <span className="text-amber-600 text-sm font-bold">去复习 →</span>
          </div>
        </Link>
      )}

      {/* Progress */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-5">
        <div className="flex justify-between items-center mb-3">
          <h2 className="text-base font-bold text-gray-900">总体进度</h2>
          <span className="text-sm text-gray-500">{learnedWords}/{totalWords} 词</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-3 mb-2">
          <div
            className="bg-gradient-to-r from-indigo-500 to-purple-500 h-3 rounded-full transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        <div className="flex justify-between text-xs text-gray-500">
          <span>{progressPercent}% 完成</span>
          <span>已通关 {progress.completedLevels.length} 关</span>
        </div>
      </div>

      {/* Stats Summary */}
      <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
        <h2 className="text-base font-bold text-gray-900 mb-3">学习统计</h2>
        <div className="grid grid-cols-3 gap-4 text-center">
          <div>
            <p className="text-xl font-bold text-indigo-600">{learnedWords}</p>
            <p className="text-xs text-gray-500">已学单词</p>
          </div>
          <div>
            <p className="text-xl font-bold text-green-600">{progress.correctAnswers}</p>
            <p className="text-xs text-gray-500">答对次数</p>
          </div>
          <div>
            <p className="text-xl font-bold text-purple-600">{progress.completedLevels.length}</p>
            <p className="text-xs text-gray-500">通关数</p>
          </div>
        </div>
      </div>
    </div>
  );
}
