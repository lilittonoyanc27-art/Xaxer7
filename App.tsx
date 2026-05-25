import React, { useState, useEffect } from 'react';
import { 
  Play, 
  RotateCcw, 
  Volume2, 
  Zap, 
  Award, 
  BookOpen, 
  Search, 
  Wrench, 
  FileText, 
  Timer, 
  ShieldAlert, 
  ChevronRight, 
  User, 
  Trophy, 
  VolumeX, 
  Volume1, 
  HelpCircle,
  Clock,
  Sparkles,
  ArrowRight,
  RefreshCw,
  Home,
  CheckCircle,
  XCircle,
  GraduationCap
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { soundSynth } from './sound';
import { LearnSpanishSpeech } from './speech';
import { 
  game1DuelQuestions, 
  game2DetectiveItems, 
  game3BuilderItems, 
  game4ContextItems, 
  game5SpeedItems, 
  game6ErrorSentences, 
  audioQuizQuestions 
} from './gamesData';
import { Player, ScoreState } from './types';

// Custom interface for localized player names and avatars following 'Geometric Balance' design patterns
const AVATARS = {
  Gor: {
    emoji: '🦁',
    name: 'Գոռ (Gor)',
    color: 'from-blue-600 to-indigo-600',
    textColor: 'text-blue-600',
    bgColor: 'bg-blue-50',
    border: 'border-blue-100',
    ring: 'ring-blue-400/30'
  },
  Gayane: {
    emoji: '🦊',
    name: 'Գայանե (Gayane)',
    color: 'from-rose-600 to-pink-600',
    textColor: 'text-rose-600',
    bgColor: 'bg-rose-50',
    border: 'border-rose-100',
    ring: 'ring-rose-400/30'
  }
};

export default function App() {
  // Theme state / Speech synthesis initialization
  useEffect(() => {
    LearnSpanishSpeech.init();
    return () => {
      LearnSpanishSpeech.stop();
    };
  }, []);

  // Global game state
  const [activeTab, setActiveTab] = useState<'hub' | 'leaderboard' | 'game1' | 'game2' | 'game3' | 'game4' | 'game5' | 'game6' | 'audioQuiz'>('hub');
  const [activePlayer, setActivePlayer] = useState<Player>('Gor');
  const [isDuelMode, setIsDuelMode] = useState<boolean>(false);
  const [duelTurn, setDuelTurn] = useState<Player>('Gor');

  // Load scores from localStorage or default
  const [scores, setScores] = useState<Record<string, ScoreState>>(() => {
    try {
      const saved = localStorage.getItem('spanish_games_scores_v3');
      if (saved) {
        return JSON.parse(saved);
      }
    } catch (e) {
      console.error(e);
    }
    return {
      game1: { Gor: 0, Gayane: 0 },
      game2: { Gor: 0, Gayane: 0 },
      game3: { Gor: 0, Gayane: 0 },
      game4: { Gor: 0, Gayane: 0 },
      game5: { Gor: 0, Gayane: 0 },
      game6: { Gor: 0, Gayane: 0 },
      audioQuiz: { Gor: 0, Gayane: 0 }
    };
  });

  // Save scores automatically
  useEffect(() => {
    localStorage.setItem('spanish_games_scores_v3', JSON.stringify(scores));
  }, [scores]);

  const addScore = (gameKey: string, player: Player, amount: number) => {
    setScores(prev => {
      const current = prev[gameKey] || { Gor: 0, Gayane: 0 };
      return {
        ...prev,
        [gameKey]: {
          ...current,
          [player]: current[player] + amount
        }
      };
    });
  };

  const resetAllScores = () => {
    soundSynth.playIncorrect();
    const clean = {
      game1: { Gor: 0, Gayane: 0 },
      game2: { Gor: 0, Gayane: 0 },
      game3: { Gor: 0, Gayane: 0 },
      game4: { Gor: 0, Gayane: 0 },
      game5: { Gor: 0, Gayane: 0 },
      game6: { Gor: 0, Gayane: 0 },
      audioQuiz: { Gor: 0, Gayane: 0 }
    };
    setScores(clean);
  };

  const getPlayerTotalScore = (p: Player): number => {
    return Object.values(scores).reduce<number>((sum, g: any) => sum + (g[p] || 0), 0);
  };

  const getLeaderText = () => {
    const totalGor = getPlayerTotalScore('Gor');
    const totalGayane = getPlayerTotalScore('Gayane');
    if (totalGor > totalGayane) return { text: `Գոռը հաղթում է ${totalGor - totalGayane} միավորի տարբերությամբ! 👑`, color: 'text-blue-400' };
    if (totalGayane > totalGor) return { text: `Գայանեն հաղթում է ${totalGayane - totalGor} միավորի տարբերությամբ! 👑`, color: 'text-rose-400' };
    return { text: "Հավասար պայքար է! 🤝", color: "text-amber-400" };
  };

  // Switch turn for dual/pass and play mode
  const handleTurnAndSynth = (isCorrect: boolean, gameKey: string, scoreVal: number = 10) => {
    const targetPlayer = isDuelMode ? duelTurn : activePlayer;
    if (isCorrect) {
      soundSynth.playCorrect();
      addScore(gameKey, targetPlayer, scoreVal);
    } else {
      soundSynth.playIncorrect();
    }

    if (isDuelMode) {
      setDuelTurn(prev => prev === 'Gor' ? 'Gayane' : 'Gor');
    }
  };

  // TTS helper for arbitrary Spanish expressions
  const speakText = (txt: string, speed: number = 0.95) => {
    soundSynth.playTap();
    LearnSpanishSpeech.speak(txt, speed);
  };

  // --- GAME 1: PAST DUEL STATE ---
  const [g1Idx, setG1Idx] = useState(0);
  const [g1Selected, setG1Selected] = useState<string | null>(null);
  const [g1ShowExplanation, setG1ShowExplanation] = useState(false);

  const handleGame1Answer = (option: string) => {
    if (g1Selected) return;
    setG1Selected(option);
    const correct = option === game1DuelQuestions[g1Idx].spanishCorrect;
    handleTurnAndSynth(correct, 'game1', 15);
    setG1ShowExplanation(true);
  };

  const handleGame1Next = () => {
    soundSynth.playTap();
    setG1Selected(null);
    setG1ShowExplanation(false);
    if (g1Idx + 1 < game1DuelQuestions.length) {
      setG1Idx(prev => prev + 1);
    } else {
      soundSynth.playFanfare();
      setActiveTab('hub');
      setG1Idx(0);
    }
  };

  // --- GAME 2: TENSE DETECTIVE STATE ---
  const [g2Idx, setG2Idx] = useState(0);
  const [g2Selected, setG2Selected] = useState<'perfecto' | 'imperfecto' | 'indefinido' | null>(null);
  const [g2ShowExplanation, setG2ShowExplanation] = useState(false);

  const handleGame2Answer = (tense: 'perfecto' | 'imperfecto' | 'indefinido') => {
    if (g2Selected) return;
    setG2Selected(tense);
    const correct = tense === game2DetectiveItems[g2Idx].correctTense;
    handleTurnAndSynth(correct, 'game2', 15);
    setG2ShowExplanation(true);
  };

  const handleGame2Next = () => {
    soundSynth.playTap();
    setG2Selected(null);
    setG2ShowExplanation(false);
    if (g2Idx + 1 < game2DetectiveItems.length) {
      setG2Idx(prev => prev + 1);
    } else {
      soundSynth.playFanfare();
      setActiveTab('hub');
      setG2Idx(0);
    }
  };

  // --- GAME 3: VERB BUILDER STATE ---
  const [g3Idx, setG3Idx] = useState(0);
  const [g3Spelled, setG3Spelled] = useState<string[]>([]);
  const [g3ShuffledLetters, setG3ShuffledLetters] = useState<string[]>([]);
  const [g3Submitted, setG3Submitted] = useState(false);
  const [g3IsCorrect, setG3IsCorrect] = useState(false);

  // Initialize word tiles
  useEffect(() => {
    if (activeTab === 'game3' && game3BuilderItems[g3Idx]) {
      const correctWord = game3BuilderItems[g3Idx].correctWord;
      // split into characters or chunks (handle space simply)
      // e.g. "han dicho" -> h, a, i... Let's separate characters nicely space excluded
      const letters = correctWord.replace(/\s+/g, '').split('');
      // Add a couple of random extra Spanish letters to make it tougher
      const extras = ['a', 'e', 's', 'r', 'o', 'n', 't'].filter(l => !letters.includes(l)).slice(0, 3);
      const totalLetterPool = [...letters, ...extras];
      
      // Shuffle totalLetterPool
      for (let i = totalLetterPool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [totalLetterPool[i], totalLetterPool[j]] = [totalLetterPool[j], totalLetterPool[i]];
      }
      setG3ShuffledLetters(totalLetterPool);
      setG3Spelled([]);
      setG3Submitted(false);
    }
  }, [g3Idx, activeTab]);

  const handleTileClick = (letter: string, index: number) => {
    if (g3Submitted) return;
    soundSynth.playTap();
    setG3Spelled(prev => [...prev, letter]);
  };

  const handleG3Clear = () => {
    soundSynth.playTap();
    setG3Spelled([]);
  };

  const handleG3Submit = () => {
    if (g3Submitted || g3Spelled.length === 0) return;
    const spelledStr = g3Spelled.join('');
    const correctWordNoSpaces = game3BuilderItems[g3Idx].correctWord.replace(/\s+/g, '');
    const correct = spelledStr.toLowerCase() === correctWordNoSpaces.toLowerCase();
    
    setG3IsCorrect(correct);
    setG3Submitted(true);
    handleTurnAndSynth(correct, 'game3', 20);
  };

  const handleGame3Next = () => {
    soundSynth.playTap();
    if (g3Idx + 1 < game3BuilderItems.length) {
      setG3Idx(prev => prev + 1);
    } else {
      soundSynth.playFanfare();
      setActiveTab('hub');
      setG3Idx(0);
    }
  };

  // --- GAME 4: DUAL CONTEXT STATE ---
  const [g4Idx, setG4Idx] = useState(0);
  const [g4Selected, setG4Selected] = useState<string | null>(null);
  const [g4ShowExplanations, setG4ShowExplanations] = useState(false);

  const handleGame4Answer = (option: string) => {
    if (g4Selected) return;
    setG4Selected(option);
    const correct = option === game4ContextItems[g4Idx].correctAnswer;
    handleTurnAndSynth(correct, 'game4', 20);
    setG4ShowExplanations(true);
  };

  const handleGame4Next = () => {
    soundSynth.playTap();
    setG4Selected(null);
    setG4ShowExplanations(false);
    if (g4Idx + 1 < game4ContextItems.length) {
      setG4Idx(prev => prev + 1);
    } else {
      soundSynth.playFanfare();
      setActiveTab('hub');
      setG4Idx(0);
    }
  };

  // --- GAME 5: CONJUGATION TIMER SPRINT ---
  const [g5ActiveIdx, setG5ActiveIdx] = useState(0);
  const [g5TimeLeft, setG5TimeLeft] = useState(40);
  const [g5Score, setG5Score] = useState(0);
  const [g5GameActive, setG5GameActive] = useState(false);
  const [g5Feedback, setG5Feedback] = useState<'correct' | 'incorrect' | null>(null);
  const [g5Streak, setG5Streak] = useState(0);

  // Generate randomized matching target options
  const [g5Options, setG5Options] = useState<string[]>([]);
  
  const setupG5Question = (idx: number) => {
    const current = game5SpeedItems[idx];
    if (!current) return;
    // Assemble options including correct Answer + 3 distractors from target pool
    const pool = game5SpeedItems.map(item => item.correctEsp);
    const distractors = pool.filter(o => o !== current.correctEsp).slice(0, 3);
    const combo = [current.correctEsp, ...distractors];
    // Shuffle
    for (let i = combo.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [combo[i], combo[j]] = [combo[j], combo[i]];
    }
    setG5Options(combo);
    setG5Feedback(null);
  };

  const startG5Sprint = () => {
    soundSynth.playTap();
    setG5TimeLeft(40);
    setG5Score(0);
    setG5ActiveIdx(0);
    setG5Streak(0);
    setG5GameActive(true);
    setupG5Question(0);
  };

  useEffect(() => {
    let timerId: any;
    if (g5GameActive && g5TimeLeft > 0) {
      timerId = setInterval(() => {
        setG5TimeLeft(prev => {
          if (prev <= 1) {
            clearInterval(timerId);
            setG5GameActive(false);
            soundSynth.playFanfare();
            const target = isDuelMode ? duelTurn : activePlayer;
            addScore('game5', target, g5Score);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(timerId);
  }, [g5GameActive, g5TimeLeft, g5Score]);

  const handleG5Answer = (option: string) => {
    if (!g5GameActive) return;
    const current = game5SpeedItems[g5ActiveIdx];
    const isCorrect = option === current.correctEsp;

    if (isCorrect) {
      soundSynth.playCorrect();
      setG5Feedback('correct');
      setG5Score(prev => prev + 15);
      setG5Streak(prev => prev + 1);
    } else {
      soundSynth.playIncorrect();
      setG5Feedback('incorrect');
      setG5Streak(0);
      // Time penalty
      setG5TimeLeft(prev => Math.max(prev - 3, 0));
    }

    setTimeout(() => {
      setG5Feedback(null);
      const nextIdx = (g5ActiveIdx + 1) % game5SpeedItems.length;
      setG5ActiveIdx(nextIdx);
      setupG5Question(nextIdx);
    }, 450);
  };

  // --- GAME 6: ERROR CATCHER ---
  const [g6Idx, setG6Idx] = useState(0);
  const [g6Selected, setG6Selected] = useState<string | null>(null);
  const [g6ShowExplanation, setG6ShowExplanation] = useState(false);

  const handleGame6Answer = (option: string) => {
    if (g6Selected) return;
    setG6Selected(option);
    const correct = option === game6ErrorSentences[g6Idx].correctSpanish;
    handleTurnAndSynth(correct, 'game6', 20);
    setG6ShowExplanation(true);
  };

  const handleGame6Next = () => {
    soundSynth.playTap();
    setG6Selected(null);
    setG6ShowExplanation(false);
    if (g6Idx + 1 < game6ErrorSentences.length) {
      setG6Idx(prev => prev + 1);
    } else {
      soundSynth.playFanfare();
      setActiveTab('hub');
      setG6Idx(0);
    }
  };

  // --- AUDIO PRESENT TENSE QUIZ STATE ---
  const [aqIdx, setAqIdx] = useState(0);
  const [aqSelectedAnswer, setAqSelectedAnswer] = useState<string | null>(null);
  const [aqShowExplanation, setAqShowExplanation] = useState(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1.0);
  const [isSpeaking, setIsSpeaking] = useState(false);

  const playVoiceCurrent = () => {
    const text = audioQuizQuestions[aqIdx].spanishSentence;
    setIsSpeaking(true);
    soundSynth.playTap();
    LearnSpanishSpeech.speak(text, playbackSpeed, (status) => {
      if (status === 'end' || status === 'error') {
        setIsSpeaking(false);
      }
    });
  };

  const handleAudioAnswer = (option: string) => {
    if (aqSelectedAnswer) return;
    setAqSelectedAnswer(option);
    const correct = option === audioQuizQuestions[aqIdx].correctAnswer;
    handleTurnAndSynth(correct, 'audioQuiz', 15);
    setAqShowExplanation(true);
  };

  const handleAudioNext = () => {
    soundSynth.playTap();
    LearnSpanishSpeech.stop();
    setAqSelectedAnswer(null);
    setAqShowExplanation(false);
    if (aqIdx + 1 < audioQuizQuestions.length) {
      setAqIdx(prev => prev + 1);
    } else {
      soundSynth.playFanfare();
      setActiveTab('hub');
      setAqIdx(0);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col font-sans selection:bg-indigo-600 selection:text-white pb-8">
      
      {/* Dynamic Header following 'Geometric Balance' design */}
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 py-3.5 px-6 shadow-sm">
        <div className="max-w-4xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 cursor-pointer group" onClick={() => { soundSynth.playTap(); setActiveTab('hub'); }}>
            <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-xl shadow-md shadow-indigo-200/50 transition-transform group-hover:scale-105">🇪🇸</div>
            <div>
              <h1 className="text-base font-black tracking-tight text-slate-800">
                ¡VAMOS! <span className="text-indigo-600 font-semibold italic text-xs">Spanish Duel</span>
              </h1>
              <p className="text-[9px] text-slate-400 font-mono tracking-widest uppercase font-bold">Gor & Gayane Quest</p>
            </div>
          </div>

          {/* Quick Stats Banner under Geometric Balance light theme */}
          <div className="hidden sm:flex items-center gap-4 bg-slate-100 border border-slate-200 rounded-full px-4 py-1.5 text-xs">
            <div className="flex items-center gap-1.5">
              <span>{AVATARS.Gor.emoji}</span>
              <span className="font-semibold text-slate-600">Գոռ՝</span>
              <span className="font-extrabold text-blue-600 font-mono bg-blue-50 border border-blue-100 px-2 py-0.5 rounded-full">
                {getPlayerTotalScore('Gor')}
              </span>
            </div>
            <div className="h-4 w-px bg-slate-300" />
            <div className="flex items-center gap-1.5">
              <span>{AVATARS.Gayane.emoji}</span>
              <span className="font-semibold text-slate-600">Գայանե՝</span>
              <span className="font-extrabold text-rose-600 font-mono bg-rose-50 border border-rose-100 px-2 py-0.5 rounded-full">
                {getPlayerTotalScore('Gayane')}
              </span>
            </div>
          </div>

          {/* Player Mode Selector matching theme border guidelines */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => {
                soundSynth.playTap();
                setIsDuelMode(!isDuelMode);
              }}
              className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all duration-300 shrink-0 ${
                isDuelMode 
                  ? 'bg-indigo-600 text-white shadow-md ring-2 ring-indigo-500/20' 
                  : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-800'
              }`}
            >
              🔥 {isDuelMode ? 'Դուել: Միասին' : 'Սոլո Ռեժիմ'}
            </button>
          </div>
        </div>
      </header>

      {/* Main Body */}
      <main className="flex-1 w-full max-w-4xl mx-auto px-4 py-6 flex flex-col justify-start">
        
        {/* Active Player Custom Status Box following Geometric Balance design templates */}
        <div className="mb-6 bg-white border border-slate-200 shadow-sm rounded-2xl p-5 flex flex-col gap-4">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <p className="text-[10px] text-slate-400 font-mono uppercase tracking-widest font-bold">Ընթացիկ Ակտիվ Խաղացող</p>
              {isDuelMode ? (
                <div className="flex items-center gap-2.5 mt-1.5">
                  <div className={`w-9 h-9 rounded-full ${AVATARS[duelTurn].bgColor} border ${AVATARS[duelTurn].border} flex items-center justify-center text-xl`}>
                    {AVATARS[duelTurn].emoji}
                  </div>
                  <div>
                    <span className={`text-base font-bold bg-gradient-to-r ${AVATARS[duelTurn].color} bg-clip-text text-transparent`}>
                      {AVATARS[duelTurn].name}
                    </span>
                    <span className="ml-2 text-[10px] bg-indigo-50 text-indigo-600 border border-indigo-100 font-bold px-2.5 py-0.5 rounded-full font-sans tracking-wide">
                      Հերթափոխ Դուելով!
                    </span>
                  </div>
                </div>
              ) : (
                <div className="flex items-center gap-2.5 mt-1.5">
                  <div className={`w-9 h-9 rounded-full ${AVATARS[activePlayer].bgColor} border ${AVATARS[activePlayer].border} flex items-center justify-center text-xl`}>
                    {AVATARS[activePlayer].emoji}
                  </div>
                  <span className={`text-base font-bold ${AVATARS[activePlayer].textColor}`}>
                    {AVATARS[activePlayer].name}
                  </span>
                </div>
              )}
            </div>

            {/* Toggle player inside Solo mode styled as a custom tab switcher */}
            {!isDuelMode && (
              <div className="flex items-center gap-1 bg-slate-100/80 p-1.5 rounded-xl border border-slate-200/80 w-full sm:w-auto">
                <button
                  onClick={() => { soundSynth.playTap(); setActivePlayer('Gor'); }}
                  className={`flex-1 sm:flex-none px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    activePlayer === 'Gor' 
                      ? 'bg-blue-600 text-white shadow-sm' 
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  🦁 Գոռ (Gor)
                </button>
                <button
                  onClick={() => { soundSynth.playTap(); setActivePlayer('Gayane'); }}
                  className={`flex-1 sm:flex-none px-4 py-1.5 rounded-lg text-xs font-bold transition-all ${
                    activePlayer === 'Gayane' 
                      ? 'bg-rose-600 text-white shadow-sm' 
                      : 'text-slate-500 hover:text-slate-800'
                  }`}
                >
                  🦊 Գայանե (Gayane)
                </button>
              </div>
            )}
          </div>

          {/* Quick Progress overview with sleek contrast borders */}
          <div className="grid grid-cols-2 gap-3 pt-3 text-xs border-t border-slate-100">
            <div className="flex items-center justify-between bg-slate-50 px-3 py-2 rounded-xl border border-slate-100">
              <span className="text-slate-500 font-medium">Գոռ՝</span>
              <span className="font-extrabold text-blue-600 font-mono">
                {getPlayerTotalScore('Gor')} մվ
              </span>
            </div>
            <div className="flex items-center justify-between bg-slate-50 px-3 py-2 rounded-xl border border-slate-100">
              <span className="text-slate-500 font-medium">Գայանե՝</span>
              <span className="font-extrabold text-rose-600 font-mono">
                {getPlayerTotalScore('Gayane')} մվ
              </span>
            </div>
            <div className="col-span-2 text-xs font-semibold text-indigo-600 bg-indigo-50/50 border border-indigo-100 px-3 py-2 rounded-xl flex items-center gap-2 mt-1">
              <Trophy size={14} className="text-indigo-500" /> {getLeaderText().text}
            </div>
          </div>
        </div>

        {/* Dynamic Screens based on State */}
        <AnimatePresence mode="wait">
          
          {/* HUB COMPONENT */}
          {activeTab === 'hub' && (
            <motion.div
              key="hub"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="space-y-6"
            >
              <div className="text-center space-y-2 py-4">
                <h2 className="text-2xl font-black tracking-tight text-slate-800 flex items-center justify-center gap-2">
                  <span className="text-3xl">🎮</span> 6 Իսպաներենի Անցյալ Խաղեր
                </h2>
                <p className="text-xs text-slate-500 max-w-lg mx-auto leading-relaxed">
                  Բացառիկ սովորեցնող մրցույթ-խաղեր՝ հարմարեցված թե՛ հեռախոսների, թե՛ պլանշետների համար: Կատարյալ հասկացեք <strong className="text-indigo-600 font-bold">Pretérito Perfecto, Imperfecto, Indefinido</strong> ժամանակաձևերը:
                </p>
              </div>

              {/* GRID OF GAMES WITH GEOMETRIC LIGHT CARD STYLING */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                
                {/* Game 1 Card */}
                <button
                  onClick={() => { soundSynth.playTap(); setActiveTab('game1'); }}
                  className="group relative text-left bg-white border-2 border-slate-200/80 hover:border-indigo-500 rounded-2xl p-5 transition-all duration-300 flex items-start gap-4 hover:shadow-lg hover:shadow-indigo-500/5 active:scale-[0.98]"
                >
                  <div className="p-3 rounded-xl bg-amber-50 border border-amber-100 text-amber-600 group-hover:scale-110 transition-transform">
                    <Zap size={22} />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-amber-700 font-bold uppercase tracking-wider bg-amber-50 border border-amber-100 px-2 py-0.5 rounded">ԽԱՂ 1</span>
                      <span className="text-xs text-slate-400 font-semibold font-mono">15 միավոր/ճիշտ</span>
                    </div>
                    <h3 className="text-base font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">Անցյալի Արագ Դուել</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Ընտրեք ճիշտ թարգմանությունը հայերենից իսպաներեն: Իդեալական է ժամանակաձևերի արագ տարբերակման համար:
                    </p>
                  </div>
                </button>

                {/* Game 2 Card */}
                <button
                  onClick={() => { soundSynth.playTap(); setActiveTab('game2'); }}
                  className="group relative text-left bg-white border-2 border-slate-200/80 hover:border-indigo-500 rounded-2xl p-5 transition-all duration-300 flex items-start gap-4 hover:shadow-lg hover:shadow-indigo-500/5 active:scale-[0.98]"
                >
                  <div className="p-3 rounded-xl bg-teal-50 border border-teal-100 text-teal-600 group-hover:scale-110 transition-transform">
                    <Search size={22} />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-teal-700 font-bold uppercase tracking-wider bg-teal-50 border border-teal-100 px-2 py-0.5 rounded">ԽԱՂ 2</span>
                      <span className="text-xs text-slate-400 font-semibold font-mono">15 միավոր/ճիշտ</span>
                    </div>
                    <h3 className="text-base font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">Ժամանակների Դետեկտիվ</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Ճանաչեք անցյալի հուշող բառերը (ayer, hoy, siempre...) և ուղարկեք դրանք իրենց համապատասխան ժամանակի տուփեր:
                    </p>
                  </div>
                </button>

                {/* Game 3 Card */}
                <button
                  onClick={() => { soundSynth.playTap(); setActiveTab('game3'); }}
                  className="group relative text-left bg-white border-2 border-slate-200/80 hover:border-indigo-500 rounded-2xl p-5 transition-all duration-300 flex items-start gap-4 hover:shadow-lg hover:shadow-indigo-500/5 active:scale-[0.98]"
                >
                  <div className="p-3 rounded-xl bg-blue-50 border border-blue-100 text-blue-600 group-hover:scale-110 transition-transform">
                    <Wrench size={22} />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-blue-700 font-bold uppercase tracking-wider bg-blue-50 border border-blue-100 px-2 py-0.5 rounded">ԽԱՂ 3</span>
                      <span className="text-xs text-slate-400 font-semibold font-mono">20 միավոր/ճիշտ</span>
                    </div>
                    <h3 className="text-base font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">Բայի Կոնստրուկտոր</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Տառ-տառ հավաքեք անկանոն բայերի բարդ խոնարհումները: Ստուգեք ձեր ուղղագրությունը!
                    </p>
                  </div>
                </button>

                {/* Game 4 Card */}
                <button
                  onClick={() => { soundSynth.playTap(); setActiveTab('game4'); }}
                  className="group relative text-left bg-white border-2 border-slate-200/80 hover:border-indigo-500 rounded-2xl p-5 transition-all duration-300 flex items-start gap-4 hover:shadow-lg hover:shadow-indigo-500/5 active:scale-[0.98]"
                >
                  <div className="p-3 rounded-xl bg-purple-50 border border-purple-100 text-purple-600 group-hover:scale-110 transition-transform">
                    <FileText size={22} />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-purple-700 font-bold uppercase tracking-wider bg-purple-50 border border-purple-100 px-2 py-0.5 rounded">ԽԱՂ 4</span>
                      <span className="text-xs text-slate-400 font-semibold font-mono">20 միավոր/ճիշտ</span>
                    </div>
                    <h3 className="text-base font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">Իմաստային Կոնտեքստ</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Հասկացեք բարդ նախադասությունները, որտեղ միանում են Imperfecto-ն (ընթացք) և Indefinido-ն (կտրում):
                    </p>
                  </div>
                </button>

                {/* Game 5 Card */}
                <button
                  onClick={() => { soundSynth.playTap(); setActiveTab('game5'); }}
                  className="group relative text-left bg-white border-2 border-slate-200/80 hover:border-indigo-500 rounded-2xl p-5 transition-all duration-300 flex items-start gap-4 hover:shadow-lg hover:shadow-indigo-500/5 active:scale-[0.98]"
                >
                  <div className="p-3 rounded-xl bg-rose-50 border border-rose-100 text-rose-600 group-hover:scale-110 transition-transform">
                    <Timer size={22} />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-rose-700 font-bold uppercase tracking-wider bg-rose-50 border border-rose-100 px-2 py-0.5 rounded">ԽԱՂ 5</span>
                      <span className="text-xs text-slate-400 font-semibold font-mono">15 միավոր/ճիշտ</span>
                    </div>
                    <h3 className="text-base font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">40-վայրկյանանոց Մրցավազք</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Յուրաքանչյուր ճիշտ պատասխան տալիս է +15 միավոր: Սխալի դեպքում ժամանակի տուգանք 3 վայրկյան!
                    </p>
                  </div>
                </button>

                {/* Game 6 Card */}
                <button
                  onClick={() => { soundSynth.playTap(); setActiveTab('game6'); }}
                  className="group relative text-left bg-white border-2 border-slate-200/80 hover:border-indigo-500 rounded-2xl p-5 transition-all duration-300 flex items-start gap-4 hover:shadow-lg hover:shadow-indigo-500/5 active:scale-[0.98]"
                >
                  <div className="p-3 rounded-xl bg-cyan-50 border border-cyan-100 text-cyan-600 group-hover:scale-110 transition-transform">
                    <ShieldAlert size={22} />
                  </div>
                  <div className="space-y-1">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono text-cyan-700 font-bold uppercase tracking-wider bg-cyan-50 border border-cyan-100 px-2 py-0.5 rounded">ԽԱՂ 6</span>
                      <span className="text-xs text-slate-400 font-semibold font-mono">20 միավոր/ճիշտ</span>
                    </div>
                    <h3 className="text-base font-bold text-slate-800 group-hover:text-indigo-600 transition-colors">Սխալ որսացողներ</h3>
                    <p className="text-xs text-slate-500 leading-relaxed">
                      Գտեք և ուղղեք իսպաներեն թեմատիկ նախադասությունների մեջ թաքնված քերականական սխալները:
                    </p>
                  </div>
                </button>

              </div>

              {/* SPECIAL QUIZ PREVIEW SECTION IN RICH DARK GEOMETRIC CONTRAST */}
              <div className="bg-slate-900 rounded-3xl p-6 flex flex-col md:flex-row items-center justify-between gap-4 mt-8 text-white shadow-xl shadow-slate-900/10">
                <div className="flex items-center gap-4 text-left">
                  <div className="p-3.5 rounded-2xl bg-indigo-500 text-white shadow-md">
                    <Volume2 size={26} className="animate-pulse" />
                  </div>
                  <div>
                    <span className="text-[10px] bg-indigo-500/20 border border-indigo-400/40 text-indigo-300 font-bold font-mono px-2 py-0.5 rounded uppercase tracking-wider">ՀԱՏՈՒԿ ՎԻԿՏՈՐԻՆԱ</span>
                    <h3 className="text-lg font-extrabold text-white mt-1">Աուդիո Լսողական Թեստ</h3>
                    <p className="text-xs text-slate-400 max-w-lg mt-0.5 leading-relaxed">
                      10 ռեալ աուդիո հարցեր իսպաներեն ներկա ժամանակի (Presente) մասին: Լսեք նախադասությունը և պատասխանեք հարցին:
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => { soundSynth.playTap(); setActiveTab('audioQuiz'); }}
                  className="w-full md:w-auto px-6 py-3.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-sm shadow-xl hover:scale-[1.02] active:scale-95 transition-all text-center flex items-center justify-center gap-2 shrink-0 cursor-pointer"
                >
                  <Play size={16} fill="currentColor" /> Սկսել Աուդիո Վիկտորինան
                </button>
              </div>

              {/* SCOREBOARD ACTION BUTTONS WITH BALANCED GEOMETRIC FOOTER */}
              <div className="flex flex-col sm:flex-row gap-3 pt-5 justify-between items-center text-xs text-slate-500 border-t border-slate-200">
                <p className="font-medium text-slate-450">Մշակված է Գոռի և Գայանեի համար 🇪🇸</p>
                <button
                  onClick={resetAllScores}
                  className="flex items-center gap-1.5 text-slate-400 hover:text-red-500 transition-colors uppercase font-mono tracking-wider font-bold cursor-pointer"
                >
                  <RotateCcw size={12} /> Զրոյացնել բոլոր արդյունքները
                </button>
              </div>

            </motion.div>
          )}

          {/* GAME 1: PAST DUEL PLAY */}
          {activeTab === 'game1' && (
            <motion.div
              key="game1"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <button 
                  onClick={() => { soundSynth.playTap(); setActiveTab('hub'); }} 
                  className="text-xs text-slate-500 hover:text-slate-800 flex items-center gap-1.5 px-3.5 py-1.5 bg-white rounded-xl border border-slate-200 shadow-sm"
                >
                  ← Մենյու
                </button>
                <div className="text-right text-xs text-slate-400 font-mono font-bold uppercase tracking-wider">
                  Հարց {g1Idx + 1} / {game1DuelQuestions.length}
                </div>
              </div>

              {/* Progress Bar */}
              <div className="w-full bg-slate-200 h-2 rounded-full overflow-hidden">
                <div 
                  className="bg-indigo-600 h-full transition-all duration-300" 
                  style={{ width: `${((g1Idx + 1) / game1DuelQuestions.length) * 100}%` }}
                />
              </div>

              {/* Question Card */}
              <div className="bg-white border-2 border-slate-200/80 rounded-3xl p-6 text-center space-y-4 shadow-sm">
                <h4 className="text-[10px] text-slate-400 uppercase tracking-widest font-mono font-bold">
                  Ընտրեք ճիշտ տարբերակը
                </h4>
                
                <div className="py-4 space-y-1">
                  <p className="text-xs text-indigo-600 font-semibold font-mono">խոնարհման բայ՝ {game1DuelQuestions[g1Idx].verb} ({game1DuelQuestions[g1Idx].translation})</p>
                  <p className="text-2xl font-black text-slate-850">{game1DuelQuestions[g1Idx].armenianPhrase}</p>
                  <p className="text-xs text-slate-500 font-mono mt-2">Դերանուն՝ {game1DuelQuestions[g1Idx].person}</p>
                </div>

                <div className="flex justify-center">
                  <button
                    onClick={() => speakText(game1DuelQuestions[g1Idx].spanishCorrect)}
                    className="flex items-center gap-2 px-4 py-2 bg-slate-50 hover:bg-slate-100 text-xs text-indigo-600 border border-slate-200 rounded-full font-bold transition-all"
                  >
                    <Volume2 size={14} /> Լսել իսպաներեն հուշումը
                  </button>
                </div>
              </div>

              {/* Actions Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {game1DuelQuestions[g1Idx].options.map((opt, i) => {
                  const isCorrect = opt === game1DuelQuestions[g1Idx].spanishCorrect;
                  const isChosen = g1Selected === opt;
                  
                  let btnStyle = 'border-slate-200 bg-white hover:bg-slate-50 text-slate-705 hover:border-slate-300';
                  if (g1Selected) {
                    if (isCorrect) btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-800 shadow-sm';
                    else if (isChosen) btnStyle = 'border-red-500 bg-red-50 text-red-800 shadow-sm';
                    else btnStyle = 'opacity-40 border-slate-100 bg-slate-50 text-slate-400';
                  }

                  return (
                    <button
                      key={i}
                      disabled={g1Selected !== null}
                      onClick={() => handleGame1Answer(opt)}
                      className={`py-4 px-5 rounded-2xl border-2 text-base font-extrabold transition-all text-left flex items-center justify-between gap-3 active:scale-[0.99] cursor-pointer ${btnStyle}`}
                    >
                      <span className="font-mono text-base">{opt}</span>
                      {g1Selected && isCorrect && <CheckCircle size={18} className="text-emerald-500 shrink-0" />}
                      {g1Selected && isChosen && !isCorrect && <XCircle size={18} className="text-red-500 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {/* Explanatory Overlay */}
              {g1ShowExplanation && (
                <div className="bg-slate-100 border-2 border-slate-200 p-5 rounded-3xl space-y-3 shadow-xs animate-fade-in text-slate-750">
                  <h4 className="font-bold text-indigo-700 text-sm flex items-center gap-1.5">
                    <GraduationCap size={16} /> Բացատրություն
                  </h4>
                  <p className="text-xs text-slate-600 leading-relaxed font-medium">
                    Իսպաներեն <span className="text-indigo-600 font-bold font-mono">{game1DuelQuestions[g1Idx].spanishCorrect}</span> բայը հանդիսանում է {game1DuelQuestions[g1Idx].verb}-ի <span className="text-indigo-600 font-bold underline font-mono">{game1DuelQuestions[g1Idx].tense}</span> խոնարհումը {game1DuelQuestions[g1Idx].person} դեմքի համար:
                  </p>
                  <button
                    onClick={handleGame1Next}
                    className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-black text-sm rounded-2xl flex items-center justify-center gap-1.5 transition-colors mt-2 cursor-pointer shadow-md shadow-indigo-200"
                  >
                    Հաջորդ հարցը <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {/* GAME 2: TENSE DETECTIVE PLAY */}
          {activeTab === 'game2' && (
            <motion.div
              key="game2"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <button 
                  onClick={() => { soundSynth.playTap(); setActiveTab('hub'); }} 
                  className="text-xs text-slate-500 hover:text-slate-800 flex items-center gap-1.5 px-3.5 py-1.5 bg-white rounded-xl border border-slate-200 shadow-sm"
                >
                  ← Մենյու
                </button>
                <div className="text-right text-xs text-slate-400 font-mono font-bold uppercase tracking-wider">
                  Խաղաքարտ {g2Idx + 1} / {game2DetectiveItems.length}
                </div>
              </div>

              <div className="bg-white border-2 border-slate-200/80 rounded-3xl p-6 text-center space-y-4 shadow-sm">
                <span className="text-[10px] font-mono font-bold tracking-widest text-indigo-600 uppercase bg-indigo-50 border border-indigo-150 px-3 py-1 rounded-full">
                  Հայտնաբերեք Ժամանակի ցուցիչը
                </span>
                
                <div className="py-6 space-y-3">
                  <p className="text-sm text-slate-500 font-medium">Ի՞նչ ժամանակ է պահանջում այս բառը՝</p>
                  <h3 className="text-3xl font-black text-slate-800 tracking-tight">{game2DetectiveItems[g2Idx].markerEsp}</h3>
                  <p className="text-sm font-semibold text-indigo-650 font-mono">({game2DetectiveItems[g2Idx].markerArm})</p>
                </div>

                <div className="flex justify-center">
                  <button
                    onClick={() => speakText(game2DetectiveItems[g2Idx].markerEsp)}
                    className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-50 text-[11px] text-slate-505 hover:text-indigo-650 rounded-full border border-slate-200 transition-colors cursor-pointer font-medium"
                  >
                    <Volume2 size={12} /> Արտասանություն
                  </button>
                </div>
              </div>

              {/* Main 3 Tenses targets buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { key: 'perfecto', label: 'Pretérito Perfecto', desc: 'Արդի / Այսօր', color: 'border-amber-200 hover:border-amber-400 bg-amber-50/20 text-slate-705' },
                  { key: 'imperfecto', label: 'Pretérito Imperfecto', desc: 'Սովորություն / Միշտ', color: 'border-blue-200 hover:border-blue-400 bg-blue-50/20 text-slate-755' },
                  { key: 'indefinido', label: 'Pretérito Indefinido', desc: 'Կատարյալ / Երեկ', color: 'border-rose-200 hover:border-rose-400 bg-rose-50/20 text-slate-710' }
                ].map((item, idx) => {
                  const isCorrect = item.key === game2DetectiveItems[g2Idx].correctTense;
                  const isChosen = g2Selected === item.key;
                  
                  let btnStyle = `border-2 ${item.color}`;
                  if (g2Selected) {
                    if (isCorrect) btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-800 shadow-xs';
                    else if (isChosen) btnStyle = 'border-red-500 bg-red-50 text-red-800 shadow-xs';
                    else btnStyle = 'opacity-40 border-slate-100 bg-slate-50 text-slate-400';
                  }

                  return (
                    <button
                      key={idx}
                      disabled={g2Selected !== null}
                      onClick={() => handleGame2Answer(item.key as any)}
                      className={`p-4 rounded-2xl flex flex-col items-center text-center gap-1 font-extrabold tracking-tight transition-all cursor-pointer active:scale-98 ${btnStyle}`}
                    >
                      <span className="text-sm">{item.label}</span>
                      <span className="text-[10px] text-slate-400 font-mono font-bold uppercase tracking-wider">{item.desc}</span>
                    </button>
                  );
                })}
              </div>

              {/* Explanatories */}
              {g2ShowExplanation && (
                <div className="bg-slate-100 border-2 border-slate-200 p-5 rounded-3xl space-y-3">
                  <h4 className="font-extrabold text-indigo-700 text-sm flex items-center gap-1.5">
                    🔎 Դետեկտիվի Եզրակացությունը՝
                  </h4>
                  <div className="text-xs text-slate-600 space-y-1.5 font-medium leading-relaxed">
                    <p><strong className="text-slate-800">Բացատրություն՝</strong> {game2DetectiveItems[g2Idx].reasonArm}</p>
                  </div>
                  <button
                    onClick={handleGame2Next}
                    className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-black text-sm rounded-2xl flex items-center justify-center gap-1 transition-colors mt-2 cursor-pointer shadow-md shadow-indigo-200"
                  >
                    Շարունակել որոնումը <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {/* GAME 3: VERB BUILDER SPELLER PLAY */}
          {activeTab === 'game3' && (
            <motion.div
              key="game3"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <button 
                  onClick={() => { soundSynth.playTap(); setActiveTab('hub'); }} 
                  className="text-xs text-slate-550 hover:text-slate-800 flex items-center gap-1.5 px-3.5 py-1.5 bg-white rounded-xl border border-slate-200 shadow-sm"
                >
                  ← Մենյու
                </button>
                <div className="text-right text-xs text-slate-400 font-mono font-bold uppercase tracking-wider">
                  Մակարդակ {g3Idx + 1} / {game3BuilderItems.length}
                </div>
              </div>

              {/* Header Context */}
              <div className="bg-white border-2 border-slate-200/80 rounded-3xl p-5 text-center space-y-2">
                <span className="text-[10px] px-2 py-0.5 font-mono font-bold uppercase rounded bg-indigo-55 border border-indigo-100 text-indigo-700">
                  Կառուցեք բայաձևը
                </span>
                <p className="text-xs text-slate-400 font-mono font-bold">{game3BuilderItems[g3Idx].personArm} ({game3BuilderItems[g3Idx].meaningArm})</p>
                <h3 className="text-xl font-black text-slate-800">
                  Գրեք <span className="text-indigo-650 underline font-mono">{game3BuilderItems[g3Idx].verb}</span> բայի <span className="text-indigo-650 font-bold font-mono">{game3BuilderItems[g3Idx].tense}</span> ձևը
                </h3>
              </div>

              {/* Output Spelled Board */}
              <div className="p-5 bg-slate-50 border-2 border-slate-200 rounded-3xl flex flex-wrap items-center justify-center gap-2 min-h-[76px]">
                {g3Spelled.length === 0 ? (
                  <span className="text-slate-400 font-mono text-xs italic font-medium">Տակը նշված տառերով հավաքեք բառը...</span>
                ) : (
                  g3Spelled.map((char, index) => (
                    <span 
                      key={index}
                      className="text-lg font-black font-mono w-9 h-11 bg-white border-2 border-slate-350 text-indigo-600 rounded-xl flex items-center justify-center shadow-sm"
                    >
                      {char}
                    </span>
                  ))
                )}
              </div>

              {/* Tiles Options Pool */}
              <div className="flex flex-wrap items-center justify-center gap-2 py-2">
                {g3ShuffledLetters.map((char, index) => (
                  <button
                    key={index}
                    disabled={g3Submitted}
                    onClick={() => handleTileClick(char, index)}
                    className="w-10 h-11 bg-white active:bg-slate-100 border-2 border-slate-200 hover:border-slate-400 text-lg font-mono font-black rounded-2xl flex items-center justify-center text-slate-700 transition-all select-none cursor-pointer hover:shadow-sm"
                  >
                    {char}
                  </button>
                ))}
              </div>

              {/* Game Control States */}
              <div className="flex items-center gap-3">
                <button
                  disabled={g3Submitted}
                  onClick={handleG3Clear}
                  className="px-4 py-3 bg-white border-2 border-slate-200 hover:text-red-500 hover:border-red-200 text-xs font-bold rounded-2xl flex items-center gap-1 transition-all cursor-pointer shadow-xs active:scale-95 disabled:opacity-50"
                >
                  <RotateCcw size={14} /> Մաքրել
                </button>
                <button
                  disabled={g3Submitted || g3Spelled.length === 0}
                  onClick={handleG3Submit}
                  className="flex-1 py-3 bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-sm rounded-2xl transition-all shadow-md shadow-indigo-150 cursor-pointer active:scale-98 disabled:opacity-50"
                >
                  Ստուգել
                </button>
              </div>

              {/* Feedback Summary */}
              {g3Submitted && (
                <div className={`p-5 rounded-3xl border-2 ${g3IsCorrect ? 'bg-emerald-50 border-emerald-400 text-emerald-900' : 'bg-red-50 border-red-400 text-red-900'} space-y-3`}>
                  <div className="flex items-center gap-2 font-black text-sm">
                    {g3IsCorrect ? (
                      <>
                        <CheckCircle size={18} className="text-emerald-600 font-bold" />
                        <span>Հրաշալի է! Ճիշտ ուղղագրություն</span>
                      </>
                    ) : (
                      <>
                        <XCircle size={18} className="text-red-600 font-bold" />
                        <span>Սխալ ուղղագրություն!</span>
                      </>
                    )}
                  </div>
                  <p className="text-xs font-medium">
                    Ճիշտ ձևն էր՝ <strong className="text-slate-800 text-sm bg-white px-2 py-1 rounded shadow-sm border border-slate-200 font-mono">{game3BuilderItems[g3Idx].correctWord}</strong>
                  </p>
                  
                  <div className="flex justify-start">
                    <button
                      onClick={() => speakText(game3BuilderItems[g3Idx].correctWord)}
                      className="flex items-center gap-1 text-[11px] text-slate-600 bg-white hover:bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200 font-bold cursor-pointer"
                    >
                      <Volume2 size={12} /> Արտասանել բայաձևը
                    </button>
                  </div>

                  <button
                    onClick={handleGame3Next}
                    className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-black text-sm rounded-2xl flex items-center justify-center gap-1.5 transition-colors mt-2 cursor-pointer shadow-lg shadow-indigo-150"
                  >
                    Շարունակել <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {/* GAME 4: SMART CONTEXT PLAY */}
          {activeTab === 'game4' && (
            <motion.div
              key="game4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <button 
                  onClick={() => { soundSynth.playTap(); setActiveTab('hub'); }} 
                  className="text-xs text-slate-550 hover:text-slate-800 flex items-center gap-1.5 px-3.5 py-1.5 bg-white rounded-xl border border-slate-200 shadow-sm"
                >
                  ← Մենյու
                </button>
                <div className="text-right text-xs text-slate-400 font-mono font-bold uppercase tracking-wider">
                  Խաղաքարտ {g4Idx + 1} / {game4ContextItems.length}
                </div>
              </div>

              {/* Context Question Layout */}
              <div className="bg-white border-2 border-slate-200/80 rounded-3xl p-5 sm:p-6 space-y-4 shadow-sm">
                <span className="text-[10px] font-mono px-3 py-1 rounded-full bg-indigo-50 text-indigo-650 border border-indigo-100 font-bold uppercase tracking-wider">
                  ԺԱՄԱՆԱԿՆԵՐԻ ՓՈԽԱԶԴԵՑՈՒԹՅՈՒՆ
                </span>
                
                <div className="space-y-2">
                  <p className="text-xs text-slate-400 font-bold font-mono uppercase tracking-wider">Հայերեն համատեքստ՝</p>
                  <p className="text-sm font-semibold text-slate-700 leading-relaxed italic bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                    "{game4ContextItems[g4Idx].sentenceArm}"
                  </p>
                </div>

                <div className="space-y-2">
                  <p className="text-xs text-slate-400 font-bold font-mono uppercase tracking-wider">Լրացրեք Իսպաներեն բացթողումները՝</p>
                  <p className="text-base font-black text-indigo-650 font-mono py-1">
                    {game4ContextItems[g4Idx].sentenceEspPlaceholder}
                  </p>
                </div>
              </div>

              {/* Options */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {game4ContextItems[g4Idx].options.map((opt, i) => {
                  const isCorrect = opt === game4ContextItems[g4Idx].correctAnswer;
                  const isChosen = g4Selected === opt;

                  let btnStyle = 'border-slate-200 bg-white hover:bg-slate-50 text-slate-700 hover:border-slate-350';
                  if (g4Selected) {
                    if (isCorrect) btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-800 shadow-sm';
                    else if (isChosen) btnStyle = 'border-red-500 bg-red-50 text-red-800 shadow-sm';
                    else btnStyle = 'opacity-40 border-slate-100 bg-slate-50 text-slate-400';
                  }

                  return (
                    <button
                      key={i}
                      disabled={g4Selected !== null}
                      onClick={() => handleGame4Answer(opt)}
                      className={`py-4 px-5 rounded-2xl border-2 text-sm font-mono font-bold transition-all text-left flex items-center justify-between gap-3 cursor-pointer ${btnStyle}`}
                    >
                      <span>{opt}</span>
                      {g4Selected && isCorrect && <CheckCircle size={18} className="text-emerald-500" />}
                      {g4Selected && isChosen && !isCorrect && <XCircle size={18} className="text-red-500" />}
                    </button>
                  );
                })}
              </div>

              {/* Explanatory Context Info */}
              {g4ShowExplanations && (
                <div className="bg-slate-100 border-2 border-slate-200 p-5 rounded-3xl space-y-3">
                  <h4 className="font-extrabold text-indigo-700 text-xs uppercase tracking-wider flex items-center gap-1.5">
                    📖 Քերականական Կանոն
                  </h4>
                  <div className="text-xs text-slate-650 font-medium space-y-2 leading-relaxed">
                    <p><strong className="text-slate-800">Բացատրություն՝</strong> {game4ContextItems[g4Idx].explanationArm}</p>
                  </div>
                  <button
                    onClick={handleGame4Next}
                    className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-sm rounded-2xl flex items-center justify-center gap-1 transition-colors mt-2 cursor-pointer shadow-md shadow-indigo-150"
                  >
                    Շարունակել <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </motion.div>
          )}

          {/* GAME 5: SPRINT TIMED PLAY */}
          {activeTab === 'game5' && (
            <motion.div
              key="game5"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <button 
                  onClick={() => { soundSynth.playTap(); setG5GameActive(false); setActiveTab('hub'); }} 
                  className="text-xs text-slate-550 hover:text-slate-800 flex items-center gap-1.5 px-3.5 py-1.5 bg-white rounded-xl border border-slate-200 shadow-sm"
                >
                  ← Մենյու
                </button>
                <div className="text-right text-xs text-slate-400 font-mono font-bold uppercase tracking-wider">
                  Գերարագ Սպրինտ
                </div>
              </div>

              {!g5GameActive ? (
                <div className="bg-white border-2 border-slate-200/80 rounded-3xl p-6 text-center space-y-4 shadow-sm">
                  <div className="w-16 h-16 bg-rose-50 border border-rose-200 text-rose-600 rounded-full flex items-center justify-center mx-auto shadow-sm">
                    <Timer size={32} />
                  </div>
                  <h3 className="text-xl font-black text-slate-800">40-Վայրկյանանոց Արագության ստուգում</h3>
                  <p className="text-xs text-slate-500 max-w-md mx-auto leading-relaxed font-medium">
                    Հարգելի Գոռ և Գայանե, այս խաղում դրված է հատուկ ժամանակաչափ: Ճիշտ պատասխանները տալիս են <strong className="text-slate-800">+15 միավոր</strong>, իսկ յուրաքանչյուր սխալը խլում է <strong className="text-red-650">3 վայրկյան</strong>: Ո՞վ կկայացնի ռեկորդ!
                  </p>
                  <button
                    onClick={startG5Sprint}
                    className="px-8 py-3.5 bg-rose-600 hover:bg-rose-500 text-white text-sm font-extrabold rounded-2xl shadow-md shadow-rose-200 active:scale-95 transition-all text-center flex items-center justify-center gap-2 mx-auto cursor-pointer"
                  >
                    <Clock size={16} /> Սկսել Սպրինտը!
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Timer & score display */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white p-3 rounded-2xl border-2 border-slate-200/80 text-center shadow-xs">
                      <span className="text-[10px] font-mono font-bold text-slate-400 block tracking-wider">ՄՆԱՑԱԾ ԺԱՄԱՆԱԿ</span>
                      <span className={`text-2xl font-mono font-black ${g5TimeLeft < 10 ? 'text-red-650 animate-pulse' : 'text-rose-600'}`}>
                        {g5TimeLeft} վրկ
                      </span>
                    </div>
                    <div className="bg-white p-3 rounded-2xl border-2 border-slate-200/80 text-center shadow-xs">
                      <span className="text-[10px] font-mono font-bold text-slate-400 block tracking-wider">ԸՆԹԱՑԻԿ ԽԱՂԻ ՄԻԱՎՈՐ</span>
                      <span className="text-2xl font-mono font-black text-emerald-600">
                        {g5Score} մվ
                      </span>
                    </div>
                  </div>

                  {/* Active Question Display */}
                  <div className="relative overflow-hidden bg-white border-2 border-slate-200 rounded-3xl p-6 text-center min-h-[140px] flex flex-col justify-center items-center shadow-sm">
                    
                    {g5Feedback === 'correct' && (
                      <div className="absolute inset-0 bg-emerald-500/10 backdrop-blur-xs flex items-center justify-center text-emerald-700 text-xs font-mono font-bold flex-col gap-1 z-10 transition-all">
                        <CheckCircle size={32} />
                        <span>Հրաշալի է! +15 ՄԻԱՎՈՐ</span>
                      </div>
                    )}
                    {g5Feedback === 'incorrect' && (
                      <div className="absolute inset-0 bg-red-500/10 backdrop-blur-xs flex items-center justify-center text-red-700 text-xs font-mono font-bold flex-col gap-1 z-10 transition-all">
                        <XCircle size={32} />
                        <span>Սխալ! -3 ՎԱՅՐԿՅԱՆ</span>
                      </div>
                    )}

                    <span className="text-[10px] text-rose-600 font-mono font-bold tracking-widest uppercase mb-1">
                      {game5SpeedItems[g5ActiveIdx].tenseLabel} ժամանակաձև
                    </span>
                    <h3 className="text-2xl font-black text-slate-800">{game5SpeedItems[g5ActiveIdx].armContext}</h3>
                    <p className="text-xs text-slate-500 font-mono mt-1 font-bold">Բայը՝ {game5SpeedItems[g5ActiveIdx].espVerb}</p>
                    {g5Streak >= 3 && (
                      <span className="mt-2 text-[10px] font-bold text-amber-600 font-mono uppercase tracking-widest bg-amber-50 border border-amber-200 px-2 py-0.5 rounded">
                        🔥 {g5Streak} Սերիական Լավ շարք!
                      </span>
                    )}
                  </div>

                  {/* Options match buttons */}
                  <div className="grid grid-cols-2 gap-3 pb-4">
                    {g5Options.map((opt, key) => (
                      <button
                        key={key}
                        disabled={g5Feedback !== null}
                        onClick={() => handleG5Answer(opt)}
                        className="py-4 px-3 bg-white border-2 border-slate-200 hover:border-slate-350 active:scale-95 text-base font-black font-mono text-slate-700 rounded-2xl text-center shadow-xs transition-all cursor-pointer"
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          )}
           {/* GAME 6: ERROR CATCHER PLAY */}
          {activeTab === 'game6' && (
            <motion.div
              key="game6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <button 
                  onClick={() => { soundSynth.playTap(); setActiveTab('hub'); }} 
                  className="text-xs text-slate-550 hover:text-slate-800 flex items-center gap-1.5 px-3.5 py-1.5 bg-white rounded-xl border border-slate-200 shadow-sm"
                >
                  ← Մենյու
                </button>
                <div className="text-right text-xs text-slate-400 font-mono font-bold uppercase tracking-wider">
                  Մակարդակ {g6Idx + 1} / {game6ErrorSentences.length}
                </div>
              </div>

              {/* Error Scenario Bubble */}
              <div className="bg-white border-2 border-slate-200/80 rounded-3xl p-5 sm:p-6 space-y-4 shadow-sm">
                <span className="text-[10px] font-mono font-bold text-cyan-700 uppercase bg-cyan-50 border border-cyan-150 px-3 py-1 rounded-full">
                  ԳՏԵՔ ԵՎ ՈՒՂԳԵՔ ՍԽԱԼԸ
                </span>

                <div className="space-y-1.5">
                  <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wide">Իսպաներեն թերի նախադասություն՝</span>
                  <div className="bg-red-50 p-4 rounded-xl border-2 border-red-200 text-red-700 font-mono font-black text-lg flex items-center justify-between">
                    <span>{game6ErrorSentences[g6Idx].incorrectSpanish}</span>
                  </div>
                </div>

                <div className="space-y-0.5 font-mono text-xs">
                  <span className="text-slate-400 font-bold uppercase">Հայերեն իմաստը՝</span>
                  <p className="text-slate-700 italic font-medium">"{game6ErrorSentences[g6Idx].armenianMeaning}"</p>
                </div>
              </div>

              {/* Selection list */}
              <div className="grid grid-cols-1 gap-3">
                {game6ErrorSentences[g6Idx].options.map((opt, i) => {
                  const isCorrect = opt === game6ErrorSentences[g6Idx].correctSpanish;
                  const isChosen = g6Selected === opt;

                  let btnStyle = 'border-slate-200 bg-white hover:bg-slate-50 text-slate-705 hover:border-slate-350';
                  if (g6Selected) {
                    if (isCorrect) btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-800 shadow-sm';
                    else if (isChosen) btnStyle = 'border-red-500 bg-red-50 text-red-800 shadow-sm';
                    else btnStyle = 'opacity-40 border-slate-100 bg-slate-50 text-slate-400';
                  }

                  return (
                    <button
                      key={i}
                      disabled={g6Selected !== null}
                      onClick={() => handleGame6Answer(opt)}
                      className={`p-4 rounded-2xl border-2 font-mono font-bold text-sm tracking-tight transition-all text-left flex items-center justify-between gap-3 cursor-pointer ${btnStyle}`}
                    >
                      <span>{opt}</span>
                      {g6Selected && isCorrect && <CheckCircle size={18} className="text-emerald-500" />}
                      {g6Selected && isChosen && !isCorrect && <XCircle size={18} className="text-red-500" />}
                    </button>
                  );
                })}
              </div>

              {/* Grammatic Explanations */}
              {g6ShowExplanation && (
                <div className="bg-slate-100 border-2 border-slate-200 p-5 rounded-3xl space-y-3">
                  <h4 className="font-extrabold text-cyan-800 text-xs uppercase tracking-wider flex items-center gap-1.5">
                    🔎 Մանրամասն Վերլուծություն՝
                  </h4>
                  <div className="text-xs text-slate-650 font-medium space-y-2 leading-relaxed font-sans">
                    <p><strong className="text-slate-800 font-mono">Բացատրություն՝</strong> {game6ErrorSentences[g6Idx].explanationArm}</p>
                  </div>
                  
                  <div className="flex justify-start">
                    <button
                      onClick={() => speakText(game6ErrorSentences[g6Idx].correctSpanish)}
                      className="flex items-center gap-1.5 text-xs text-slate-600 bg-white hover:bg-slate-50 px-3 py-1.5 rounded-xl border border-slate-200 font-bold cursor-pointer shadow-xs font-mono"
                    >
                      <Volume2 size={12} /> Լսել ճիշտ արտասանությունը
                    </button>
                  </div>

                  <button
                    onClick={handleGame6Next}
                    className="w-full py-3.5 bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-black text-sm rounded-2xl flex items-center justify-center gap-1 transition-colors mt-2 cursor-pointer shadow-md shadow-cyan-150"
                  >
                    Հաստատել և շարունակել <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </motion.div>
          )}
          {activeTab === 'audioQuiz' && (
            <motion.div
              key="audioQuiz"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="space-y-6"
            >
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <button 
                  onClick={() => { soundSynth.playTap(); LearnSpanishSpeech.stop(); setActiveTab('hub'); }} 
                  className="text-xs text-slate-550 hover:text-slate-800 flex items-center gap-1.5 px-3.5 py-1.5 bg-white rounded-xl border border-slate-200 shadow-sm"
                >
                  ← Մենյու
                </button>
                <div className="text-right text-xs text-slate-400 font-mono font-bold uppercase tracking-wider">
                  Աուդիո թեստ {aqIdx + 1} / {audioQuizQuestions.length}
                </div>
              </div>

              {/* Progress bar */}
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden border border-slate-200 shadow-inner">
                <div 
                  className="bg-indigo-600 h-full transition-all duration-300" 
                  style={{ width: `${((aqIdx + 1) / audioQuizQuestions.length) * 100}%` }}
                />
              </div>

              {/* Audio controller layout card */}
              <div className="bg-white border-2 border-slate-200 rounded-3xl p-6 text-center space-y-5 shadow-sm">
                <span className="text-[10px] bg-indigo-55 border border-indigo-100 text-indigo-700 px-3 py-1 rounded-full font-mono uppercase tracking-wider font-bold">
                  ԻՍՊԱՆԵՐԵՆ ՆԵՐԿԱ ԺԱՄԱՆԱԿ (PRESENTE)
                </span>

                <div className="flex flex-col items-center justify-center gap-4 py-2">
                  <button
                    onClick={playVoiceCurrent}
                    className={`w-20 h-20 rounded-full flex items-center justify-center text-white active:scale-95 transition-all shadow-md cursor-pointer ${
                      isSpeaking 
                        ? 'bg-linear-to-tr from-amber-500 to-indigo-600 animate-pulse ring-4 ring-indigo-300' 
                        : 'bg-linear-to-tr from-indigo-600 to-indigo-800 hover:from-indigo-500'
                    }`}
                  >
                    <Volume2 size={36} fill={isSpeaking ? "currentColor" : "none"} />
                  </button>
                  <p className="text-xs text-slate-400 font-bold font-mono">
                    {isSpeaking ? 'Խոսվում է իսպաներենով...' : 'Սեղմեք կոճակը նախադասությունը լսելու համար'}
                  </p>
                </div>

                {/* Speed selector controls */}
                <div className="flex items-center justify-center gap-2 max-w-xs mx-auto text-xs bg-slate-150 p-1 rounded-2xl border border-slate-200 shadow-xs">
                  <span className="text-slate-500 pl-2 font-bold font-mono">Արագություն՝</span>
                  {[
                    { val: 0.75, label: '0.75x' },
                    { val: 1.0, label: '1.0x' },
                    { val: 1.25, label: '1.25x' }
                  ].map(sp => (
                    <button
                      key={sp.val}
                      onClick={() => { soundSynth.playTap(); setPlaybackSpeed(sp.val); }}
                      className={`px-3 py-1.5 rounded-xl font-black transition-all cursor-pointer ${
                        playbackSpeed === sp.val 
                          ? 'bg-indigo-600 text-white shadow-xs' 
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      {sp.label}
                    </button>
                  ))}
                </div>

                {/* Failsafe helper for users without browser SpeechSynthesis */}
                <div className="pt-2 border-t border-slate-100">
                  <details className="text-xs bg-slate-50 border border-slate-250/90 rounded-2xl p-3 max-w-sm mx-auto text-slate-500 cursor-pointer">
                    <summary className="font-mono text-[11px] text-slate-500 hover:text-slate-800 select-none font-bold">
                      ⚠️ Ձայնը չի՞ լսվում: Բացել տեքստային տողը
                    </summary>
                    <div className="pt-2 text-slate-600 font-mono mt-1 border-t border-slate-200 leading-normal">
                      <p className="font-extrabold text-indigo-750 text-xs">{audioQuizQuestions[aqIdx].spanishSentence}</p>
                      <p className="text-[10px] text-slate-400 mt-1">Հայերեն թարգմանություն՝ {audioQuizQuestions[aqIdx].armenianTranslation}</p>
                    </div>
                  </details>
                </div>
              </div>

              {/* Target Question text */}
              <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-1 shadow-xs">
                <span className="text-[10px] text-slate-400 font-mono block font-bold">ՀԱՐՑ ԸՍՏ ԼՍՎԱԾԻ</span>
                <p className="text-sm font-black text-slate-800">{audioQuizQuestions[aqIdx].questionArm}</p>
              </div>

              {/* Interactive MC choices */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {audioQuizQuestions[aqIdx].options.map((option, index) => {
                  const isCorrect = option === audioQuizQuestions[aqIdx].correctAnswer;
                  const isChosen = aqSelectedAnswer === option;

                  let optClass = 'border-slate-200 bg-white hover:bg-slate-50 text-slate-705 hover:border-slate-350';
                  if (aqSelectedAnswer) {
                    if (isCorrect) optClass = 'border-emerald-500 bg-emerald-50 text-emerald-800 shadow-sm';
                    else if (isChosen) optClass = 'border-red-500 bg-red-50 text-red-800 shadow-sm';
                    else optClass = 'opacity-40 border-slate-100 bg-slate-50 text-slate-400';
                  }

                  return (
                    <button
                      key={index}
                      disabled={aqSelectedAnswer !== null}
                      onClick={() => handleAudioAnswer(option)}
                      className={`p-4 rounded-xl border-2 text-xs font-mono font-bold transition-all text-left flex items-center justify-between gap-3 cursor-pointer ${optClass}`}
                    >
                      <span>{option}</span>
                      {aqSelectedAnswer && isCorrect && <CheckCircle size={16} className="text-emerald-500 shrink-0" />}
                      {aqSelectedAnswer && isChosen && !isCorrect && <XCircle size={16} className="text-red-500 shrink-0" />}
                    </button>
                  );
                })}
              </div>

              {/* Explanatory notes */}
              {aqShowExplanation && (
                <div className="bg-slate-100 border-2 border-slate-200 p-5 rounded-3xl space-y-3">
                  <h4 className="font-bold text-indigo-700 text-xs uppercase tracking-wider flex items-center gap-1.5">
                    📖 Բացատրություն և Կանոն
                  </h4>
                  <div className="text-xs text-slate-650 font-medium leading-relaxed space-y-1.5 font-sans">
                    <p><strong className="text-slate-800 font-mono">Իսպաներեն թարգմանություն՝</strong> "{audioQuizQuestions[aqIdx].spanishSentence}"</p>
                    <p><strong className="text-slate-800 font-mono">Հայերեն թարգմանություն՝</strong> "{audioQuizQuestions[aqIdx].armenianTranslation}"</p>
                    <p className="text-amber-700 text-[11px] pt-1 font-semibold">{audioQuizQuestions[aqIdx].explanation}</p>
                  </div>
                  <button
                    onClick={handleAudioNext}
                    className="w-full py-3.5 bg-indigo-600 hover:bg-indigo-500 text-white font-extrabold text-sm rounded-2xl flex items-center justify-center gap-1.5 transition-colors mt-2 cursor-pointer shadow-md shadow-indigo-150"
                  >
                    Հաջորդ ձայնագրությունը <ChevronRight size={16} />
                  </button>
                </div>
              )}
            </motion.div>
          )}

        </AnimatePresence>

      </main>

      {/* Decorative localized tag */}
      <footer className="w-full max-w-4xl mx-auto text-center py-4 border-t border-slate-200 mt-auto text-[10px] text-slate-400 font-mono uppercase tracking-wider px-4 flex justify-between items-center font-bold">
        <span>Իսպաներենի սիրահարներ՝ Գոռ և Գայանե</span>
        <span>© 2026 Spanish Quest</span>
      </footer>
    </div>
  );
}
