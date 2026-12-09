import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import deckData from './data/deckData.json';
import { SlideStage } from './components/SlideStage.jsx';
import { TopicModal } from './components/TopicModal.jsx';
import { PodcastBar } from './components/PodcastBar.jsx';
import { LoadingScreen } from './components/LoadingScreen.jsx';
import { HrUnlockModal } from './components/HrUnlockModal.jsx';
import { OracleSqlStudio } from './components/OracleSqlStudio.jsx';
import { SQL_CHAPTERS } from './data/sqlChaptersData.js';
import { unlockHrPayload } from './utils/hrVault.js';
import {
  getBestNaturalVoice,
  getRankedEnglishVoices,
  isSpeechSupported,
  speakQuestionSlide,
  stopSpeaking
} from './utils/naturalVoice.js';

const HR_SESSION_KEY = 'washi_hr_vault_session';
const SQL_PROGRESS_KEY = 'washi_sql_mastered_chapters_v1';

function loadSqlMastered() {
  try {
    const raw = window.localStorage.getItem(SQL_PROGRESS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function restoreHrFromSession(hrVault) {
  if (!hrVault?.authHash) return null;
  try {
    const raw = window.sessionStorage.getItem(HR_SESSION_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (parsed?.authHash !== hrVault.authHash || !Array.isArray(parsed?.questions)) return null;
    return parsed.questions;
  } catch {
    return null;
  }
}

export default function App() {
  const { topics: publicTopics, questions: publicQuestions, hrVault } = deckData;
  const initParams = new URLSearchParams(window.location.search);
  const initMode = initParams.get('mode') === 'sql' ? 'sql' : 'interview';
  const initChapter = initParams.get('chapter') || '00';
  const initTopic = initParams.get('topic') || 'all';
  const initQ = Number(initParams.get('q') || 0);

  const [activeMode, setActiveMode] = useState(initMode);
  const [selectedSqlChapter, setSelectedSqlChapter] = useState(() =>
    SQL_CHAPTERS.some((c) => c.id === initChapter) ? initChapter : '00'
  );
  const [sqlSchemaOpen, setSqlSchemaOpen] = useState(false);
  const [sqlMasteredIds, setSqlMasteredIds] = useState(loadSqlMastered);
  const [hrQuestions, setHrQuestions] = useState(() => restoreHrFromSession(hrVault));
  const [hrUnlockOpen, setHrUnlockOpen] = useState(
    () => initMode === 'interview' && initTopic === '01' && !restoreHrFromSession(hrVault)
  );

  const topics = useMemo(
    () => (hrQuestions && hrVault?.topic ? [hrVault.topic, ...publicTopics] : publicTopics),
    [hrQuestions, hrVault, publicTopics]
  );

  const questions = useMemo(
    () => (hrQuestions ? [...hrQuestions, ...publicQuestions] : publicQuestions),
    [hrQuestions, publicQuestions]
  );

  const [selectedTopic, setSelectedTopic] = useState(() => {
    const restored = restoreHrFromSession(hrVault);
    if (initTopic === '01' && restored) return '01';
    return initTopic === 'all' || publicTopics.some((t) => t.id === initTopic) ? initTopic : 'all';
  });
  const [currentIdx, setCurrentIdx] = useState(() => {
    if (!initQ) return 0;
    const restored = restoreHrFromSession(hrVault);
    const poolBase = restored ? [...restored, ...publicQuestions] : publicQuestions;
    const pool = initTopic === 'all' ? poolBase : poolBase.filter((q) => q.topicId === initTopic);
    const found = pool.findIndex((q) => q.num === initQ);
    return found >= 0 ? found : 0;
  });
  const [animSeed, setAnimSeed] = useState(1);
  const [modalOpen, setModalOpen] = useState(false);
  const [showLoader, setShowLoader] = useState(() => initParams.get('skipLoader') !== '1');

  // Unified Voice & Podcast State
  const [voices, setVoices] = useState([]);
  const [selectedVoice, setSelectedVoice] = useState('');
  const [playbackRate, setPlaybackRate] = useState(0.9);
  const [voiceVibe, setVoiceVibe] = useState('soothing');
  const [includeExample, setIncludeExample] = useState(true);
  const [autoAdvanceTopic, setAutoAdvanceTopic] = useState(true);
  const [sleepMinutesLeft, setSleepMinutesLeft] = useState(null);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [speakingPart, setSpeakingPart] = useState(null);
  const [podcastActive, setPodcastActive] = useState(initParams.get('podcast') === '1');
  const [podcastPaused, setPodcastPaused] = useState(initParams.get('podcast') === '1');
  const [podcastPlayTrigger, setPodcastPlayTrigger] = useState(0);

  const stageShellRef = useRef(null);
  const touchStartRef = useRef(null);
  const topicStripRef = useRef(null);
  const resumeSentenceIdxRef = useRef(0);
  const autoAdvanceTimerRef = useRef(null);
  const chimeNextPlayRef = useRef(false);

  const visibleSlides = useMemo(() => {
    if (selectedTopic === 'all') return questions;
    return questions.filter((q) => q.topicId === selectedTopic);
  }, [questions, selectedTopic]);

  const safeIdx = Math.min(currentIdx, Math.max(0, visibleSlides.length - 1));
  const currentQuestion = visibleSlides[safeIdx];
  const topicInfo = topics.find((t) => t.id === currentQuestion?.topicId) || topics[0];

  const nextTopicObj = useMemo(() => {
    if (selectedTopic === 'all') return null;
    const tPos = topics.findIndex((t) => t.id === selectedTopic);
    return tPos >= 0 && tPos < topics.length - 1 ? topics[tPos + 1] : null;
  }, [selectedTopic, topics]);

  const activePitch = voiceVibe === 'balanced' ? 1.0 : voiceVibe === 'crisp' ? 1.05 : 0.96;

  const clearSpeechTimers = useCallback(() => {
    if (autoAdvanceTimerRef.current) {
      clearTimeout(autoAdvanceTimerRef.current);
      autoAdvanceTimerRef.current = null;
    }
    stopSpeaking();
  }, []);

  // Load soothing English voices & rank defaults
  useEffect(() => {
    if (!isSpeechSupported()) return;
    function refreshVoices() {
      const ranked = getRankedEnglishVoices();
      setVoices(ranked);
      if (ranked.length > 0) {
        setSelectedVoice((prev) => prev || getBestNaturalVoice()?.name || ranked[0].name);
      }
    }
    refreshVoices();
    window.speechSynthesis.addEventListener?.('voiceschanged', refreshVoices);
    return () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', refreshVoices);
      clearSpeechTimers();
    };
  }, [clearSpeechTimers]);

  // Podcast continuous playback loop synced cleanly with slide / section changes
  useEffect(() => {
    if (!podcastActive || podcastPaused || !currentQuestion) return;

    const shouldChime = chimeNextPlayRef.current;
    chimeNextPlayRef.current = false;

    const started = speakQuestionSlide(currentQuestion, {
      startIdx: resumeSentenceIdxRef.current,
      voiceName: selectedVoice,
      rate: playbackRate,
      pitch: activePitch,
      includeExample,
      chimeStart: shouldChime,
      onIndexChange: (sIdx) => {
        resumeSentenceIdxRef.current = sIdx;
      },
      onPartChange: (part) => setSpeakingPart(part),
      onEnd: () => {
        setIsSpeaking(false);
        setSpeakingPart(null);
        resumeSentenceIdxRef.current = 0;

        if (safeIdx < visibleSlides.length - 1) {
          autoAdvanceTimerRef.current = setTimeout(() => {
            chimeNextPlayRef.current = true;
            setCurrentIdx((idx) => Math.min(idx + 1, visibleSlides.length - 1));
            setAnimSeed((s) => s + 1);
            setPodcastPlayTrigger((t) => t + 1);
          }, 950);
        } else if (autoAdvanceTopic && nextTopicObj) {
          autoAdvanceTimerRef.current = setTimeout(() => {
            chimeNextPlayRef.current = true;
            setSelectedTopic(nextTopicObj.id);
            setCurrentIdx(0);
            setAnimSeed((s) => s + 1);
            setPodcastPlayTrigger((t) => t + 1);
          }, 1150);
        } else {
          setPodcastPaused(true);
        }
      }
    });

    if (started) setIsSpeaking(true);

    return () => {
      clearSpeechTimers();
    };
  }, [
    podcastActive,
    podcastPaused,
    podcastPlayTrigger,
    currentQuestion,
    safeIdx,
    visibleSlides.length,
    selectedVoice,
    playbackRate,
    activePitch,
    includeExample,
    autoAdvanceTopic,
    nextTopicObj,
    clearSpeechTimers
  ]);

  // Sleep timer countdown when Podcast is active and playing
  useEffect(() => {
    if (!podcastActive || podcastPaused || !sleepMinutesLeft) return;
    const id = setInterval(() => {
      setSleepMinutesLeft((mins) => {
        if (!mins || mins <= 1) {
          clearSpeechTimers();
          setPodcastPaused(true);
          setIsSpeaking(false);
          setSpeakingPart(null);
          return null;
        }
        return mins - 1;
      });
    }, 60000);
    return () => clearInterval(id);
  }, [podcastActive, podcastPaused, sleepMinutesLeft, clearSpeechTimers]);

  const replay = useCallback(() => {
    setAnimSeed((s) => s + 1);
  }, []);

  // Switching topic resets cleanly to Question #1 of that section (and restarts Podcast from #1 if active!)
  const handleSelectTopic = useCallback(
    (topicId) => {
      if (topicId === '01' && !hrQuestions) {
        setHrUnlockOpen(true);
        return;
      }
      clearSpeechTimers();
      resumeSentenceIdxRef.current = 0;
      setSelectedTopic(topicId);
      setCurrentIdx(0);
      setAnimSeed((s) => s + 1);

      if (podcastActive) {
        chimeNextPlayRef.current = true;
        setPodcastPaused(false);
        setPodcastPlayTrigger((t) => t + 1);
      } else {
        setIsSpeaking(false);
        setSpeakingPart(null);
      }
    },
    [clearSpeechTimers, podcastActive, hrQuestions]
  );

  const handleAttemptUnlockHr = useCallback(
    (u, p) => {
      if (!hrVault) return false;
      const unlocked = unlockHrPayload(hrVault.encryptedBlob, hrVault.authHash, u, p);
      if (!unlocked) return false;
      try {
        window.sessionStorage.setItem(
          HR_SESSION_KEY,
          JSON.stringify({ authHash: hrVault.authHash, questions: unlocked })
        );
      } catch {
        // Ignore private storage quota restrictions
      }
      clearSpeechTimers();
      resumeSentenceIdxRef.current = 0;
      setHrQuestions(unlocked);
      setHrUnlockOpen(false);
      setSelectedTopic('01');
      setCurrentIdx(0);
      setAnimSeed((s) => s + 1);
      if (podcastActive) {
        chimeNextPlayRef.current = true;
        setPodcastPaused(false);
        setPodcastPlayTrigger((t) => t + 1);
      } else {
        setIsSpeaking(false);
        setSpeakingPart(null);
      }
      return true;
    },
    [hrVault, clearSpeechTimers, podcastActive]
  );

  const handleLockHr = useCallback(() => {
    try {
      window.sessionStorage.removeItem(HR_SESSION_KEY);
    } catch {
      // Ignore storage error
    }
    clearSpeechTimers();
    resumeSentenceIdxRef.current = 0;
    setHrQuestions(null);
    setIsSpeaking(false);
    setSpeakingPart(null);
    if (podcastActive) setPodcastPaused(true);
    if (selectedTopic === '01') {
      setSelectedTopic('all');
      setCurrentIdx(0);
    }
  }, [clearSpeechTimers, podcastActive, selectedTopic]);

  const goPrev = useCallback(() => {
    clearSpeechTimers();
    resumeSentenceIdxRef.current = 0;
    setCurrentIdx((idx) => (idx > 0 ? idx - 1 : idx));
    setAnimSeed((s) => s + 1);

    if (podcastActive) {
      chimeNextPlayRef.current = true;
      setPodcastPaused(false);
      setPodcastPlayTrigger((t) => t + 1);
    } else {
      setIsSpeaking(false);
      setSpeakingPart(null);
    }
  }, [clearSpeechTimers, podcastActive]);

  const goNext = useCallback(() => {
    clearSpeechTimers();
    resumeSentenceIdxRef.current = 0;
    setCurrentIdx((idx) => (idx < visibleSlides.length - 1 ? idx + 1 : idx));
    setAnimSeed((s) => s + 1);

    if (podcastActive) {
      chimeNextPlayRef.current = true;
      setPodcastPaused(false);
      setPodcastPlayTrigger((t) => t + 1);
    } else {
      setIsSpeaking(false);
      setSpeakingPart(null);
    }
  }, [visibleSlides.length, clearSpeechTimers, podcastActive]);

  const jumpToQuestionNumber = useCallback(
    (num) => {
      clearSpeechTimers();
      resumeSentenceIdxRef.current = 0;
      const idxInCurrent = visibleSlides.findIndex((q) => q.num === num);
      if (idxInCurrent >= 0) {
        setCurrentIdx(idxInCurrent);
      } else {
        setSelectedTopic('all');
        const allIdx = questions.findIndex((q) => q.num === num);
        setCurrentIdx(allIdx >= 0 ? allIdx : 0);
      }
      setAnimSeed((s) => s + 1);

      if (podcastActive) {
        chimeNextPlayRef.current = true;
        setPodcastPaused(false);
        setPodcastPlayTrigger((t) => t + 1);
      } else {
        setIsSpeaking(false);
        setSpeakingPart(null);
      }
    },
    [visibleSlides, questions, clearSpeechTimers, podcastActive]
  );

  // Header Podcast toggle button
  const togglePodcastMode = useCallback(() => {
    if (podcastActive) {
      clearSpeechTimers();
      resumeSentenceIdxRef.current = 0;
      setPodcastActive(false);
      setPodcastPaused(false);
      setIsSpeaking(false);
      setSpeakingPart(null);
    } else {
      clearSpeechTimers();
      resumeSentenceIdxRef.current = 0;
      chimeNextPlayRef.current = true;
      setPodcastActive(true);
      setPodcastPaused(false);
      setPodcastPlayTrigger((t) => t + 1);
    }
  }, [podcastActive, clearSpeechTimers]);

  const handlePodcastPausePlay = useCallback(() => {
    if (!podcastActive) return;
    if (podcastPaused) {
      setPodcastPaused(false);
      setPodcastPlayTrigger((t) => t + 1);
    } else {
      clearSpeechTimers();
      setPodcastPaused(true);
      setIsSpeaking(false);
      setSpeakingPart(null);
    }
  }, [podcastActive, podcastPaused, clearSpeechTimers]);

  // Single-slide "Listen" button inside SlideStage
  const handleToggleSingleListen = useCallback(() => {
    if (podcastActive) {
      handlePodcastPausePlay();
      return;
    }
    if (isSpeaking) {
      clearSpeechTimers();
      setIsSpeaking(false);
      setSpeakingPart(null);
      return;
    }
    const ok = speakQuestionSlide(currentQuestion, {
      startIdx: 0,
      voiceName: selectedVoice,
      rate: playbackRate,
      pitch: activePitch,
      includeExample: true,
      onIndexChange: (sIdx) => {
        resumeSentenceIdxRef.current = sIdx;
      },
      onPartChange: (part) => setSpeakingPart(part),
      onEnd: () => {
        setIsSpeaking(false);
        setSpeakingPart(null);
        resumeSentenceIdxRef.current = 0;
      }
    });
    if (ok) {
      resumeSentenceIdxRef.current = 0;
      setIsSpeaking(true);
    }
  }, [podcastActive, handlePodcastPausePlay, isSpeaking, clearSpeechTimers, currentQuestion, selectedVoice, playbackRate, activePitch]);

  const restartSingleListenWith = useCallback(
    (voiceOverride, rateOverride) => {
      clearSpeechTimers();
      const ok = speakQuestionSlide(currentQuestion, {
        startIdx: resumeSentenceIdxRef.current,
        voiceName: voiceOverride ?? selectedVoice,
        rate: rateOverride ?? playbackRate,
        pitch: activePitch,
        includeExample: true,
        onIndexChange: (sIdx) => {
          resumeSentenceIdxRef.current = sIdx;
        },
        onPartChange: (part) => setSpeakingPart(part),
        onEnd: () => {
          setIsSpeaking(false);
          setSpeakingPart(null);
          resumeSentenceIdxRef.current = 0;
        }
      });
      if (ok) setIsSpeaking(true);
    },
    [clearSpeechTimers, currentQuestion, selectedVoice, playbackRate, activePitch]
  );

  const handleChangeRate = useCallback(
    (nextRate) => {
      setPlaybackRate(nextRate);
      if (podcastActive && !podcastPaused) {
        clearSpeechTimers();
        setPodcastPlayTrigger((t) => t + 1);
      } else if (!podcastActive && isSpeaking) {
        restartSingleListenWith(undefined, nextRate);
      }
    },
    [podcastActive, podcastPaused, isSpeaking, clearSpeechTimers, restartSingleListenWith]
  );

  const handleSelectVoice = useCallback(
    (name) => {
      setSelectedVoice(name);
      if (podcastActive && !podcastPaused) {
        clearSpeechTimers();
        setPodcastPlayTrigger((t) => t + 1);
      } else if (!podcastActive && isSpeaking) {
        restartSingleListenWith(name, undefined);
      }
    },
    [podcastActive, podcastPaused, isSpeaking, clearSpeechTimers, restartSingleListenWith]
  );

  const handleChangeVibe = useCallback(
    (vibeId) => {
      setVoiceVibe(vibeId);
      if (podcastActive && !podcastPaused) {
        clearSpeechTimers();
        setPodcastPlayTrigger((t) => t + 1);
      }
    },
    [podcastActive, podcastPaused, clearSpeechTimers]
  );

  const handleToggleExample = useCallback(() => {
    setIncludeExample((v) => !v);
    if (podcastActive && !podcastPaused) {
      resumeSentenceIdxRef.current = 0;
      clearSpeechTimers();
      setPodcastPlayTrigger((t) => t + 1);
    }
  }, [podcastActive, podcastPaused, clearSpeechTimers]);

  const handleToggleAutoTopic = useCallback(() => {
    setAutoAdvanceTopic((v) => !v);
  }, []);

  const handleSetSleepTimer = useCallback((mins) => {
    setSleepMinutesLeft(mins > 0 ? mins : null);
  }, []);

  const sqlChapterIdx = Math.max(
    0,
    SQL_CHAPTERS.findIndex((c) => c.id === selectedSqlChapter)
  );
  const activeSqlChapter = SQL_CHAPTERS[sqlChapterIdx] || SQL_CHAPTERS[0];

  const handleToggleSqlMastered = useCallback((id) => {
    setSqlMasteredIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        window.localStorage.setItem(SQL_PROGRESS_KEY, JSON.stringify(next));
      } catch {
        // Ignore storage restrictions
      }
      return next;
    });
  }, []);

  const goPrevSqlChapter = useCallback(() => {
    setSelectedSqlChapter(SQL_CHAPTERS[Math.max(0, sqlChapterIdx - 1)].id);
  }, [sqlChapterIdx]);

  const goNextSqlChapter = useCallback(() => {
    setSelectedSqlChapter(SQL_CHAPTERS[Math.min(SQL_CHAPTERS.length - 1, sqlChapterIdx + 1)].id);
  }, [sqlChapterIdx]);

  const handleToggleFullscreenOrSwitch = useCallback(
    (nextMode) => {
      if (nextMode === activeMode) return;
      clearSpeechTimers();
      resumeSentenceIdxRef.current = 0;
      setIsSpeaking(false);
      setSpeakingPart(null);
      if (podcastActive) setPodcastPaused(true);
      setActiveMode(nextMode);
    },
    [activeMode, clearSpeechTimers, podcastActive]
  );

  const toggleFullscreen = useCallback(() => {
    const el = stageShellRef.current;
    if (!el) return;
    if (!document.fullscreenElement) {
      el.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  }, []);

  useEffect(() => {
    const activePill = topicStripRef.current?.querySelector('.topic-pill.active');
    if (activePill && typeof activePill.scrollIntoView === 'function') {
      activePill.scrollIntoView({ inline: 'center', block: 'nearest' });
    }
  }, [selectedTopic]);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    p.set('mode', activeMode);
    if (activeMode === 'sql') {
      p.set('chapter', selectedSqlChapter);
      p.delete('topic');
      p.delete('q');
    } else if (currentQuestion) {
      p.set('topic', selectedTopic);
      p.set('q', String(currentQuestion.num));
      p.delete('chapter');
    }
    window.history.replaceState(null, '', `?${p.toString()}`);
  }, [activeMode, selectedSqlChapter, selectedTopic, currentQuestion]);

  useEffect(() => {
    function onKey(e) {
      if (hrUnlockOpen) return;
      if (modalOpen) {
        if (e.key === 'Escape') setModalOpen(false);
        return;
      }
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
      if (activeMode === 'sql') {
        if (e.key === 'ArrowRight' || e.key === 'PageDown') {
          e.preventDefault();
          goNextSqlChapter();
        } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
          e.preventDefault();
          goPrevSqlChapter();
        }
        return;
      }
      if (e.key === 'ArrowRight' || e.key === 'PageDown') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goPrev();
      } else if (e.key === 'r' || e.key === 'R') {
        replay();
      } else if (e.key === '/') {
        e.preventDefault();
        setModalOpen(true);
      }
    }
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeMode, goNext, goPrev, goNextSqlChapter, goPrevSqlChapter, replay, modalOpen, hrUnlockOpen]);

  const handleTouchStart = useCallback((e) => {
    if (e.target.closest('.sumi-term-code, .topic-strip')) {
      touchStartRef.current = null;
      return;
    }
    const t = e.touches?.[0];
    if (t) touchStartRef.current = { x: t.clientX, y: t.clientY };
  }, []);

  const handleTouchEnd = useCallback(
    (e) => {
      const start = touchStartRef.current;
      touchStartRef.current = null;
      if (!start) return;
      const t = e.changedTouches?.[0];
      if (!t) return;
      const dx = t.clientX - start.x;
      const dy = t.clientY - start.y;
      if (Math.abs(dx) >= 58 && Math.abs(dy) < 48) {
        if (dx < 0) goNext();
        else goPrev();
      }
    },
    [goNext, goPrev]
  );

  const progressPct = visibleSlides.length > 0 ? ((safeIdx + 1) / visibleSlides.length) * 100 : 0;

  return (
    <>
      {showLoader && <LoadingScreen onComplete={() => setShowLoader(false)} />}
      <div ref={stageShellRef} className={`app-shell ${podcastActive ? 'has-podcast' : ''}`}>
      {/* Top Studio Ribbon */}
      <header className="top-bar">
        <div className="brand-wrap">
          <div className="brand-seal" title="Washi Deck">
            {activeMode === 'sql' ? '鍵' : '問'}
          </div>
          <div className="brand-text">
            <div className="brand-title">Data Analytics Interview · Washi Slide Deck</div>
            <div className="brand-sub">
              <strong>Made by Girish Sabale</strong> ·{' '}
              {activeMode === 'sql'
                ? 'Oracle SQL 4-Table Lab (12 Chapters · 00–12)'
                : selectedTopic === 'all'
                  ? `All Topics (${questions.length} Questions)`
                  : `${topicInfo?.id} ${topicInfo?.fullTitle} (${visibleSlides.length} Questions)`}
            </div>
          </div>
        </div>

        {/* One Button for Technical Interview (11 Sections) + Dedicated 12-Chapter SQL Lab Button */}
        <div className="studio-mode-switch" role="tablist" aria-label="Study Mode">
          <button
            type="button"
            role="tab"
            aria-selected={activeMode === 'interview'}
            className={`mode-switch-btn ${activeMode === 'interview' ? 'active' : ''}`}
            onClick={() => handleToggleFullscreenOrSwitch('interview')}
          >
            <span>📚 Technical Interview</span>
            <span className="mode-pill-tag">{topics.length + (!hrQuestions && hrVault?.topic ? 1 : 0)}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeMode === 'sql'}
            className={`mode-switch-btn is-sql ${activeMode === 'sql' ? 'active' : ''}`}
            onClick={() => handleToggleFullscreenOrSwitch('sql')}
          >
            <span>🗄️ SQL · 12 Chapters</span>
            <span className="mode-pill-tag">Lab</span>
          </button>
        </div>

        <div className="header-actions">
          {activeMode === 'interview' ? (
            <>
              <button type="button" className="w-btn" onClick={() => setModalOpen(true)}>
                ☰ Browse <span className="hide-xs">/ Search</span> ({questions.length})
              </button>

              {hrQuestions && (
                <button
                  type="button"
                  className="w-btn"
                  onClick={handleLockHr}
                  title="Re-lock private HR Round answers"
                >
                  🔒 Lock HR
                </button>
              )}

              {isSpeechSupported() && (
                <button
                  type="button"
                  className={`w-btn podcast-toggle-btn ${podcastActive ? 'active' : ''}`}
                  onClick={togglePodcastMode}
                  title="Read all questions in this section sequentially like a soothing podcast"
                >
                  🎙 {podcastActive ? 'Podcast On' : 'Podcast'}
                </button>
              )}

              <button type="button" className="w-btn w-btn-vermilion" onClick={replay} title="Shortcut: R">
                ↻ Replay
              </button>
              <button type="button" className="w-btn fullscreen-btn" onClick={toggleFullscreen}>
                ⛶ Fullscreen
              </button>
            </>
          ) : (
            <>
              <button
                type="button"
                className={`w-btn ${sqlSchemaOpen ? 'w-btn-primary' : ''}`}
                onClick={() => setSqlSchemaOpen((v) => !v)}
              >
                🗄️ {sqlSchemaOpen ? 'Hide Schema' : '4-Table Schema'}
              </button>
              <button type="button" className="w-btn fullscreen-btn" onClick={toggleFullscreen}>
                ⛶ Fullscreen
              </button>
            </>
          )}
        </div>
      </header>

      {activeMode === 'sql' ? (
        <>
          {/* Desktop Unified Chapter Pill Ribbon (Matches Technical Interview Ribbon!) */}
          <nav ref={topicStripRef} className="topic-strip" aria-label="Select SQL Chapter">
            {SQL_CHAPTERS.map((ch) => {
              const isMastered = sqlMasteredIds.includes(ch.id);
              return (
                <button
                  key={ch.id}
                  type="button"
                  className={`topic-pill ${selectedSqlChapter === ch.id ? 'active' : ''}`}
                  onClick={() => setSelectedSqlChapter(ch.id)}
                >
                  <span className="topic-kanji">{ch.seal}</span>
                  <span>
                    {ch.numLabel} {ch.shortTitle}
                  </span>
                  {isMastered && <span className="topic-count">✓</span>}
                </button>
              );
            })}
          </nav>

          {/* Mobile Unified Chapter Dropdown */}
          <div className="mobile-topic-bar">
            <span className="topic-kanji" style={{ fontSize: 12, padding: '4px 7px' }}>
              {activeSqlChapter.seal}
            </span>
            <select
              aria-label="Select SQL Chapter"
              className="mobile-topic-select"
              value={selectedSqlChapter}
              onChange={(e) => setSelectedSqlChapter(e.target.value)}
            >
              {SQL_CHAPTERS.map((ch) => (
                <option key={ch.id} value={ch.id}>
                  {sqlMasteredIds.includes(ch.id) ? '✓ ' : ''}
                  {ch.numLabel} · {ch.shortTitle}
                </option>
              ))}
            </select>
          </div>

          <OracleSqlStudio
            chapterId={selectedSqlChapter}
            schemaOpen={sqlSchemaOpen}
            onCloseSchema={() => setSqlSchemaOpen(false)}
            masteredIds={sqlMasteredIds}
            onToggleMastered={handleToggleSqlMastered}
            voices={voices}
            selectedVoice={selectedVoice}
            playbackRate={playbackRate}
            onSelectVoice={handleSelectVoice}
            onChangeRate={handleChangeRate}
          />

          <div className="bottom-dock">
            <footer className="bottom-bar">
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <button
                  type="button"
                  className="w-btn"
                  onClick={goPrevSqlChapter}
                  disabled={sqlChapterIdx === 0}
                >
                  ← Back
                </button>
                <button
                  type="button"
                  className="w-btn w-btn-primary"
                  onClick={goNextSqlChapter}
                  disabled={sqlChapterIdx >= SQL_CHAPTERS.length - 1}
                >
                  Forward →
                </button>
              </div>

              <div className="progress-track-wrap">
                <div className="progress-bar-bg">
                  <div
                    className="progress-bar-fill"
                    style={{ width: `${((sqlChapterIdx + 1) / SQL_CHAPTERS.length) * 100}%` }}
                  />
                </div>
                <span style={{ fontSize: 12.5, fontWeight: 700, whiteSpace: 'nowrap', color: '#355070' }}>
                  {sqlChapterIdx + 1} / {SQL_CHAPTERS.length} ({activeSqlChapter.numLabel} ·{' '}
                  {sqlMasteredIds.length} Mastered)
                </span>
              </div>
            </footer>
          </div>
        </>
      ) : (
        <>
          {/* Desktop Topic Selector Ribbon (Exact Same 11-Section UI) */}
          <nav ref={topicStripRef} className="topic-strip" aria-label="Select Topic">
        <button
          type="button"
          className={`topic-pill ${selectedTopic === 'all' ? 'active' : ''}`}
          onClick={() => handleSelectTopic('all')}
        >
          <span className="topic-kanji">全</span>
          <span>All Topics</span>
          <span className="topic-count">({questions.length})</span>
        </button>

        {!hrQuestions && hrVault?.topic && (
          <button
            type="button"
            className="topic-pill topic-pill-locked"
            onClick={() => setHrUnlockOpen(true)}
            title="Private HR Round answers — sign in to unlock"
          >
            <span className="topic-kanji">🔒</span>
            <span>01 {hrVault.topic.shortTitle}</span>
            <span className="topic-count">({hrVault.topic.count})</span>
          </button>
        )}

        {topics.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`topic-pill ${selectedTopic === t.id ? 'active' : ''}`}
            onClick={() => handleSelectTopic(t.id)}
          >
            <span className="topic-kanji">{t.id === '01' ? '🔓' : t.seal}</span>
            <span>
              {t.id} {t.shortTitle}
            </span>
            <span className="topic-count">({t.count})</span>
          </button>
        ))}
      </nav>

      {/* Mobile Compact Topic Dropdown */}
      <div className="mobile-topic-bar">
        <span className="topic-kanji" style={{ fontSize: 12, padding: '4px 7px' }}>
          {selectedTopic === 'all' ? '全' : selectedTopic === '01' ? '🔓' : topicInfo?.seal}
        </span>
        <select
          aria-label="Select Topic"
          className="mobile-topic-select"
          value={selectedTopic}
          onChange={(e) => handleSelectTopic(e.target.value)}
        >
          <option value="all">All Topics ({questions.length} Questions)</option>
          {!hrQuestions && hrVault?.topic && (
            <option value="01">🔒 01 · HR Round ({hrVault.topic.count} Locked)</option>
          )}
          {topics.map((t) => (
            <option key={t.id} value={t.id}>
              {t.id === '01' ? '🔓 ' : ''}
              {t.id} · {t.fullTitle} ({t.count})
            </option>
          ))}
        </select>
      </div>

      {/* Main 16:9 Slide Stage with Flanking Forward & Backward Buttons + Touch Swipe */}
      <main className="deck-workspace" onTouchStart={handleTouchStart} onTouchEnd={handleTouchEnd}>
        <button
          type="button"
          className="side-nav-arrow"
          onClick={goPrev}
          disabled={safeIdx === 0}
          aria-label="Previous Question"
          title="Previous Question (←)"
        >
          ‹
        </button>

        <SlideStage
          question={currentQuestion}
          animKey={`${currentQuestion?.num}-${animSeed}`}
          topicIndex={safeIdx}
          topicTotal={visibleSlides.length}
          topicSeal={topicInfo?.seal}
          isSpeaking={isSpeaking}
          speakingPart={speakingPart}
          voices={voices}
          selectedVoice={selectedVoice}
          playbackRate={playbackRate}
          onSelectVoice={handleSelectVoice}
          onChangeRate={handleChangeRate}
          onToggleListen={handleToggleSingleListen}
        />

        <button
          type="button"
          className="side-nav-arrow"
          onClick={goNext}
          disabled={safeIdx >= visibleSlides.length - 1}
          aria-label="Next Question"
          title="Next Question (→)"
        >
          ›
        </button>
      </main>

      {/* Bottom Dock: Podcast Bar (when active) + Navigation Controls */}
      <div className="bottom-dock">
        <PodcastBar
          active={podcastActive}
          paused={podcastPaused}
          question={currentQuestion}
          topicIndex={safeIdx}
          topicTotal={visibleSlides.length}
          speakingPart={speakingPart}
          voices={voices}
          selectedVoice={selectedVoice}
          playbackRate={playbackRate}
          voiceVibe={voiceVibe}
          includeExample={includeExample}
          autoAdvanceTopic={autoAdvanceTopic}
          sleepMinutesLeft={sleepMinutesLeft}
          onSelectVoice={handleSelectVoice}
          onChangeRate={handleChangeRate}
          onChangeVibe={handleChangeVibe}
          onToggleExample={handleToggleExample}
          onToggleAutoTopic={handleToggleAutoTopic}
          onSetSleepTimer={handleSetSleepTimer}
          onTogglePause={handlePodcastPausePlay}
          onPrevQuestion={goPrev}
          onNextQuestion={goNext}
          onClose={togglePodcastMode}
        />

        <footer className="bottom-bar">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <button
              type="button"
              className="w-btn"
              onClick={goPrev}
              disabled={safeIdx === 0}
            >
              ← Back
            </button>
            <button
              type="button"
              className="w-btn w-btn-primary"
              onClick={goNext}
              disabled={safeIdx >= visibleSlides.length - 1}
            >
              Forward →
            </button>
            {nextTopicObj && safeIdx === visibleSlides.length - 1 && (
              <button
                type="button"
                className="w-btn w-btn-vermilion"
                onClick={() => handleSelectTopic(nextTopicObj.id)}
              >
                Next Topic: {nextTopicObj.id} {nextTopicObj.shortTitle} →
              </button>
            )}
          </div>

          <div className="progress-track-wrap">
            <div className="progress-bar-bg">
              <div className="progress-bar-fill" style={{ width: `${progressPct}%` }} />
            </div>
            <span style={{ fontSize: 12.5, fontWeight: 700, whiteSpace: 'nowrap', color: '#355070' }}>
              {safeIdx + 1} / {visibleSlides.length} (
              {currentQuestion?.slideType === 'hr' && !currentQuestion?.isTemplate
                ? `HR Q${currentQuestion.hrNum}`
                : `Q #${currentQuestion?.num}`}
              )
            </span>
          </div>
        </footer>
      </div>

      <TopicModal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        questions={questions}
        currentNum={currentQuestion?.num}
        hrLocked={!hrQuestions}
        hrCount={hrVault?.topic?.count || 40}
        onUnlockHr={() => setHrUnlockOpen(true)}
        onSelectQuestion={jumpToQuestionNumber}
      />

      <HrUnlockModal
        open={hrUnlockOpen}
        onClose={() => setHrUnlockOpen(false)}
        onAttemptUnlock={handleAttemptUnlockHr}
      />
        </>
      )}
      </div>
    </>
  );
}
