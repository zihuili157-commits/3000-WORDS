'use client';

import { useState } from 'react';
import { useProgress } from '@/hooks/useProgress';
import { useAuth } from '@/hooks/useAuth';
import { WORDS, WORDS_PER_LEVEL, TOTAL_LEVELS, getLevelWords as getLevelWordsFromData } from '@/data/words';
import { LEVEL_GAMES, MiniGameType } from '@/types';
import { Lock, Star, ArrowLeft, Trophy } from 'lucide-react';
import Link from 'next/link';
import MiniGamePlayer from '@/components/games/MiniGamePlayer';

type QuizState = 'map' | 'playing' | 'result';

export default function QuizPage() {
  const { user } = useAuth();
  const { progress, completeLevel } = useProgress(user?.id);
  const [quizState, setQuizState] = useState<QuizState>('map');
  const [selectedLevel, setSelectedLevel] = useState(1);
  const [result, setResult] = useState({ score: 0, total: 0, stars: 0, coins: 0 });

  const totalLevels = TOTAL_LEVELS; // 60关
  const wordsPerLevel = WORDS_PER_LEVEL; // 50词/关

  const getLevelWords = (level: number) => {
    return getLevelWordsFromData(level);
  };

  const getLevelGame = (level: number): { type: MiniGameType; name: string; icon: string } => {
    return LEVEL_GAMES[(level - 1) % LEVEL_GAMES.length];
  };

  const startLevel = (level: number) => {
    setSelectedLevel(level);
    setQuizState('playing');
  };

  const handleGameComplete = (score: number, total: number) => {
    const ratio = total > 0 ? score / total : 0;
    const stars = ratio >= 0.9 ? 3 : ratio >= 0.7 ? 2 : ratio >= 0.5 ? 1 : 0;
    const coins = stars * 10 + 5;
    completeLevel(selectedLevel, stars);
    setResult({ score, total, stars, coins });
    setQuizState('result');
  };

  // Playing View
  if (quizState === 'playing') {
    const levelWords = getLevelWords(selectedLevel);
    const game = getLevelGame(selectedLevel);
    if (levelWords.length === 0) {
      return (
        <div className="container mx-auto px-4 py-6 max-w-2xl pb-24 text-center">
          <p className="text-gray-500 mb-4">本关暂无单词数据</p>
          <button onClick={() => setQuizState('map')} className="px-6 py-3 bg-indigo-600 text-white rounded-xl font-bold">返回地图</button>
        </div>
      );
    }
    return (
      <MiniGamePlayer
        gameType={game.type}
        words={levelWords}
        allPoolWords={WORDS}
        level={selectedLevel}
        onComplete={handleGameComplete}
        onExit={() => setQuizState('map')}
      />
    );
  }

  // Result View
  if (quizState === 'result') {
    return (
      <div className="container mx-auto px-4 py-6 max-w-2xl pb-24">
        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-100 text-center">
          <div className="text-6xl mb-4">
            {result.stars >= 3 ? '🏆' : result.stars >= 2 ? '🎉' : result.stars >= 1 ? '👍' : '😅'}
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {result.stars >= 3 ? '完美通关!' : result.stars >= 2 ? '表现不错!' : result.stars >= 1 ? '勉强通过' : '再接再厉!'}
          </h2>
          <p className="text-gray-500 mb-4">第 {selectedLevel} 关</p>

          <div className="flex justify-center gap-2 mb-6">
            {[1, 2, 3].map((s) => (
              <Star key={s} className={`w-10 h-10 ${s <= result.stars ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-200 text-gray-200'}`} />
            ))}
          </div>

          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bg-indigo-50 rounded-xl p-3">
              <p className="text-2xl font-bold text-indigo-600">{result.score}</p>
              <p className="text-xs text-gray-500">正确</p>
            </div>
            <div className="bg-purple-50 rounded-xl p-3">
              <p className="text-2xl font-bold text-purple-600">{result.total}</p>
              <p className="text-xs text-gray-500">总题数</p>
            </div>
            <div className="bg-yellow-50 rounded-xl p-3">
              <p className="text-2xl font-bold text-yellow-600">+{result.coins}</p>
              <p className="text-xs text-gray-500">金币</p>
            </div>
          </div>

          <div className="flex gap-3">
            <button onClick={() => setQuizState('map')} className="flex-1 py-3 bg-gray-100 text-gray-700 font-bold rounded-xl">返回地图</button>
            <button onClick={() => startLevel(selectedLevel)} className="flex-1 py-3 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold rounded-xl">再玩一次</button>
          </div>
        </div>
      </div>
    );
  }

  // Map View
  return (
    <div className="container mx-auto px-4 py-6 max-w-2xl pb-24">
      <div className="flex items-center justify-between mb-5">
        <Link href="/" className="text-gray-600 hover:text-gray-900">
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <h1 className="text-xl font-bold text-gray-900">闯关模式</h1>
        <div className="flex items-center gap-1 bg-yellow-50 px-3 py-1 rounded-full">
          <Trophy className="w-4 h-4 text-yellow-600" />
          <span className="text-sm font-bold text-yellow-700">{progress.completedLevels.length}/{totalLevels}</span>
        </div>
      </div>

      {/* Progress bar */}
      <div className="mb-6">
        <div className="flex justify-between text-xs text-gray-500 mb-1">
          <span>通关进度</span>
          <span>{progress.completedLevels.length}/{totalLevels}</span>
        </div>
        <div className="w-full bg-gray-100 rounded-full h-2">
          <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full transition-all" style={{ width: `${(progress.completedLevels.length / totalLevels) * 100}%` }} />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {Array.from({ length: totalLevels }).map((_, i) => {
          const level = i + 1;
          const isCompleted = progress.completedLevels.includes(level);
          const isUnlocked = level === 1 || progress.completedLevels.includes(level - 1);
          const levelData = progress.levelStars[level];
          const stars = levelData?.stars || 0;
          const game = getLevelGame(level);
          const levelWords = getLevelWords(level);
          const hasWords = levelWords.length > 0;
          const canPlay = isUnlocked && hasWords;

          return (
            <button
              key={level}
              onClick={() => canPlay && startLevel(level)}
              disabled={!canPlay}
              className={`relative p-4 rounded-2xl border-2 transition-all ${
                isCompleted
                  ? 'bg-gradient-to-br from-green-50 to-emerald-50 border-green-200 active:scale-95'
                  : canPlay
                  ? 'bg-gradient-to-br from-indigo-50 to-purple-50 border-indigo-200 hover:shadow-md active:scale-95'
                  : 'bg-gray-50 border-gray-200 cursor-not-allowed opacity-50'
              }`}
            >
              {!isUnlocked && (
                <Lock className="absolute top-2 right-2 w-4 h-4 text-gray-400" />
              )}
              {isCompleted && (
                <div className="absolute top-2 right-2">
                  <span className="text-xs font-bold text-green-600 bg-green-100 px-1.5 py-0.5 rounded">CLEAR</span>
                </div>
              )}
              <div className="text-left">
                <p className="text-xs text-gray-500 mb-1">第 {level} 关</p>
                <p className="text-2xl mb-1">{game.icon}</p>
                <p className="text-xs font-bold text-gray-700 truncate">{game.name}</p>
                <p className={`text-xs mt-1 ${hasWords ? 'text-gray-400' : 'text-gray-300'}`}>
                  {hasWords ? `${levelWords.length} 词` : '未开放'}
                </p>
              </div>
              {isCompleted && (
                <div className="flex justify-center gap-0.5 mt-2">
                  {Array.from({ length: 3 }).map((_, si) => (
                    <Star
                      key={si}
                      className={`w-3 h-3 ${
                        si < stars ? 'fill-yellow-400 text-yellow-400' : 'fill-gray-200 text-gray-200'
                      }`}
                    />
                  ))}
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
