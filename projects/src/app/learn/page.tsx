'use client';

import { useState, useEffect, useMemo, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import { useAuth } from '@/hooks/useAuth';
import { useProgress } from '@/hooks/useProgress';
import { WORDS, getMeaningCn } from '@/data/words';
import { getCollocations, hasCollocations } from '@/data/collocations';
import { Volume2, RotateCw, Check, X, ArrowLeft, ArrowRight, BookOpen, Clock, Lightbulb, Home, Trophy, Coins, Zap, Play, RotateCcw } from 'lucide-react';
import Link from 'next/link';

// Confetti component for celebration
function Confetti() {
  const colors = ['#f472b6', '#6366f1', '#34d399', '#fbbf24', '#f87171', '#a78bfa'];
  const confettiPieces = useMemo(() => Array.from({ length: 50 }, (_, i) => ({
    id: i,
    left: Math.random() * 100,
    delay: Math.random() * 2,
    duration: 2 + Math.random() * 2,
    color: colors[Math.floor(Math.random() * colors.length)],
    size: 8 + Math.random() * 8,
  })), []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-40">
      {confettiPieces.map((piece: { id: number; left: number; delay: number; duration: number; color: string; size: number }) => (
        <div
          key={piece.id}
          className="absolute animate-confetti-fall"
          style={{
            left: `${piece.left}%`,
            top: '-20px',
            animationDelay: `${piece.delay}s`,
            animationDuration: `${piece.duration}s`,
          }}
        >
          <div
            className="rounded-sm"
            style={{
              width: `${piece.size}px`,
              height: `${piece.size}px`,
              backgroundColor: piece.color,
            }}
          />
        </div>
      ))}
    </div>
  );
}

// Completion screen component
function CompletionScreen({ 
  stats, 
  isReviewMode,
  onGoHome 
}: { 
  stats: { total: number; newLearned: number; reviewed: number; reviewAgain: number; coins: number; exp: number };
  isReviewMode: boolean;
  onGoHome: () => void;
}) {
  return (
    <>
      <Confetti />
      <div className="min-h-screen bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 flex flex-col items-center justify-center p-6 text-white">
        {/* Title */}
        <div className="text-center mb-8 animate-bounce-in">
          <p className="text-6xl mb-4">🎉</p>
          <h1 className="text-3xl font-bold mb-2">今日の学習完了！</h1>
          <p className="text-lg opacity-90">今日学习完成！</p>
        </div>

        {/* Stats Cards */}
        <div className="w-full max-w-sm space-y-3 mb-8">
          <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 flex items-center gap-4">
            <div className="p-3 bg-white/30 rounded-xl">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm opacity-80">本次学习</p>
              <p className="text-2xl font-bold">{stats.total} 个单词</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 text-center">
              <p className="text-sm opacity-80 mb-1">新学</p>
              <p className="text-2xl font-bold text-green-300">{stats.newLearned}</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 text-center">
              <p className="text-sm opacity-80 mb-1">复习</p>
              <p className="text-2xl font-bold text-blue-300">{stats.reviewed}</p>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 text-center">
              <p className="text-sm opacity-80 mb-1">待复习</p>
              <p className="text-2xl font-bold text-amber-300">{stats.reviewAgain}</p>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 flex items-center gap-3">
              <Coins className="w-8 h-8 text-yellow-300" />
              <div>
                <p className="text-xs opacity-80">获得金币</p>
                <p className="text-xl font-bold">+{stats.coins}</p>
              </div>
            </div>
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-4 flex items-center gap-3">
              <Zap className="w-8 h-8 text-purple-300" />
              <div>
                <p className="text-xs opacity-80">获得经验</p>
                <p className="text-xl font-bold">+{stats.exp}</p>
              </div>
            </div>
          </div>
        </div>

        {/* Encouragement */}
        <div className="text-center mb-8">
          <p className="text-xl font-bold mb-1">お疲れ様でした！</p>
          <p className="text-base opacity-90">辛苦了！明天继续加油！</p>
        </div>

        {/* Home Button */}
        <button
          onClick={onGoHome}
          className="w-full max-w-sm py-4 bg-white text-indigo-600 font-bold text-lg rounded-2xl shadow-lg hover:shadow-xl transition-all active:scale-95 flex items-center justify-center gap-2"
        >
          <Home className="w-5 h-5" />
          ホームに戻る（返回首页）
        </button>
      </div>
    </>
  );
}

// Home view with three buttons
function LearnHome({ onStartLearning, onStartReview, onContinue, userId }: {
  onStartLearning: () => void;
  onStartReview: () => void;
  onContinue: () => void;
  userId: string | null;
}) {
  const { progress, getTodayData, getUnlearnedCount, getReviewCount } = useProgress(userId);
  
  const todayData = getTodayData();
  const unlearnedCount = getUnlearnedCount();
  const reviewCount = getReviewCount();
  
  const dailyGoal = progress.dailyGoal || 50;
  const todayNewLearned = todayData.newWordsLearned;
  const todayProgress = todayNewLearned + todayData.wordsReviewed;
  const progressPercent = Math.min(100, (todayProgress / dailyGoal) * 100);
  
  // Check if today's daily goal is completed
  const isDailyGoalCompleted = todayNewLearned >= dailyGoal;

  return (
    <div className="container mx-auto px-4 py-6 max-w-2xl pb-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <Link href="/" className="text-gray-600 hover:text-gray-900">
          <ArrowLeft className="w-6 h-6" />
        </Link>
        <h1 className="text-xl font-bold text-gray-900 flex items-center gap-2">
          <BookOpen className="w-6 h-6 text-indigo-500" />
          学習モード（学习模式）
        </h1>
        <div className="w-6" />
      </div>

      {/* Today's Progress Card */}
      <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl p-5 mb-6 text-white shadow-lg">
        <div className="flex items-center gap-2 mb-3">
          <span className="text-2xl">📊</span>
          <h2 className="text-lg font-bold">今日进度</h2>
        </div>
        
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm opacity-90">今日任务</span>
          <span className="text-lg font-bold">{todayProgress}/{dailyGoal}</span>
        </div>
        
        <div className="w-full bg-white/20 rounded-full h-3 mb-4">
          <div
            className="h-3 rounded-full bg-white transition-all duration-500"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
        
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white/10 rounded-xl p-3 text-center">
            <p className="text-xs opacity-80 mb-1">今日新学</p>
            <p className="text-2xl font-bold">{todayData.newWordsLearned}</p>
          </div>
          <div className="bg-white/10 rounded-xl p-3 text-center">
            <p className="text-xs opacity-80 mb-1">今日复习</p>
            <p className="text-2xl font-bold">{todayData.wordsReviewed}</p>
          </div>
        </div>
      </div>

      {/* Three Action Buttons */}
      <div className="space-y-4">
        {/* Button 1: Start Learning New Words (Daily Task) */}
        <button
          onClick={onStartLearning}
          disabled={isDailyGoalCompleted || unlearnedCount === 0}
          className={`w-full bg-white rounded-2xl p-5 shadow-sm border border-gray-100 transition-all active:scale-[0.98] text-left ${
            isDailyGoalCompleted 
              ? 'opacity-60 cursor-not-allowed' 
              : 'hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed'
          }`}
        >
          <div className="flex items-start gap-4">
            <div className={`p-3 rounded-xl text-white shrink-0 ${
              isDailyGoalCompleted 
                ? 'bg-gradient-to-br from-green-600 to-emerald-700' 
                : 'bg-gradient-to-br from-green-400 to-emerald-500'
            }`}>
              <span className="text-2xl">{isDailyGoalCompleted ? '✅' : '🆕'}</span>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-900 mb-1">
                {isDailyGoalCompleted ? '今日已完成' : '开始学习'}
              </h3>
              <p className="text-sm text-gray-500 mb-2">
                {isDailyGoalCompleted ? '今日50个新词已学完！' : '学习今天的新词（50个）'}
              </p>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <span>剩余未学：</span>
                <span className="font-bold text-indigo-500">{unlearnedCount}</span>
                <span>个</span>
              </div>
            </div>
            {!isDailyGoalCompleted && <ArrowRight className="w-5 h-5 text-gray-400 mt-2" />}
          </div>
        </button>

        {/* Button 2: Review Old Words */}
        <button
          onClick={onStartReview}
          disabled={reviewCount === 0}
          className="w-full bg-white rounded-2xl p-5 shadow-sm border border-gray-100 hover:shadow-md transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed text-left"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 bg-gradient-to-br from-amber-400 to-orange-500 rounded-xl text-white shrink-0">
              <span className="text-2xl">🔄</span>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-900 mb-1">复习旧词</h3>
              <p className="text-sm text-gray-500 mb-2">基于艾宾浩斯遗忘曲线复习</p>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <span>待复习：</span>
                <span className="font-bold text-amber-500">{reviewCount}</span>
                <span>个单词</span>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-gray-400 mt-2" />
          </div>
        </button>

        {/* Button 3: Continue Learning (Always available for learning more) */}
        <button
          onClick={onContinue}
          disabled={unlearnedCount === 0}
          className="w-full bg-white rounded-2xl p-5 shadow-sm border-2 border-indigo-200 hover:shadow-md transition-all active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed text-left"
        >
          <div className="flex items-start gap-4">
            <div className="p-3 bg-gradient-to-br from-indigo-400 to-purple-500 rounded-xl text-white shrink-0">
              <span className="text-2xl">▶️</span>
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold text-gray-900 mb-1">继续学习</h3>
              <p className="text-sm text-gray-500 mb-2">继续学习下一组新词（50个）</p>
              <div className="flex items-center gap-2 text-xs text-gray-400">
                <span>今日已学</span>
                <span className="font-bold text-indigo-500">{todayNewLearned}</span>
                <span>个，继续挑战！</span>
              </div>
            </div>
            <ArrowRight className="w-5 h-5 text-indigo-400 mt-2" />
          </div>
        </button>
      </div>

      {/* Tips */}
      <div className="mt-6 bg-gray-50 rounded-xl p-4">
        <div className="flex items-start gap-2">
          <Lightbulb className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <div className="text-sm text-gray-600">
            <p className="font-medium text-gray-700 mb-1">学习小贴士</p>
            <p>每天学习50个新单词，配合艾宾浩斯曲线复习，效果最佳！</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// Learning content component
function LearnContent({ userId }: { userId: string | null }) {
  const { progress, markWordLearned, getWordsDueForReview, completeReview, addCoins, addExp, startNewLearningSession, startReviewSession, continueSession, updateSessionProgress, clearSession, hasContinuableSession } = useProgress(userId);

  const [view, setView] = useState<'home' | 'learning'>('home');
  const [isReviewMode, setIsReviewMode] = useState(false);
  const [words, setWords] = useState<typeof WORDS>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);
  const [showFeedback, setShowFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [showConjugations, setShowConjugations] = useState(true);
  const [isCompleted, setIsCompleted] = useState(false);
  
  // Stats tracking - use Sets to track unique words
  const [sessionStats, setSessionStats] = useState({
    total: 0,
    newLearned: 0,      // 新学：从未学过的单词
    reviewed: 0,        // 复习：已经学过的单词
    reviewAgain: 0,
    coins: 0,
    exp: 0,
  });
  const [learnedWordIds, setLearnedWordIds] = useState<Set<number>>(new Set());
  const [reviewedWordIds, setReviewedWordIds] = useState<Set<number>>(new Set());

  const currentWord = words[currentIndex];
  const progressPercent = words.length > 0 ? ((currentIndex + 1) / words.length) * 100 : 0;

  const speak = (text: string) => {
    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ja-JP';
      utterance.rate = 0.8;
      speechSynthesis.speak(utterance);
    }
  };

  const handleFlip = () => setIsFlipped(!isFlipped);

  // Start new learning session or continue existing one
  const handleStartLearning = () => {
    // First check if there's an existing session to continue
    if (hasContinuableSession()) {
      const session = continueSession();
      if (session) {
        const sessionWords = WORDS.filter((w) => session.wordIds.includes(w.id));
        setWords(sessionWords);
        setCurrentIndex(session.currentIndex);
        setIsReviewMode(false);
        setView('learning');
        resetStats();
        return;
      }
    }
    
    // No existing session, start a new one
    const session = startNewLearningSession();
    if (session) {
      const sessionWords = WORDS.filter((w) => session.wordIds.includes(w.id));
      setWords(sessionWords);
      setCurrentIndex(session.currentIndex);
      setIsReviewMode(false);
      setView('learning');
      resetStats();
    }
  };

  // Start review session
  const handleStartReview = () => {
    const session = startReviewSession();
    if (session) {
      const sessionWords = WORDS.filter((w) => session.wordIds.includes(w.id));
      setWords(sessionWords);
      setCurrentIndex(session.currentIndex);
      setIsReviewMode(true);
      setView('learning');
      resetStats();
    }
  };

  // Continue learning - start a new batch of 50 words
  const handleContinue = () => {
    // Start a new learning session (next 50 words)
    const session = startNewLearningSession();
    if (session) {
      const sessionWords = WORDS.filter((w) => session.wordIds.includes(w.id));
      setWords(sessionWords);
      setCurrentIndex(session.currentIndex);
      setIsReviewMode(false);
      setView('learning');
      resetStats();
    }
  };

  const resetStats = () => {
    setSessionStats({
      total: 0,
      newLearned: 0,
      reviewed: 0,
      reviewAgain: 0,
      coins: 0,
      exp: 0,
    });
    setLearnedWordIds(new Set());
    setReviewedWordIds(new Set());
    setIsCompleted(false);
    setIsFlipped(false);
    setShowConjugations(true);
  };

  const handleNext = (learned: boolean) => {
    if (!currentWord) return;

    const wordId = currentWord.id;
    const isNewWord = !progress.learnedWords.includes(wordId);
    
    // Only count each unique word once
    if (learned && !learnedWordIds.has(wordId)) {
      setLearnedWordIds(prev => new Set(prev).add(wordId));
      
      if (isNewWord) {
        // 新学单词
        setSessionStats(prev => ({
          ...prev,
          total: prev.total + 1,
          newLearned: prev.newLearned + 1,
          coins: prev.coins + 2,
          exp: prev.exp + 5,
        }));
      } else {
        // 复习单词（已经学过）
        setSessionStats(prev => ({
          ...prev,
          total: prev.total + 1,
          reviewed: prev.reviewed + 1,
          coins: prev.coins + 1,
          exp: prev.exp + 2,
        }));
      }
    } else if (!learned && !reviewedWordIds.has(wordId)) {
      // 标记为需要再复习
      setReviewedWordIds(prev => new Set(prev).add(wordId));
      setSessionStats(prev => ({
        ...prev,
        total: prev.total + 1,
        reviewAgain: prev.reviewAgain + 1,
        exp: prev.exp + 1,
      }));
    } else {
      // Word already counted, just update total interactions
      setSessionStats(prev => ({
        ...prev,
        total: prev.total + 1,
      }));
    }

    if (isReviewMode) {
      completeReview(wordId, learned ? 'good' : 'again');
    } else {
      if (learned) {
        markWordLearned(wordId);
      }
    }

    setShowFeedback(learned ? 'correct' : 'wrong');

    setTimeout(() => {
      setShowFeedback(null);
      setIsFlipped(false);
      setShowConjugations(true);
      
      const newIndex = currentIndex + 1;
      setCurrentIndex(newIndex);
      
      // Update session progress
      updateSessionProgress(newIndex);
      
      if (newIndex >= words.length) {
        // Learning completed!
        setIsCompleted(true);
        clearSession();
      }
    }, 600);
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setIsFlipped(false);
      setShowConjugations(true);
    }
  };

  // Show home view
  if (view === 'home') {
    return (
      <LearnHome
        onStartLearning={handleStartLearning}
        onStartReview={handleStartReview}
        onContinue={handleContinue}
        userId={userId}
      />
    );
  }

  // Show completion screen
  if (isCompleted) {
    return (
      <CompletionScreen 
        stats={sessionStats}
        isReviewMode={isReviewMode}
        onGoHome={() => setView('home')}
      />
    );
  }

  if (words.length === 0 || !currentWord) {
    return (
      <div className="container mx-auto px-4 py-6 max-w-2xl text-center pb-24">
        <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100">
          <div className="text-5xl mb-4">{isReviewMode ? '🎉' : '📚'}</div>
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            {isReviewMode ? '暂无需要复习的单词' : '今日任务已完成！'}
          </h2>
          <p className="text-gray-600 mb-6">
            {isReviewMode ? '艾宾浩斯曲线会在合适的时间提醒你复习' : '太棒了！你已经完成了今天的学习任务。'}
          </p>
          <button
            onClick={() => setView('home')}
            className="inline-block bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold py-3 px-6 rounded-xl hover:opacity-90 transition-opacity"
          >
            返回首页
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-6 max-w-2xl pb-24">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <button onClick={() => setView('home')} className="text-gray-600 hover:text-gray-900">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="flex items-center gap-2">
          {isReviewMode ? (
            <><Clock className="w-5 h-5 text-amber-500" /><h1 className="text-lg font-bold text-gray-900">复习模式</h1></>
          ) : (
            <><BookOpen className="w-5 h-5 text-indigo-500" /><h1 className="text-lg font-bold text-gray-900">学习模式</h1></>
          )}
        </div>
        <span className="text-sm text-gray-500 font-mono">{currentIndex + 1}/{words.length}</span>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-gray-100 rounded-full h-2 mb-5">
        <div
          className={`h-2 rounded-full transition-all duration-300 ${
            isReviewMode ? 'bg-gradient-to-r from-amber-400 to-orange-500' : 'bg-gradient-to-r from-indigo-500 to-purple-500'
          }`}
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      {/* Card - Click to flip */}
      <div
        className="card-flip mb-5 cursor-pointer"
        style={{ minHeight: '420px' }}
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <div className={`card-flip-inner w-full ${isFlipped ? 'flipped' : ''}`} style={{ minHeight: '420px' }}>
          {/* Front - Japanese side */}
          <div className="card-front bg-white rounded-2xl shadow-lg border border-gray-100 p-8 flex flex-col items-center justify-center" style={{ minHeight: '320px' }}>
            <p className="text-6xl font-bold text-gray-900 mb-4 text-jp text-center">
              {currentWord.japanese}
            </p>
            <p className="text-xl text-gray-500 text-jp mb-2">{currentWord.kana}</p>
            <p className="text-sm text-gray-400 mb-4">[{currentWord.pos}]</p>
            <button
              onClick={(e) => { e.stopPropagation(); speak(currentWord.japanese); }}
              className="p-3 bg-indigo-50 rounded-full hover:bg-indigo-100 transition-colors mb-4"
            >
              <Volume2 className="w-6 h-6 text-indigo-500" />
            </button>
            <p className="text-sm text-gray-400">点击卡片翻转查看释义</p>
          </div>

          {/* Back - Meaning side */}
          <div className="card-back bg-gradient-to-br from-indigo-500 to-purple-600 rounded-2xl shadow-lg p-6 flex flex-col text-white">
            <div className="text-center mb-4">
              <p className="text-2xl font-bold text-jp">{currentWord.japanese}</p>
              <p className="text-sm opacity-80 text-jp">{currentWord.kana}</p>
            </div>
            
            <div className="bg-white/10 rounded-xl p-4 mb-3">
              <p className="text-xl font-bold text-center mb-1">{getMeaningCn(currentWord)}</p>
              <p className="text-sm opacity-70 text-center">{currentWord.meaning_en}</p>
            </div>
            
            {/* Collocations */}
            {hasCollocations(currentWord.japanese) && (
              <div className="bg-white/10 rounded-xl p-3 mb-3">
                <div className="flex items-center gap-1 mb-2">
                  <Lightbulb className="w-4 h-4 text-amber-300" />
                  <span className="text-xs font-medium text-amber-200">惯用搭配</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {getCollocations(currentWord.japanese).slice(0, 4).map((col, i) => (
                    <button
                      key={i}
                      onClick={(e) => { e.stopPropagation(); speak(col); }}
                      className="px-3 py-1 bg-white/20 rounded-full text-xs hover:bg-white/30 transition-colors text-jp"
                    >
                      {col}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Conjugations toggle */}
            {currentWord.conjugations && Object.keys(currentWord.conjugations).length > 0 && (
              <button
                onClick={(e) => { e.stopPropagation(); setShowConjugations(!showConjugations); }}
                className="px-4 py-2 bg-white/20 rounded-full text-sm hover:bg-white/30 transition-colors self-center"
              >
                {showConjugations ? '收起变形' : '查看语尾变形'}
              </button>
            )}

            {/* Conjugations display */}
            {showConjugations && currentWord.conjugations && (
              <div className="mt-3 grid grid-cols-2 gap-2">
                {Object.entries(currentWord.conjugations).map(([name, conj]) => (
                  <div key={name} className="bg-white/10 rounded-lg p-2 text-center">
                    <p className="text-xs opacity-70">{name}</p>
                    <p className="text-sm font-bold text-jp">{conj.form}</p>
                  </div>
                ))}
              </div>
            )}
            
            <p className="text-xs opacity-50 text-center mt-auto pt-2">点击卡片翻回正面</p>
          </div>
        </div>
      </div>

      {/* Example sentence - displayed separately below the card */}
      {isFlipped && currentWord.example && (
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-4 mb-5">
          <div className="flex items-center gap-2 mb-2">
            <BookOpen className="w-4 h-4 text-indigo-500" />
            <p className="text-sm font-bold text-gray-700">例句</p>
          </div>
          <p className="text-lg text-jp text-gray-900 mb-1">{currentWord.example.jp}</p>
          <p className="text-sm text-jp text-gray-500 mb-1">{currentWord.example.kana}</p>
          <p className="text-sm text-gray-600">{currentWord.example.cn}</p>
        </div>
      )}

      {/* Feedback overlay - small, near button area */}
      {showFeedback && (
        <div className={`fixed bottom-32 left-1/2 -translate-x-1/2 z-50 pointer-events-none flex items-center justify-center`}>
          <div className={`text-4xl animate-bounce-in rounded-full w-16 h-16 flex items-center justify-center shadow-lg ${
            showFeedback === 'correct' ? 'text-green-500 bg-green-50' : 'text-red-500 bg-red-50'
          }`}>
            {showFeedback === 'correct' ? '✓' : '✗'}
          </div>
        </div>
      )}

      {/* Action buttons */}
      <div className="flex items-center justify-between gap-3">
        <button
          onClick={handlePrev}
          disabled={currentIndex === 0}
          className="p-3 rounded-xl bg-gray-100 text-gray-600 disabled:opacity-30 hover:bg-gray-200 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        
        <button
          onClick={() => handleNext(false)}
          className="flex-1 py-4 bg-red-50 text-red-500 font-bold rounded-xl hover:bg-red-100 transition-colors flex items-center justify-center gap-2"
        >
          <X className="w-5 h-5" />
          不记得
        </button>
        
        <button
          onClick={() => handleNext(true)}
          className="flex-1 py-4 bg-green-50 text-green-600 font-bold rounded-xl hover:bg-green-100 transition-colors flex items-center justify-center gap-2"
        >
          <Check className="w-5 h-5" />
          记住了
        </button>

        <button
          onClick={handleFlip}
          className="p-3 rounded-xl bg-gray-100 text-gray-600 hover:bg-gray-200 transition-colors"
        >
          <RotateCw className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

export default function LearnPage() {
  const { user } = useAuth();
  const userId = user?.id || null;
  return (
    <Suspense fallback={<div className="container mx-auto px-4 py-6 text-center">加载中...</div>}>
      <LearnContent userId={userId} />
    </Suspense>
  );
}
