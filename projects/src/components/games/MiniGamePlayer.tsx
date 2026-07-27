'use client';

import { useState, useEffect, useCallback, useRef, useMemo } from 'react';
import { Word, MiniGameType } from '@/types';
import { X, Volume2, Shield, Lightbulb } from 'lucide-react';
import { useProgress } from '@/hooks/useProgress';

interface Props {
  gameType: MiniGameType;
  words: Word[];
  allPoolWords: Word[]; // ALL words for generating distractors
  level: number;
  onComplete: (score: number, total: number) => void;
  onExit: () => void;
}

export default function MiniGamePlayer({ gameType, words, allPoolWords, level, onComplete, onExit }: Props) {
  const [score, setScore] = useState(0);
  const [current, setCurrent] = useState(0);
  const [combo, setCombo] = useState(0);
  const [timeLeft, setTimeLeft] = useState(30);
  const [gameOver, setGameOver] = useState(false);
  const [comboProtected, setComboProtected] = useState(false);
  const [hintUsed, setHintUsed] = useState(false);
  const { useShopItemByName, getShopItemCount } = useProgress();

  const total = words.length;
  const currentWord = words[current % words.length];
  const pool = allPoolWords.length > 3 ? allPoolWords : words;
  const streakFreezeCount = getShopItemCount('连击保护');
  const hintCount = getShopItemCount('提示卡');

  useEffect(() => {
    if (gameType !== 'speed-quiz' || gameOver) return;
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          setGameOver(true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [gameType, gameOver]);

  useEffect(() => {
    if (gameOver && gameType === 'speed-quiz') {
      onComplete(score, current);
    }
  }, [gameOver, gameType, score, current, onComplete]);

  const speak = useCallback((text: string) => {
    if ('speechSynthesis' in window) {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'ja-JP';
      u.rate = 0.8;
      speechSynthesis.speak(u);
    }
  }, []);

  const handleAnswer = useCallback((correct: boolean) => {
    if (gameOver) return;
    if (correct) {
      setScore((s) => s + 1);
      setCombo((c) => c + 1);
    } else {
      // 连击保护：如果有道具且当前有连击，消耗道具保护连击
      if (combo > 0 && useShopItemByName('连击保护')) {
        setComboProtected(true);
        setTimeout(() => setComboProtected(false), 2000);
      } else {
        setCombo(0);
      }
    }
    if (current + 1 >= total) {
      setGameOver(true);
      setTimeout(() => onComplete(correct ? score + 1 : score, total), 500);
    } else {
      setTimeout(() => setCurrent((c) => c + 1), 300);
    }
  }, [current, total, score, gameOver, onComplete, combo, useShopItemByName]);

  if (!currentWord) return null;

  // 提示卡：排除一个错误选项
  const handleUseHint = useCallback(() => {
    if (hintUsed) return;
    if (useShopItemByName('提示卡')) {
      setHintUsed(true);
    }
  }, [hintUsed, useShopItemByName]);

  // 切换到下一题时重置提示状态
  useEffect(() => {
    setHintUsed(false);
  }, [current]);

  const commonProps = { word: currentWord, allWords: pool, onAnswer: handleAnswer, onExit, current, total, score, combo, speak, hintUsed, hintCount, onUseHint: handleUseHint, comboProtected };

  switch (gameType) {
    case 'quiz-jp-cn':
      return <QuizJpCnGame {...commonProps} />;
    case 'quiz-cn-jp':
      return <QuizCnJpGame {...commonProps} />;
    case 'listen-quiz':
      return <ListenQuizGame {...commonProps} />;
    case 'fill-blank':
      return <FillBlankGame {...commonProps} />;
    case 'spell-challenge':
      return <SpellGame word={currentWord} onAnswer={handleAnswer} onExit={onExit} current={current} total={total} score={score} combo={combo} />;
    case 'speed-quiz':
      return <SpeedQuizGame {...commonProps} timeLeft={timeLeft} />;
    case 'combo-challenge':
      return <ComboGame {...commonProps} />;
    case 'match-pair':
      return <MatchPairGame words={pool} onComplete={onComplete} onExit={onExit} />;
    case 'memory-flip':
      return <MemoryFlipGame words={pool} onComplete={onComplete} onExit={onExit} />;
    case 'swipe-right':
      return <SwipeGame word={currentWord} allWords={pool} onAnswer={handleAnswer} onExit={onExit} current={current} total={total} score={score} combo={combo} />;
    case 'true-false':
      return <TrueFalseGame {...commonProps} />;
    case 'balloon-pop':
      return <BalloonPopGame {...commonProps} />;
    case 'bubble-pop':
      return <BubblePopGame words={pool} onComplete={onComplete} onExit={onExit} />;
    case 'bingo':
      return <BingoGame words={pool} onComplete={onComplete} onExit={onExit} />;
    case 'whack-a-mole':
      return <WhackAMoleGame words={pool} onComplete={onComplete} onExit={onExit} />;
    case 'word-rain':
      return <WordRainGame words={pool} onComplete={onComplete} onExit={onExit} />;
    case 'boss-battle':
      return <BossBattleGame {...commonProps} />;
    default:
      return <QuizJpCnGame {...commonProps} />;
  }
}

// ===== Shared UI Components =====
function GameHeader({ current, total, score, combo, onExit, extra, hintUsed, hintCount, onUseHint, comboProtected }: {
  current: number; total: number; score: number; combo: number; onExit: () => void; extra?: React.ReactNode;
  hintUsed?: boolean; hintCount?: number; onUseHint?: () => void; comboProtected?: boolean;
}) {
  return (
    <div className="flex items-center justify-between mb-4">
      <button onClick={onExit} className="text-gray-500 hover:text-gray-700"><X className="w-6 h-6" /></button>
      <div className="flex items-center gap-3">
        <span className="text-sm font-mono text-gray-500">{current + 1}/{total}</span>
        {comboProtected && (
          <span className="text-sm font-bold text-blue-500 animate-pulse flex items-center gap-1">
            <Shield className="w-4 h-4" /> 连击保护
          </span>
        )}
        {combo >= 3 && !comboProtected && <span className="text-sm font-bold text-orange-500 animate-pulse">x{combo}</span>}
        <span className="text-sm font-bold text-indigo-600">{score}分</span>
        {onUseHint && hintCount !== undefined && hintCount > 0 && !hintUsed && (
          <button
            onClick={onUseHint}
            className="flex items-center gap-1 px-2 py-1 bg-amber-50 text-amber-600 rounded-full text-xs font-bold hover:bg-amber-100 transition-colors"
          >
            <Lightbulb className="w-3.5 h-3.5" /> 提示({hintCount})
          </button>
        )}
        {extra}
      </div>
    </div>
  );
}

function ProgressBar({ current, total }: { current: number; total: number }) {
  return (
    <div className="w-full bg-gray-100 rounded-full h-2 mb-5">
      <div className="bg-gradient-to-r from-indigo-500 to-purple-500 h-2 rounded-full transition-all duration-300" style={{ width: `${((current + 1) / total) * 100}%` }} />
    </div>
  );
}

function FeedbackOverlay({ correct }: { correct: boolean }) {
  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center pointer-events-none animate-fade-in`}>
      <div className={`text-8xl ${correct ? 'animate-bounce-in' : 'animate-shake'}`}>
        {correct ? '✅' : '❌'}
      </div>
    </div>
  );
}

// ===== Utility: Generate options with full pool =====
// Helper: check if a string contains Chinese characters
const hasChinese = (str: string): boolean => {
  return /[\u4e00-\u9fff]/.test(str);
};

// Helper: get Chinese meaning only (never fall back to English or Japanese)
const getChineseMeaning = (word: Word): string => {
  const cn = word.meaning_cn || '';
  if (hasChinese(cn)) return cn;
  // If no Chinese meaning, use a generic placeholder rather than English
  return '暂无中文释义';
};

function generateOptions(word: Word, allWords: Word[], field: 'meaning' | 'meaning_en' | 'japanese'): string[] {
  // Determine the correct answer based on field type
  let correct: string;
  if (field === 'meaning') {
    // 日→中 mode: use Chinese meaning only, never fall back to English
    const cn = word.meaning_cn || '';
    correct = hasChinese(cn) ? cn : '暂无中文释义';
  } else if (field === 'meaning_en') {
    // 日→英 mode: only use English meaning
    correct = word.meaning_en || word.japanese;
  } else {
    correct = word[field];
  }

  // Generate distractors from other words, ensuring same language
  const others = allWords
    .filter((w) => w.id !== word.id)
    .map((w) => {
      if (field === 'meaning') {
        // 日→中 mode: ONLY use Chinese meanings, skip English-only words
        const cn = w.meaning_cn || '';
        if (hasChinese(cn)) return cn;
        return ''; // Skip non-Chinese meanings entirely
      }
      if (field === 'meaning_en') return w.meaning_en || '';
      return w[field];
    })
    .filter((v): v is string => v !== '' && v !== correct); // Remove empty and duplicate of correct answer

  const unique = [...new Set(others)];
  const needed = Math.min(3, unique.length);
  const shuffled = unique.sort(() => Math.random() - 0.5);
  const wrong = shuffled.slice(0, needed);
  const opts = [correct, ...wrong];

  // If we still don't have 4, pad with plausible distractors (same language)
  if (field === 'meaning' || field === 'meaning_en') {
    const fallbacks = field === 'meaning'
      ? ['不知道', '也许', '大概', '可能', '或者']
      : ['unknown', 'maybe', 'perhaps', 'possibly'];
    while (opts.length < 4) {
      const fb = fallbacks[opts.length - 1];
      if (fb && !opts.includes(fb)) opts.push(fb);
      else break;
    }
  } else {
    const fallbacks = ['これ', 'あれ', 'それ', 'どれ'];
    while (opts.length < 4) {
      const fb = fallbacks[opts.length - 1];
      if (!opts.includes(fb)) opts.push(fb);
      else break;
    }
  }
  return opts.sort(() => Math.random() - 0.5);
}

// ===== Game 1: 四选一(日→中) =====
function QuizJpCnGame({ word, allWords, onAnswer, onExit, current, total, score, combo, speak, hintUsed, hintCount, onUseHint, comboProtected }: any) {
  const [selected, setSelected] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<boolean | null>(null);
  const correctAnswer = getChineseMeaning(word);
  const options = useMemo(() => generateOptions(word, allWords, 'meaning'), [word, allWords]);

  // 提示卡：找到要排除的错误选项索引
  const eliminatedIdx = useMemo(() => {
    if (!hintUsed) return -1;
    return options.findIndex((opt: string) => opt !== correctAnswer);
  }, [hintUsed, options, correctAnswer]);

  const handleSelect = (idx: number) => {
    if (selected !== null) return;
    if (idx === eliminatedIdx) return; // 排除的选项不可点击
    setSelected(idx);
    const correct = options[idx] === correctAnswer;
    setFeedback(correct);
    setTimeout(() => { onAnswer(correct); setSelected(null); setFeedback(null); }, 700);
  };

  return (
    <div className="container mx-auto px-4 py-6 max-w-2xl pb-24">
      {feedback !== null && <FeedbackOverlay correct={feedback} />}
      <GameHeader current={current} total={total} score={score} combo={combo} onExit={onExit} hintUsed={hintUsed} hintCount={hintCount} onUseHint={onUseHint} comboProtected={comboProtected} />
      <ProgressBar current={current} total={total} />
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-6 text-center">
        <p className="text-5xl font-bold text-gray-900 text-jp mb-2">{word.japanese}</p>
        <p className="text-lg text-gray-500 text-jp">{word.kana}</p>
        <button onClick={() => speak(word.japanese)} className="mt-3 p-2 bg-indigo-50 rounded-full"><Volume2 className="w-5 h-5 text-indigo-600" /></button>
      </div>
      <div className="grid grid-cols-1 gap-3">
        {options.map((opt: string, i: number) => (
          <button key={i} onClick={() => handleSelect(i)}
            disabled={i === eliminatedIdx}
            className={`p-4 rounded-xl border-2 font-bold text-left transition-all ${
              i === eliminatedIdx ? 'bg-gray-100 border-gray-200 opacity-40 line-through cursor-not-allowed' :
              selected === null ? 'bg-white border-gray-200 hover:border-indigo-300 active:scale-[0.98]' :
              opt === correctAnswer ? 'bg-green-50 border-green-500 text-green-700' :
              selected === i ? 'bg-red-50 border-red-500 text-red-700' : 'bg-gray-50 border-gray-200 opacity-50'
            }`}>
            <span className="text-lg">{opt}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ===== Game 2: 四选一(中→日) =====
function QuizCnJpGame({ word, allWords, onAnswer, onExit, current, total, score, combo, hintUsed, hintCount, onUseHint, comboProtected }: any) {
  const [selected, setSelected] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<boolean | null>(null);
  const options = useMemo(() => generateOptions(word, allWords, 'japanese'), [word, allWords]);

  const eliminatedIdx = useMemo(() => {
    if (!hintUsed) return -1;
    return options.findIndex((opt: string) => opt !== word.japanese);
  }, [hintUsed, options, word.japanese]);

  const handleSelect = (idx: number) => {
    if (selected !== null) return;
    if (idx === eliminatedIdx) return;
    setSelected(idx);
    const correct = options[idx] === word.japanese;
    setFeedback(correct);
    setTimeout(() => { onAnswer(correct); setSelected(null); setFeedback(null); }, 700);
  };

  return (
    <div className="container mx-auto px-4 py-6 max-w-2xl pb-24">
      {feedback !== null && <FeedbackOverlay correct={feedback} />}
      <GameHeader current={current} total={total} score={score} combo={combo} onExit={onExit} hintUsed={hintUsed} hintCount={hintCount} onUseHint={onUseHint} comboProtected={comboProtected} />
      <ProgressBar current={current} total={total} />
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-6 text-center">
        <p className="text-sm text-gray-500 mb-2">哪个是「{getChineseMeaning(word)}」的日文？</p>
        <p className="text-3xl font-bold text-gray-900">{getChineseMeaning(word)}</p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {options.map((opt: string, i: number) => {
          const optWord = allWords.find((w: Word) => w.japanese === opt);
          return (
            <button key={i} onClick={() => handleSelect(i)}
              disabled={i === eliminatedIdx}
              className={`p-4 rounded-xl border-2 font-bold text-center transition-all text-jp ${
                i === eliminatedIdx ? 'bg-gray-100 border-gray-200 opacity-40 line-through cursor-not-allowed' :
                selected === null ? 'bg-white border-gray-200 hover:border-indigo-300' :
                opt === word.japanese ? 'bg-green-50 border-green-500 text-green-700' :
                selected === i ? 'bg-red-50 border-red-500 text-red-700' : 'bg-gray-50 border-gray-200 opacity-50'
              }`}>
              <span className="text-xl">{opt}</span>
              {optWord && <span className="block text-xs text-gray-400 mt-1">{optWord.kana}</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ===== Game 3: 听音选词 =====
function ListenQuizGame({ word, allWords, onAnswer, onExit, current, total, score, combo, speak, hintUsed, hintCount, onUseHint, comboProtected }: any) {
  const [selected, setSelected] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<boolean | null>(null);
  const options = useMemo(() => generateOptions(word, allWords, 'japanese'), [word, allWords]);

  useEffect(() => { speak(word.japanese); }, [word, speak]);

  const eliminatedIdx = useMemo(() => {
    if (!hintUsed) return -1;
    return options.findIndex((opt: string) => opt !== word.japanese);
  }, [hintUsed, options, word.japanese]);

  const handleSelect = (idx: number) => {
    if (selected !== null) return;
    if (idx === eliminatedIdx) return;
    setSelected(idx);
    const correct = options[idx] === word.japanese;
    setFeedback(correct);
    setTimeout(() => { onAnswer(correct); setSelected(null); setFeedback(null); }, 700);
  };

  return (
    <div className="container mx-auto px-4 py-6 max-w-2xl pb-24">
      {feedback !== null && <FeedbackOverlay correct={feedback} />}
      <GameHeader current={current} total={total} score={score} combo={combo} onExit={onExit} hintUsed={hintUsed} hintCount={hintCount} onUseHint={onUseHint} comboProtected={comboProtected} />
      <ProgressBar current={current} total={total} />
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-6 text-center">
        <p className="text-sm text-gray-500 mb-4">听发音，选择正确的单词</p>
        <button onClick={() => speak(word.japanese)} className="w-20 h-20 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center mx-auto hover:scale-105 transition-transform shadow-lg">
          <Volume2 className="w-10 h-10 text-white" />
        </button>
        <p className="text-xs text-gray-400 mt-3">点击重听</p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {options.map((opt: string, i: number) => (
          <button key={i} onClick={() => handleSelect(i)}
            disabled={i === eliminatedIdx}
            className={`p-4 rounded-xl border-2 font-bold text-center transition-all text-jp ${
              i === eliminatedIdx ? 'bg-gray-100 border-gray-200 opacity-40 line-through cursor-not-allowed' :
              selected === null ? 'bg-white border-gray-200 hover:border-indigo-300' :
              opt === word.japanese ? 'bg-green-50 border-green-500 text-green-700' :
              selected === i ? 'bg-red-50 border-red-500 text-red-700' : 'bg-gray-50 border-gray-200 opacity-50'
            }`}>
            <span className="text-xl">{opt}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ===== Game 4: 例句填空 =====
function FillBlankGame({ word, allWords, onAnswer, onExit, current, total, score, combo, hintUsed, hintCount, onUseHint, comboProtected }: any) {
  const [selected, setSelected] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<boolean | null>(null);
  const example = word.examples?.[0];
  const blankedSentence = example?.japanese.replace(word.japanese, '______') ?? '';
  const options = useMemo(() => generateOptions(word, allWords, 'japanese'), [word, allWords]);

  const eliminatedIdx = useMemo(() => {
    if (!hintUsed) return -1;
    return options.findIndex((opt: string) => opt !== word.japanese);
  }, [hintUsed, options, word.japanese]);

  if (!example) { onAnswer(true); return null; }

  const handleSelect = (idx: number) => {
    if (selected !== null) return;
    if (idx === eliminatedIdx) return;
    setSelected(idx);
    const correct = options[idx] === word.japanese;
    setFeedback(correct);
    setTimeout(() => { onAnswer(correct); setSelected(null); setFeedback(null); }, 700);
  };

  return (
    <div className="container mx-auto px-4 py-6 max-w-2xl pb-24">
      {feedback !== null && <FeedbackOverlay correct={feedback} />}
      <GameHeader current={current} total={total} score={score} combo={combo} onExit={onExit} hintUsed={hintUsed} hintCount={hintCount} onUseHint={onUseHint} comboProtected={comboProtected} />
      <ProgressBar current={current} total={total} />
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6">
        <p className="text-sm text-gray-500 mb-3">填入正确的单词完成句子：</p>
        <p className="text-2xl font-bold text-gray-900 text-jp mb-2">{blankedSentence}</p>
        <p className="text-sm text-gray-600">{example.chinese}</p>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {options.map((opt: string, i: number) => (
          <button key={i} onClick={() => handleSelect(i)}
            disabled={i === eliminatedIdx}
            className={`p-4 rounded-xl border-2 font-bold text-center transition-all text-jp ${
              i === eliminatedIdx ? 'bg-gray-100 border-gray-200 opacity-40 line-through cursor-not-allowed' :
              selected === null ? 'bg-white border-gray-200 hover:border-indigo-300' :
              opt === word.japanese ? 'bg-green-50 border-green-500 text-green-700' :
              selected === i ? 'bg-red-50 border-red-500 text-red-700' : 'bg-gray-50 border-gray-200 opacity-50'
            }`}>
            <span className="text-lg">{opt}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ===== Game 5: 拼写挑战 =====
function SpellGame({ word, onAnswer, onExit, current, total, score, combo, hintCount, onUseHint, comboProtected }: any) {
  const [input, setInput] = useState('');
  const [result, setResult] = useState<'correct' | 'wrong' | null>(null);
  const [hintUsed, setHintUsed] = useState(false);

  const handleSubmit = () => {
    const correct = input.trim().toLowerCase() === word.romaji.toLowerCase();
    setResult(correct ? 'correct' : 'wrong');
    setTimeout(() => { onAnswer(correct); setInput(''); setResult(null); setHintUsed(false); }, 800);
  };

  // 提示：显示罗马音第一个字母
  const hintLetter = hintUsed ? word.romaji[0] : null;

  return (
    <div className="container mx-auto px-4 py-6 max-w-2xl pb-24">
      <GameHeader current={current} total={total} score={score} combo={combo} onExit={onExit} hintUsed={hintUsed} hintCount={hintCount} onUseHint={() => { onUseHint?.(); setHintUsed(true); }} comboProtected={comboProtected} />
      <ProgressBar current={current} total={total} />
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-6 text-center">
        <p className="text-4xl font-bold text-gray-900 text-jp mb-2">{word.japanese}</p>
        <p className="text-lg text-gray-500 text-jp">{word.kana}</p>
        <p className="text-sm text-gray-400 mt-2">含义：{getChineseMeaning(word)}</p>
        <p className="text-sm text-gray-400">输入罗马音</p>
        {hintLetter && <p className="text-sm text-indigo-500 mt-2">提示：以 <span className="font-bold font-mono text-lg">{hintLetter}</span> 开头</p>}
      </div>
      <div className="flex gap-2">
        <input
          type="text" value={input} onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && input.trim() && handleSubmit()}
          className={`flex-1 p-4 rounded-xl border-2 text-center text-lg font-mono outline-none transition-colors ${
            result === 'correct' ? 'border-green-500 bg-green-50' :
            result === 'wrong' ? 'border-red-500 bg-red-50' : 'border-gray-200'
          }`}
          placeholder="romaji..." autoFocus
        />
        <button onClick={() => input.trim() && handleSubmit()} className="px-6 bg-gradient-to-r from-indigo-500 to-purple-600 text-white font-bold rounded-xl">确认</button>
      </div>
      {result === 'wrong' && <p className="text-center text-sm text-red-500 mt-2">正确答案：{word.romaji}</p>}
    </div>
  );
}

// ===== Game 6: 限时快答 =====
function SpeedQuizGame({ word, allWords, onAnswer, onExit, current, total, score, combo, timeLeft, speak, hintCount, onUseHint, comboProtected }: any) {
  const [selected, setSelected] = useState<number | null>(null);
  const correctAnswer = getChineseMeaning(word);
  const options = useMemo(() => generateOptions(word, allWords, 'meaning'), [word, allWords]);

  const handleSelect = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    const correct = options[idx] === correctAnswer;
    setTimeout(() => { onAnswer(correct); setSelected(null); }, 400);
  };

  return (
    <div className="container mx-auto px-4 py-6 max-w-2xl pb-24">
      <GameHeader current={current} total={total} score={score} combo={combo} onExit={onExit} hintUsed={false} hintCount={hintCount} onUseHint={onUseHint} comboProtected={false}
        extra={<span className={`text-sm font-bold ${timeLeft <= 10 ? 'text-red-500 animate-pulse' : 'text-indigo-600'}`}>{timeLeft}s</span>} />
      <ProgressBar current={current} total={total} />
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-5 text-center">
        <p className="text-4xl font-bold text-gray-900 text-jp mb-1">{word.japanese}</p>
        <p className="text-gray-500 text-jp">{word.kana}</p>
        <button onClick={() => speak(word.japanese)} className="mt-2 p-1.5 bg-indigo-50 rounded-full"><Volume2 className="w-4 h-4 text-indigo-600" /></button>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {options.map((opt, i) => (
          <button key={i} onClick={() => handleSelect(i)}
            className={`p-3 rounded-xl border-2 font-bold text-center transition-all ${
              selected === null ? 'bg-white border-gray-200 hover:border-indigo-300' :
              opt === correctAnswer ? 'bg-green-50 border-green-500 text-green-700' :
              selected === i ? 'bg-red-50 border-red-500 text-red-700' : 'bg-gray-50 border-gray-200 opacity-50'
            }`}>
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

// ===== Game 7: 连击挑战 =====
function ComboGame({ word, allWords, onAnswer, onExit, current, total, score, combo, speak, hintCount, onUseHint }: any) {
  const [selected, setSelected] = useState<number | null>(null);
  const options = useMemo(() => generateOptions(word, allWords, 'meaning'), [word, allWords]);

  const handleSelect = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    const correct = options[idx] === getChineseMeaning(word);
    setTimeout(() => { onAnswer(correct); setSelected(null); }, 300);
  };

  return (
    <div className="container mx-auto px-4 py-6 max-w-2xl pb-24">
      <GameHeader current={current} total={total} score={score} combo={combo} onExit={onExit} hintUsed={false} hintCount={hintCount} onUseHint={onUseHint} comboProtected={false} />
      <ProgressBar current={current} total={total} />
      {combo >= 3 && (
        <div className="text-center mb-4">
          <span className="text-3xl font-bold text-orange-500 animate-bounce">{combo} 连击!</span>
        </div>
      )}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-5 text-center">
        <p className="text-4xl font-bold text-gray-900 text-jp mb-1">{word.japanese}</p>
        <p className="text-gray-500 text-jp">{word.kana}</p>
        <button onClick={() => speak(word.japanese)} className="mt-2 p-1.5 bg-indigo-50 rounded-full"><Volume2 className="w-4 h-4 text-indigo-600" /></button>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {options.map((opt, i) => (
          <button key={i} onClick={() => handleSelect(i)}
            className={`p-4 rounded-xl border-2 font-bold text-center transition-all active:scale-95 ${
              selected === null ? 'bg-white border-gray-200 hover:border-indigo-300' :
              opt === getChineseMeaning(word) ? 'bg-green-50 border-green-500 text-green-700' :
              selected === i ? 'bg-red-50 border-red-500 text-red-700' : 'bg-gray-50 border-gray-200 opacity-50'
            }`}>
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}

// ===== Game 8: 消消乐(配对) =====
function MatchPairGame({ words, onComplete, onExit, hintCount, onUseHint }: { words: Word[]; onComplete: (s: number, t: number) => void; onExit: () => void; hintCount?: number; onUseHint?: () => void }) {
  const gameWords = words.slice(0, Math.min(6, words.length));
  const [cards] = useState(() => {
    const pairs = gameWords.flatMap((w, i) => [
      { id: `jp-${i}`, text: w.japanese, pairId: i, type: 'jp' as const },
      { id: `cn-${i}`, text: getChineseMeaning(w), pairId: i, type: 'cn' as const },
    ]);
    return pairs.sort(() => Math.random() - 0.5);
  });
  const [selected, setSelected] = useState<number[]>([]);
  const [matched, setMatched] = useState<Set<number>>(new Set());
  const [wrongPair, setWrongPair] = useState<number[]>([]);

  useEffect(() => {
    if (selected.length === 2) {
      const [a, b] = selected;
      if (cards[a].pairId === cards[b].pairId && cards[a].type !== cards[b].type) {
        const newMatched = new Set(matched);
        newMatched.add(cards[a].pairId);
        setMatched(newMatched);
        setSelected([]);
        if (newMatched.size === gameWords.length) {
          setTimeout(() => onComplete(gameWords.length, gameWords.length), 500);
        }
      } else {
        setWrongPair([a, b]);
        setTimeout(() => { setWrongPair([]); setSelected([]); }, 600);
      }
    }
  }, [selected, cards, matched, gameWords.length, onComplete]);

  return (
    <div className="container mx-auto px-4 py-6 max-w-2xl pb-24">
      <GameHeader current={matched.size} total={gameWords.length} score={matched.size} combo={0} onExit={onExit} hintUsed={false} hintCount={hintCount} onUseHint={onUseHint} comboProtected={false} />
      <p className="text-center text-sm text-gray-500 mb-4">配对日语和中文意思</p>
      <div className="grid grid-cols-3 gap-3">
        {cards.map((card, i) => {
          const isMatched = matched.has(card.pairId);
          const isSelected = selected.includes(i) || wrongPair.includes(i);
          const isWrong = wrongPair.includes(i);
          return (
            <button key={card.id}
              onClick={() => !isMatched && !isSelected && selected.length < 2 && setSelected([...selected, i])}
              disabled={isMatched}
              className={`aspect-square rounded-xl border-2 font-bold text-center flex items-center justify-center p-2 transition-all ${
                isMatched ? 'bg-green-50 border-green-300 text-green-700 scale-95' :
                isWrong ? 'bg-red-50 border-red-400 text-red-600 animate-shake' :
                isSelected ? 'bg-indigo-50 border-indigo-400 text-indigo-700 scale-105' :
                'bg-white border-gray-200 hover:border-indigo-300 active:scale-95'
              }`}>
              <span className={`text-sm ${card.type === 'jp' ? 'text-jp' : ''}`}>{card.text}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ===== Game 9: 记忆翻牌 =====
function MemoryFlipGame({ words, onComplete, onExit, hintCount, onUseHint }: { words: Word[]; onComplete: (s: number, t: number) => void; onExit: () => void; hintCount?: number; onUseHint?: () => void }) {
  const gameWords = words.slice(0, Math.min(6, words.length));
  const [cards] = useState(() => {
    const pairs = gameWords.flatMap((w, i) => [
      { id: `a-${i}`, text: w.japanese, pairId: i, type: 'jp' as const },
      { id: `b-${i}`, text: getChineseMeaning(w), pairId: i, type: 'cn' as const },
    ]);
    return pairs.sort(() => Math.random() - 0.5);
  });
  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<Set<number>>(new Set());

  useEffect(() => {
    if (flipped.length === 2) {
      const [a, b] = flipped;
      if (cards[a].pairId === cards[b].pairId && cards[a].type !== cards[b].type) {
        const newMatched = new Set(matched);
        newMatched.add(cards[a].pairId);
        setMatched(newMatched);
        setTimeout(() => setFlipped([]), 500);
        if (newMatched.size === gameWords.length) {
          setTimeout(() => onComplete(gameWords.length, gameWords.length), 600);
        }
      } else {
        setTimeout(() => setFlipped([]), 800);
      }
    }
  }, [flipped, cards, matched, gameWords.length, onComplete]);

  const handleClick = (idx: number) => {
    if (flipped.length >= 2 || flipped.includes(idx) || matched.has(cards[idx].pairId)) return;
    setFlipped([...flipped, idx]);
  };

  return (
    <div className="container mx-auto px-4 py-6 max-w-2xl pb-24">
      <GameHeader current={matched.size} total={gameWords.length} score={matched.size} combo={0} onExit={onExit} hintUsed={false} hintCount={hintCount} onUseHint={onUseHint} comboProtected={false} />
      <p className="text-center text-sm text-gray-500 mb-4">翻牌配对日语和中文</p>
      <div className="grid grid-cols-3 gap-3">
        {cards.map((card, i) => {
          const isFlipped = flipped.includes(i) || matched.has(card.pairId);
          const isMatched = matched.has(card.pairId);
          return (
            <button key={card.id} onClick={() => handleClick(i)}
              className={`aspect-square rounded-xl border-2 font-bold text-center flex items-center justify-center p-2 transition-all duration-300 ${
                isMatched ? 'bg-green-50 border-green-300' :
                isFlipped ? 'bg-white border-indigo-400 shadow-md' :
                'bg-gradient-to-br from-indigo-500 to-purple-600 border-transparent hover:scale-105'
              }`}
              style={{ perspective: '600px' }}>
              {isFlipped ? (
                <span className={`text-sm font-bold ${card.type === 'jp' ? 'text-jp text-gray-900' : 'text-indigo-600'}`}>{card.text}</span>
              ) : (
                <span className="text-white text-2xl">?</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ===== Game 10: 快速滑动 =====
function SwipeGame({ word, allWords, onAnswer, onExit, current, total, score, combo, hintCount, onUseHint, comboProtected }: any) {
  const [swiped, setSwiped] = useState<'left' | 'right' | null>(null);
  const [feedback, setFeedback] = useState<boolean | null>(null);
  const [displayMeaning, setDisplayMeaning] = useState(() => {
    const isCorrect = Math.random() > 0.5;
    if (isCorrect) return { meaning: getChineseMeaning(word), isCorrect: true };
    const others = allWords.filter((w: Word) => w.id !== word.id);
    const wrong = others.length > 0 ? others[Math.floor(Math.random() * others.length)] : word;
    return { meaning: getChineseMeaning(wrong), isCorrect: false };
  });

  const handleSwipe = (dir: 'left' | 'right') => {
    setSwiped(dir);
    const correct = dir === 'right' ? displayMeaning.isCorrect : !displayMeaning.isCorrect;
    setFeedback(correct);
    setTimeout(() => { onAnswer(correct); setSwiped(null); setFeedback(null); setDisplayMeaning(() => {
      const isCorrect = Math.random() > 0.5;
      if (isCorrect) return { meaning: getChineseMeaning(word), isCorrect: true };
      const others = allWords.filter((w: Word) => w.id !== word.id);
      const wrong = others.length > 0 ? others[Math.floor(Math.random() * others.length)] : word;
      return { meaning: getChineseMeaning(wrong), isCorrect: false };
    }); }, 500);
  };

  return (
    <div className="container mx-auto px-4 py-6 max-w-2xl pb-24">
      {feedback !== null && <FeedbackOverlay correct={feedback} />}
      <GameHeader current={current} total={total} score={score} combo={combo} onExit={onExit} hintUsed={false} hintCount={hintCount} onUseHint={onUseHint} comboProtected={comboProtected} />
      <ProgressBar current={current} total={total} />
      <div className="text-center mb-4">
        <p className="text-sm text-gray-500">这个翻译对吗？</p>
      </div>
      <div className={`bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-6 text-center transition-all duration-300 ${
        swiped === 'left' ? '-translate-x-full opacity-0 rotate--12' : swiped === 'right' ? 'translate-x-0 scale-105' : ''
      }`}>
        <p className="text-3xl font-bold text-gray-900 text-jp mb-3">{word.japanese}</p>
        <div className="flex items-center justify-center gap-2">
          <span className="text-gray-400">→</span>
          <span className={`text-xl font-bold ${displayMeaning.isCorrect ? 'text-green-600' : 'text-red-500'}`}>{displayMeaning.meaning}</span>
        </div>
      </div>
      <div className="flex gap-4">
        <button onClick={() => handleSwipe('left')} className="flex-1 py-4 bg-red-50 text-red-600 font-bold rounded-xl text-xl active:scale-95 transition-transform border-2 border-red-200">
          ✗ 错误
        </button>
        <button onClick={() => handleSwipe('right')} className="flex-1 py-4 bg-green-50 text-green-600 font-bold rounded-xl text-xl active:scale-95 transition-transform border-2 border-green-200">
          ✓ 正确
        </button>
      </div>
    </div>
  );
}

// ===== Game 11: 真假判断 =====
function TrueFalseGame({ word, allWords, onAnswer, onExit, current, total, score, combo, hintCount, onUseHint }: any) {
  const [selected, setSelected] = useState<boolean | null>(null);
  const [feedback, setFeedback] = useState<boolean | null>(null);
  const [pairData, setPairData] = useState(() => {
    const isCorrect = Math.random() > 0.5;
    if (isCorrect) return { displayMeaning: getChineseMeaning(word), isCorrectPair: true };
    const others = allWords.filter((w: Word) => w.id !== word.id);
    const wrong = others.length > 0 ? others[Math.floor(Math.random() * others.length)] : word;
    return { displayMeaning: getChineseMeaning(wrong), isCorrectPair: false };
  });

  const handleSelect = (answer: boolean) => {
    if (selected !== null) return;
    setSelected(answer);
    const correct = answer === pairData.isCorrectPair;
    setFeedback(correct);
    setTimeout(() => {
      onAnswer(correct);
      setSelected(null);
      setFeedback(null);
      setPairData(() => {
        const isCorrect = Math.random() > 0.5;
        if (isCorrect) return { displayMeaning: getChineseMeaning(word), isCorrectPair: true };
        const others = allWords.filter((w: Word) => w.id !== word.id);
        const wrong = others.length > 0 ? others[Math.floor(Math.random() * others.length)] : word;
        return { displayMeaning: getChineseMeaning(wrong), isCorrectPair: false };
      });
    }, 600);
  };

  return (
    <div className="container mx-auto px-4 py-6 max-w-2xl pb-24">
      {feedback !== null && <FeedbackOverlay correct={feedback} />}
      <GameHeader current={current} total={total} score={score} combo={combo} onExit={onExit} hintUsed={false} hintCount={hintCount} onUseHint={onUseHint} comboProtected={false} />
      <ProgressBar current={current} total={total} />
      <div className="bg-white rounded-2xl p-8 shadow-sm border border-gray-100 mb-6 text-center">
        <p className="text-4xl font-bold text-gray-900 text-jp mb-3">{word.japanese}</p>
        <p className="text-sm text-gray-400 mb-2">=</p>
        <p className="text-2xl font-bold text-gray-700">{pairData.displayMeaning}</p>
      </div>
      <div className="flex gap-4">
        <button onClick={() => handleSelect(true)}
          className={`flex-1 py-4 font-bold rounded-xl text-xl transition-all ${
            selected === null ? 'bg-green-50 text-green-600 border-2 border-green-200 active:scale-95' :
            selected === true && pairData.isCorrectPair ? 'bg-green-500 text-white' :
            selected === true ? 'bg-red-500 text-white' : 'bg-gray-100 text-gray-400'
          }`}>✓ 正确</button>
        <button onClick={() => handleSelect(false)}
          className={`flex-1 py-4 font-bold rounded-xl text-xl transition-all ${
            selected === null ? 'bg-red-50 text-red-600 border-2 border-red-200 active:scale-95' :
            selected === false && !pairData.isCorrectPair ? 'bg-green-500 text-white' :
            selected === false ? 'bg-red-500 text-white' : 'bg-gray-100 text-gray-400'
          }`}>✗ 错误</button>
      </div>
    </div>
  );
}

// ===== Game 12: 气球爆破 =====
function BalloonPopGame({ word, allWords, onAnswer, onExit, current, total, score, combo, hintCount, onUseHint }: any) {
  const [selected, setSelected] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<boolean | null>(null);
  const [hintUsed, setHintUsed] = useState(false);
  const options = useMemo(() => generateOptions(word, allWords, 'meaning'), [word, allWords]);
  const colors = ['from-red-400 to-pink-500', 'from-blue-400 to-indigo-500', 'from-green-400 to-emerald-500', 'from-yellow-400 to-orange-500'];
  const correctAnswer = getChineseMeaning(word);

  const handleSelect = (idx: number) => {
    if (selected !== null) return;
    if (hintUsed && options[idx] !== correctAnswer) return;
    setSelected(idx);
    const correct = options[idx] === correctAnswer;
    setFeedback(correct);
    setTimeout(() => { onAnswer(correct); setSelected(null); setFeedback(null); setHintUsed(false); }, 700);
  };

  return (
    <div className="container mx-auto px-4 py-6 max-w-2xl pb-24">
      {feedback !== null && <FeedbackOverlay correct={feedback} />}
      <GameHeader current={current} total={total} score={score} combo={combo} onExit={onExit} hintUsed={hintUsed} hintCount={hintCount} onUseHint={() => { if (!hintUsed) { setHintUsed(true); onUseHint?.(); } }} comboProtected={false} />
      <ProgressBar current={current} total={total} />
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-6 text-center">
        <p className="text-3xl font-bold text-gray-900 text-jp mb-1">{word.japanese}</p>
        <p className="text-gray-500 text-jp">{word.kana}</p>
        <p className="text-sm text-gray-400 mt-2">戳破正确含义的气球!</p>
      </div>
      <div className="grid grid-cols-2 gap-4">
        {options.map((opt, i) => {
          const isCorrect = opt === correctAnswer;
          const isEliminated = hintUsed && !isCorrect;
          return (
            <button key={i} onClick={() => handleSelect(i)} disabled={selected !== null || isEliminated}
              className={`py-8 rounded-full bg-gradient-to-b ${colors[i % colors.length]} text-white font-bold text-lg shadow-lg transition-all hover:scale-105 active:scale-90 ${
                isEliminated ? 'opacity-20 scale-90' : ''
              } ${
                selected !== null && options[selected] === correctAnswer && i === selected ? 'scale-125 opacity-0 transition-all duration-500' :
                selected === i && options[i] !== correctAnswer ? 'opacity-30 scale-90' : ''
              }`}>
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ===== Game 13: 泡泡消除 =====
function BubblePopGame({ words, onComplete, onExit, hintCount, onUseHint }: { words: Word[]; onComplete: (s: number, t: number) => void; onExit: () => void; hintCount?: number; onUseHint?: () => void }) {
  const gameWords = words.slice(0, Math.min(8, words.length));
  const [targetIdx, setTargetIdx] = useState(0);
  const target = gameWords[targetIdx % gameWords.length];
  const totalTargets = gameWords.length;
  const [popped, setPopped] = useState<Set<number>>(new Set());
  const [score, setScore] = useState(0);

  const [bubbles] = useState(() =>
    gameWords.map((w, i) => ({
      id: i, word: w,
      x: 10 + (i % 4) * 22 + Math.random() * 10,
      y: 15 + Math.floor(i / 4) * 35 + Math.random() * 15,
    }))
  );

  const handlePop = (id: number, isTarget: boolean) => {
    if (popped.has(id)) return;
    const newPopped = new Set(popped);
    newPopped.add(id);
    setPopped(newPopped);
    if (isTarget) {
      const newScore = score + 1;
      setScore(newScore);
      if (newScore >= totalTargets) {
        setTimeout(() => onComplete(newScore, totalTargets), 500);
      } else {
        setTimeout(() => setTargetIdx(newScore), 300);
      }
    }
  };

  return (
    <div className="container mx-auto px-4 py-6 max-w-2xl pb-24">
      <GameHeader current={score} total={totalTargets} score={score} combo={0} onExit={onExit} hintUsed={false} hintCount={hintCount} onUseHint={onUseHint} comboProtected={false} />
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-4 text-center">
        <p className="text-sm text-gray-500">戳破意思是「<span className="font-bold text-indigo-600">{getChineseMeaning(target)}</span>」的泡泡</p>
        <p className="text-xs text-gray-400 mt-1">{score + 1}/{totalTargets}</p>
      </div>
      <div className="relative bg-gradient-to-b from-blue-50 to-indigo-50 rounded-2xl h-80 overflow-hidden">
        {bubbles.map((b) => (
          <button key={b.id} onClick={() => handlePop(b.id, b.word.id === target.id)}
            className={`absolute w-16 h-16 rounded-full flex items-center justify-center text-xs font-bold text-white transition-all duration-300 ${
              popped.has(b.id) ? 'scale-0 opacity-0' : 'hover:scale-110 active:scale-90'
            } ${b.word.id === target.id ? 'bg-gradient-to-br from-indigo-400 to-purple-500 shadow-lg' : 'bg-gradient-to-br from-gray-300 to-gray-400'}`}
            style={{ left: `${b.x}%`, top: `${b.y}%` }}>
            {b.word.japanese}
          </button>
        ))}
      </div>
    </div>
  );
}

// ===== Game 14: BINGO =====
function BingoGame({ words, onComplete, onExit, hintCount, onUseHint }: { words: Word[]; onComplete: (s: number, t: number) => void; onExit: () => void; hintCount?: number; onUseHint?: () => void }) {
  const bingoWords = words.slice(0, Math.min(9, words.length));
  const [marked, setMarked] = useState<Set<number>>(new Set());
  const [round, setRound] = useState(0);
  const totalRounds = Math.min(5, bingoWords.length);
  const [currentPrompt, setCurrentPrompt] = useState(() => bingoWords[0]);

  const handleMark = useCallback((wordId: number) => {
    if (wordId !== currentPrompt.id) return;
    const newMarked = new Set(marked);
    newMarked.add(wordId);
    setMarked(newMarked);
    const newRound = round + 1;
    if (newRound >= totalRounds) {
      setTimeout(() => onComplete(newMarked.size, totalRounds), 500);
    } else {
      setRound(newRound);
      // Pick next unmarked word
      const remaining = bingoWords.filter(w => !newMarked.has(w.id));
      if (remaining.length > 0) {
        const idx = Math.floor(Math.random() * remaining.length);
        setCurrentPrompt(remaining[idx]);
      }
    }
  }, [marked, round, totalRounds, currentPrompt, bingoWords, onComplete]);

  return (
    <div className="container mx-auto px-4 py-6 max-w-2xl pb-24">
      <GameHeader current={round} total={totalRounds} score={marked.size} combo={0} onExit={onExit} hintUsed={false} hintCount={hintCount} onUseHint={onUseHint} comboProtected={false} />
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-4 text-center">
        <p className="text-sm text-gray-500 mb-1">找到并点击意思是以下内容的单词：</p>
        <p className="text-3xl font-bold text-indigo-600">{getChineseMeaning(currentPrompt)}</p>
        <p className="text-xs text-gray-400 mt-2">第 {round + 1}/{totalRounds} 题</p>
      </div>
      <div className="grid grid-cols-3 gap-2">
        {bingoWords.map((w) => (
          <button key={w.id} onClick={() => handleMark(w.id)}
            className={`aspect-square rounded-xl border-2 font-bold text-center flex flex-col items-center justify-center p-2 transition-all ${
              marked.has(w.id) ? 'bg-green-50 border-green-400 text-green-700 scale-95' :
              w.id === currentPrompt.id ? 'bg-yellow-50 border-yellow-300 animate-pulse' :
              'bg-white border-gray-200 hover:border-indigo-300 active:scale-95'
            }`}>
            <span className="text-lg text-jp">{w.japanese}</span>
            <span className="text-xs text-gray-400">{w.kana}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

// ===== Game 15: 打地鼠 =====
function WhackAMoleGame({ words, onComplete, onExit, hintCount, onUseHint }: { words: Word[]; onComplete: (s: number, t: number) => void; onExit: () => void; hintCount?: number; onUseHint?: () => void }) {
  const gameWords = words.slice(0, Math.min(8, words.length));
  const [targetIdx, setTargetIdx] = useState(0);
  const target = gameWords[targetIdx % gameWords.length];
  const totalTargets = gameWords.length;
  const [score, setScore] = useState(0);
  const [activeMoles, setActiveMoles] = useState<Set<number>>(new Set());
  const [whacked, setWhacked] = useState<number | null>(null);
  const timerRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  useEffect(() => {
    // Show moles randomly
    timerRef.current = setInterval(() => {
      setActiveMoles(() => {
        const newMoles = new Set<number>();
        const count = Math.min(3, gameWords.length);
        while (newMoles.size < count) {
          newMoles.add(Math.floor(Math.random() * 9));
        }
        return newMoles;
      });
    }, 1200);
    return () => clearInterval(timerRef.current);
  }, [gameWords.length]);

  const handleWhack = (holeIdx: number) => {
    if (!activeMoles.has(holeIdx)) return;
    const moleWord = gameWords[holeIdx % gameWords.length];
    if (moleWord.id === target.id) {
      setWhacked(holeIdx);
      const newScore = score + 1;
      setScore(newScore);
      setActiveMoles(prev => { const n = new Set(prev); n.delete(holeIdx); return n; });
      setTimeout(() => setWhacked(null), 300);
      if (newScore >= totalTargets) {
        clearInterval(timerRef.current);
        setTimeout(() => onComplete(newScore, totalTargets), 500);
      } else {
        setTargetIdx(newScore);
      }
    }
  };

  return (
    <div className="container mx-auto px-4 py-6 max-w-2xl pb-24">
      <GameHeader current={score} total={totalTargets} score={score} combo={0} onExit={onExit} hintUsed={false} hintCount={hintCount} onUseHint={onUseHint} comboProtected={false} />
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-4 text-center">
        <p className="text-sm text-gray-500">打中意思是「<span className="font-bold text-indigo-600">{getChineseMeaning(target)}</span>」的地鼠!</p>
        <p className="text-xs text-gray-400 mt-1">{score + 1}/{totalTargets}</p>
      </div>
      <div className="grid grid-cols-3 gap-3">
        {Array.from({ length: 9 }).map((_, i) => {
          const isActive = activeMoles.has(i);
          const isWhacked = whacked === i;
          const moleWord = gameWords[i % gameWords.length];
          return (
            <button key={i} onClick={() => isActive && handleWhack(i)}
              className={`aspect-square rounded-2xl border-2 flex items-center justify-center transition-all ${
                isWhacked ? 'bg-yellow-100 border-yellow-400 scale-90' :
                isActive ? 'bg-amber-50 border-amber-300 hover:bg-amber-100 active:scale-90 cursor-pointer' :
                'bg-gray-100 border-gray-200'
              }`}>
              {isActive && !isWhacked && (
                <div className="text-center animate-bounce">
                  <span className="text-3xl">🐹</span>
                  <span className="block text-xs font-bold text-jp mt-1">{moleWord.japanese}</span>
                </div>
              )}
              {isWhacked && <span className="text-3xl">💥</span>}
              {!isActive && <span className="text-2xl text-gray-300">🕳️</span>}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ===== Game 16: 单词雨 =====
function WordRainGame({ words, onComplete, onExit, hintCount, onUseHint }: { words: Word[]; onComplete: (s: number, t: number) => void; onExit: () => void; hintCount?: number; onUseHint?: () => void }) {
  const gameWords = words.slice(0, Math.min(8, words.length));
  const totalTargets = gameWords.length;
  const [score, setScore] = useState(0);
  const [targetIdx, setTargetIdx] = useState(0);
  const target = gameWords[targetIdx % gameWords.length];
  const [fallingWords, setFallingWords] = useState<Array<{ id: number; word: Word; x: number; y: number; speed: number }>>([]);
  const nextId = useRef(0);
  const animRef = useRef<number | undefined>(undefined);
  const spawnRef = useRef<ReturnType<typeof setInterval> | undefined>(undefined);

  // Spawn falling words
  useEffect(() => {
    spawnRef.current = setInterval(() => {
      const w = gameWords[Math.floor(Math.random() * gameWords.length)];
      setFallingWords(prev => [...prev, {
        id: nextId.current++,
        word: w,
        x: 10 + Math.random() * 70,
        y: -10,
        speed: 0.8 + Math.random() * 0.5,
      }]);
    }, 1500);
    return () => clearInterval(spawnRef.current);
  }, [gameWords]);

  // Animate falling
  useEffect(() => {
    const animate = () => {
      setFallingWords(prev => prev
        .map(fw => ({ ...fw, y: fw.y + fw.speed }))
        .filter(fw => fw.y < 110)
      );
      animRef.current = requestAnimationFrame(animate);
    };
    animRef.current = requestAnimationFrame(animate);
    return () => { if (animRef.current) cancelAnimationFrame(animRef.current); };
  }, []);

  const catchWord = (fwId: number, word: Word) => {
    if (word.id === target.id) {
      const newScore = score + 1;
      setScore(newScore);
      setFallingWords(prev => prev.filter(fw => fw.id !== fwId));
      if (newScore >= totalTargets) {
        clearInterval(spawnRef.current);
        if (animRef.current) cancelAnimationFrame(animRef.current);
        setTimeout(() => onComplete(newScore, totalTargets), 500);
      } else {
        setTargetIdx(newScore);
      }
    }
  };

  return (
    <div className="container mx-auto px-4 py-6 max-w-2xl pb-24">
      <GameHeader current={score} total={totalTargets} score={score} combo={0} onExit={onExit} hintUsed={false} hintCount={hintCount} onUseHint={onUseHint} comboProtected={false} />
      <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 mb-4 text-center">
        <p className="text-sm text-gray-500">接住意思是「<span className="font-bold text-indigo-600">{getChineseMeaning(target)}</span>」的单词!</p>
        <p className="text-xs text-gray-400 mt-1">{score + 1}/{totalTargets}</p>
      </div>
      <div className="relative bg-gradient-to-b from-sky-100 to-blue-50 rounded-2xl h-80 overflow-hidden border-2 border-blue-200">
        {/* Falling words */}
        {fallingWords.map(fw => (
          <button key={fw.id}
            onClick={() => catchWord(fw.id, fw.word)}
            className={`absolute px-3 py-1.5 rounded-lg font-bold text-sm text-jp transition-colors cursor-pointer ${
              fw.word.id === target.id ? 'bg-indigo-500 text-white' : 'bg-white text-gray-700 border border-gray-200'
            } hover:scale-110 active:scale-90`}
            style={{ left: `${fw.x}%`, top: `${fw.y}%`, transform: 'translate(-50%, -50%)' }}>
            {fw.word.japanese}
          </button>
        ))}
        {/* Basket at bottom */}
        <div className="absolute bottom-2 left-1/2 -translate-x-1/2 text-3xl">🧺</div>
      </div>
    </div>
  );
}

// ===== Game 17: BOSS战 =====
function BossBattleGame({ word, allWords, onAnswer, onExit, current, total, score, combo, speak, hintCount, onUseHint }: any) {
  const [selected, setSelected] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<boolean | null>(null);
  const [bossHp, setBossHp] = useState(100);
  const options = useMemo(() => generateOptions(word, allWords, 'meaning'), [word, allWords]);

  const handleSelect = (idx: number) => {
    if (selected !== null) return;
    setSelected(idx);
    const correct = options[idx] === getChineseMeaning(word);
    setFeedback(correct);
    if (correct) setBossHp((hp) => Math.max(0, hp - 20));
    setTimeout(() => { onAnswer(correct); setSelected(null); setFeedback(null); }, 700);
  };

  return (
    <div className="container mx-auto px-4 py-6 max-w-2xl pb-24">
      {feedback !== null && <FeedbackOverlay correct={feedback} />}
      <GameHeader current={current} total={total} score={score} combo={combo} onExit={onExit} hintUsed={false} hintCount={hintCount} onUseHint={onUseHint} comboProtected={false} />
      <ProgressBar current={current} total={total} />
      {/* Boss */}
      <div className="bg-gradient-to-b from-red-900 to-red-700 rounded-2xl p-4 mb-4 text-center">
        <p className="text-5xl mb-2">👹</p>
        <p className="text-white font-bold mb-2">BOSS</p>
        <div className="w-full bg-red-950 rounded-full h-4">
          <div className="bg-gradient-to-r from-red-400 to-orange-400 h-4 rounded-full transition-all duration-500" style={{ width: `${bossHp}%` }} />
        </div>
        <p className="text-red-200 text-xs mt-1">HP: {bossHp}/100</p>
      </div>
      {/* Question */}
      <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 mb-5 text-center">
        <p className="text-3xl font-bold text-gray-900 text-jp mb-1">{word.japanese}</p>
        <p className="text-gray-500 text-jp">{word.kana}</p>
        <button onClick={() => speak(word.japanese)} className="mt-2 p-1.5 bg-indigo-50 rounded-full"><Volume2 className="w-4 h-4 text-indigo-600" /></button>
      </div>
      <div className="grid grid-cols-2 gap-3">
        {options.map((opt, i) => (
          <button key={i} onClick={() => handleSelect(i)}
            className={`p-4 rounded-xl border-2 font-bold text-center transition-all active:scale-95 ${
              selected === null ? 'bg-white border-gray-200 hover:border-red-300' :
              opt === getChineseMeaning(word) ? 'bg-green-50 border-green-500 text-green-700' :
              selected === i ? 'bg-red-50 border-red-500 text-red-700' : 'bg-gray-50 border-gray-200 opacity-50'
            }`}>
            {opt}
          </button>
        ))}
      </div>
    </div>
  );
}
