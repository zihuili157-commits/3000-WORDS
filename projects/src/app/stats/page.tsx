'use client';

import { useState } from 'react';
import { useProgress } from '@/hooks/useProgress';
import { useAuth } from '@/hooks/useAuth';
import { WORDS, getMeaningCn } from '@/data/words';
import { ArrowLeft, Calendar, BookOpen, Trophy, Target, Volume2, Coins } from 'lucide-react';
import Link from 'next/link';

export default function StatsPage() {
  const { user } = useAuth();
  const { progress, removeReviewWord, getCalendarHeatmap } = useProgress(user?.id);
  const [activeTab, setActiveTab] = useState<'overview' | 'calendar' | 'review'>('overview');

  const totalWords = WORDS.length;
  const learnedWords = progress.learnedWords.length;
  const accuracy = progress.correctAnswers + progress.wrongAnswers > 0
    ? Math.round((progress.correctAnswers / (progress.correctAnswers + progress.wrongAnswers)) * 100)
    : 0;

  const reviewWords = progress.reviewSchedule
    .filter((s) => s.nextReview <= new Date().toISOString().split('T')[0])
    .map((s) => WORDS.find((w) => w.id === s.wordId))
    .filter(Boolean) as typeof WORDS;

  const heatmap = getCalendarHeatmap();

  // Generate calendar data
  const getCalendarData = () => {
    const today = new Date();
    const year = today.getFullYear();
    const month = today.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const days: { day: number; count: number; isToday: boolean }[] = [];
    for (let i = 0; i < firstDay; i++) {
      days.push({ day: 0, count: 0, isToday: false });
    }
    for (let d = 1; d <= daysInMonth; d++) {
      const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
      days.push({
        day: d,
        count: heatmap[dateStr] || 0,
        isToday: d === today.getDate(),
      });
    }
    return days;
  };

  const getHeatColor = (count: number) => {
    if (count === 0) return 'bg-gray-100';
    if (count <= 5) return 'bg-green-200';
    if (count <= 15) return 'bg-green-300';
    if (count <= 30) return 'bg-green-400';
    if (count <= 50) return 'bg-green-500';
    return 'bg-green-600';
  };

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'ja-JP';
      u.rate = 0.8;
      speechSynthesis.speak(u);
    }
  };

  return (
    <div className="container mx-auto px-4 py-6 max-w-2xl pb-24">
      <div className="flex items-center justify-between mb-5">
        <Link href="/" className="text-gray-600 hover:text-gray-900">
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <h1 className="text-xl font-bold text-gray-900">学习统计</h1>
        <div className="w-6" />
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-5 bg-gray-100 rounded-xl p-1">
        {[
          { key: 'overview', label: '概览', icon: Target },
          { key: 'calendar', label: '日历', icon: Calendar },
          { key: 'review', label: '错题本', icon: BookOpen },
        ].map((tab) => (
          <button
            key={tab.key}
            onClick={() => setActiveTab(tab.key as any)}
            className={`flex-1 py-2 px-3 rounded-lg font-bold text-sm transition-all flex items-center justify-center gap-1 ${
              activeTab === tab.key ? 'bg-white text-gray-900 shadow-sm' : 'text-gray-500'
            }`}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Overview */}
      {activeTab === 'overview' && (
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <BookOpen className="w-7 h-7 text-indigo-500 mb-2" />
              <p className="text-2xl font-bold text-gray-900">{learnedWords}</p>
              <p className="text-sm text-gray-500">已学单词</p>
            </div>
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <Target className="w-7 h-7 text-green-500 mb-2" />
              <p className="text-2xl font-bold text-gray-900">{accuracy}%</p>
              <p className="text-sm text-gray-500">正确率</p>
            </div>
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <Trophy className="w-7 h-7 text-yellow-500 mb-2" />
              <p className="text-2xl font-bold text-gray-900">{progress.completedLevels.length}</p>
              <p className="text-sm text-gray-500">通关关卡</p>
            </div>
            <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
              <Coins className="w-7 h-7 text-yellow-500 mb-2" />
              <p className="text-2xl font-bold text-gray-900">{progress.totalCoinsEarned}</p>
              <p className="text-sm text-gray-500">累计金币</p>
            </div>
          </div>

          {/* Progress */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-3">学习进度</h3>
            <div className="w-full bg-gray-100 rounded-full h-3 mb-2">
              <div
                className="bg-gradient-to-r from-indigo-500 to-purple-500 h-3 rounded-full transition-all duration-500"
                style={{ width: `${(learnedWords / totalWords) * 100}%` }}
              />
            </div>
            <p className="text-sm text-gray-500">{learnedWords}/{totalWords} 单词 ({Math.round((learnedWords / totalWords) * 100)}%)</p>
          </div>

          {/* Level & XP */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-3">等级信息</h3>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center shadow-lg">
                <span className="text-xl font-bold text-white">{progress.level}</span>
              </div>
              <div className="flex-1">
                <p className="text-sm text-gray-500 mb-1">经验值：{progress.xp} / {progress.level * 100}</p>
                <div className="w-full bg-gray-100 rounded-full h-2">
                  <div
                    className="bg-gradient-to-r from-yellow-400 to-orange-400 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${(progress.xp / (progress.level * 100)) * 100}%` }}
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Ebbinghaus Review Status */}
          <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 mb-3">艾宾浩斯复习</h3>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div>
                <p className="text-xl font-bold text-indigo-600">{progress.reviewSchedule.length}</p>
                <p className="text-xs text-gray-500">在学单词</p>
              </div>
              <div>
                <p className="text-xl font-bold text-amber-600">{reviewWords.length}</p>
                <p className="text-xs text-gray-500">待复习</p>
              </div>
              <div>
                <p className="text-xl font-bold text-green-600">{accuracy}%</p>
                <p className="text-xs text-gray-500">复习正确率</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Calendar */}
      {activeTab === 'calendar' && (
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-900 mb-4">
            {new Date().getFullYear()}年 {new Date().getMonth() + 1}月
          </h3>
          <div className="grid grid-cols-7 gap-1 mb-2">
            {['日', '一', '二', '三', '四', '五', '六'].map((d) => (
              <div key={d} className="text-center text-xs text-gray-400 font-bold py-1">{d}</div>
            ))}
          </div>
          <div className="grid grid-cols-7 gap-1">
            {getCalendarData().map((day, idx) => (
              <div
                key={idx}
                className={`aspect-square flex flex-col items-center justify-center rounded-lg text-xs relative ${
                  day.day === 0 ? '' :
                  day.isToday ? `${getHeatColor(day.count)} ring-2 ring-indigo-400 font-bold` :
                  day.count > 0 ? getHeatColor(day.count) : 'text-gray-400'
                }`}
              >
                {day.day > 0 && (
                  <>
                    <span>{day.day}</span>
                    {day.count > 0 && <span className="text-[8px] opacity-70">{day.count}</span>}
                  </>
                )}
              </div>
            ))}
          </div>
          <div className="flex items-center gap-3 mt-4 text-xs text-gray-500">
            <span>少</span>
            {['bg-gray-100', 'bg-green-200', 'bg-green-300', 'bg-green-400', 'bg-green-500', 'bg-green-600'].map((c, i) => (
              <div key={i} className={`w-4 h-4 rounded ${c}`} />
            ))}
            <span>多</span>
          </div>
        </div>
      )}

      {/* Review */}
      {activeTab === 'review' && (
        <div className="space-y-3">
          {reviewWords.length === 0 ? (
            <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 text-center">
              <Trophy className="w-12 h-12 text-green-500 mx-auto mb-4" />
              <p className="text-gray-500">暂无需要复习的单词</p>
            </div>
          ) : (
            reviewWords.map((word) => {
              const schedule = progress.reviewSchedule.find((s) => s.wordId === word.id);
              return (
                <div key={word.id} className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="text-xl font-bold text-gray-900 text-jp">{word.japanese}</p>
                        <p className="text-sm text-gray-500 text-jp">{word.kana}</p>
                      </div>
                      <p className="text-sm text-gray-600 mt-1">{getMeaningCn(word)}</p>
                      {schedule && (
                        <p className="text-xs text-amber-600 mt-1">
                          已复习 {schedule.reviewCount} 次 · 间隔 {schedule.interval} 天
                        </p>
                      )}
                    </div>
                    <button onClick={() => speak(word.japanese)} className="p-2 bg-indigo-50 rounded-full hover:bg-indigo-100">
                      <Volume2 className="w-5 h-5 text-indigo-600" />
                    </button>
                    <button
                      onClick={() => removeReviewWord(word.id)}
                      className="p-2 bg-green-50 rounded-full hover:bg-green-100"
                      title="标记为已掌握"
                    >
                      <Target className="w-5 h-5 text-green-600" />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>
      )}
    </div>
  );
}
