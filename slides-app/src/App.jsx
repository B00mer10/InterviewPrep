import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import deckData from './data/deckData.json';
import { SlideStage } from './components/SlideStage.jsx';
import { TopicModal } from './components/TopicModal.jsx';
import { PodcastBar } from './components/PodcastBar.jsx';
import { LoadingScreen } from './components/LoadingScreen.jsx';
import { HrUnlockModal } from './components/HrUnlockModal.jsx';
import { ChapterStudio } from './components/ChapterStudio.jsx';
import { SqlSchemaExplorer } from './components/SqlSchemaExplorer.jsx';
import { PythonLibraryExplorer } from './components/PythonLibraryExplorer.jsx';
import { ExcelReferenceExplorer } from './components/ExcelReferenceExplorer.jsx';
import { SQL_CHAPTERS } from './data/sqlChaptersData.js';
import { PYTHON_CHAPTERS } from './data/pythonChaptersData.js';
import { EXCEL_CHAPTERS } from './data/excelChaptersData.js';
import { renderSqlLine, renderPythonLine, renderExcelLine } from './utils/codeHighlighter.jsx';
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
const PYTHON_PROGRESS_KEY = 'washi_python_mastered_chapters_v1';
const EXCEL_PROGRESS_KEY = 'washi_excel_mastered_chapters_v1';

function loadMasteredList(storageKey) {
  try {
    const raw = window.localStorage.getItem(storageKey);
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
  const rawMode = initParams.get('mode');
  const initMode =
    rawMode === 'sql' ? 'sql' : rawMode === 'python' ? 'python' : rawMode === 'excel' ? 'excel' : 'interview';
  const initChapter = initParams.get('chapter') || '';
  const initTopic = initParams.get('topic') || 'all';
  const initQ = Number(initParams.get('q') || 0);

  const [activeMode, setActiveMode] = useState(initMode);
  const [selectedSqlChapter, setSelectedSqlChapter] = useState(() =>
    SQL_CHAPTERS.some((c) => c.id === initChapter) ? initChapter : '00'
  );
  const [selectedPythonChapter, setSelectedPythonChapter] = useState(() =>
    PYTHON_CHAPTERS.some((c) => c.id === initChapter) ? initChapter : '01'
  );
  const [selectedExcelChapter, setSelectedExcelChapter] = useState(() =>
    EXCEL_CHAPTERS.some((c) => c.id === initChapter) ? initChapter : '01'
  );
  const [sqlSchemaOpen, setSqlSchemaOpen] = useState(false);
  const [pythonLibsOpen, setPythonLibsOpen] = useState(false);
  const [excelRefOpen, setExcelRefOpen] = useState(false);
  const [sqlMasteredIds, setSqlMasteredIds] = useState(() => loadMasteredList(SQL_PROGRESS_KEY));
  const [pythonMasteredIds, setPythonMasteredIds] = useState(() => loadMasteredList(PYTHON_PROGRESS_KEY));
  const [excelMasteredIds, setExcelMasteredIds] = useState(() => loadMasteredList(EXCEL_PROGRESS_KEY));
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

  const isStudioMode = activeMode === 'sql' || activeMode === 'python' || activeMode === 'excel';

  const studio = useMemo(() => {
    if (activeMode === 'excel') {
      const idx = Math.max(
        0,
        EXCEL_CHAPTERS.findIndex((c) => c.id === selectedExcelChapter)
      );
      return {
        mode: 'excel',
        seal: '表',
        subLabel: 'Excel Mastery: All Formulas, Shortcuts & Visual Charts (3 Chapters · 01–03)',
        chapters: EXCEL_CHAPTERS,
        chapterIdx: idx,
        activeChapter: EXCEL_CHAPTERS[idx] || EXCEL_CHAPTERS[0],
        selectedChapterId: selectedExcelChapter,
        setSelectedChapter: setSelectedExcelChapter,
        masteredIds: excelMasteredIds,
        setMasteredIds: setExcelMasteredIds,
        storageKey: EXCEL_PROGRESS_KEY,
        drawerOpen: excelRefOpen,
        toggleDrawer: () => setExcelRefOpen((v) => !v),
        closeDrawer: () => setExcelRefOpen(false),
        drawerOpenLabel: 'Hide Reference',
        drawerClosedLabel: '📊 6 Formula Families',
        badgeSuffix: 'Excel & Visual Charts',
        labHeadingPrefix: '📊 Excel Formula Lab',
        terminalFilename: 'excel_cheatsheet.xlsx',
        renderCodeLine: renderExcelLine,
        ariaNav: 'Select Excel Chapter'
      };
    }
    if (activeMode === 'python') {
      const idx = Math.max(
        0,
        PYTHON_CHAPTERS.findIndex((c) => c.id === selectedPythonChapter)
      );
      return {
        mode: 'python',
        seal: '蛇',
        subLabel: 'Python & 4 Data Libraries (11 Chapters · 01–11)',
        chapters: PYTHON_CHAPTERS,
        chapterIdx: idx,
        activeChapter: PYTHON_CHAPTERS[idx] || PYTHON_CHAPTERS[0],
        selectedChapterId: selectedPythonChapter,
        setSelectedChapter: setSelectedPythonChapter,
        masteredIds: pythonMasteredIds,
        setMasteredIds: setPythonMasteredIds,
        storageKey: PYTHON_PROGRESS_KEY,
        drawerOpen: pythonLibsOpen,
        toggleDrawer: () => setPythonLibsOpen((v) => !v),
        closeDrawer: () => setPythonLibsOpen(false),
        drawerOpenLabel: 'Hide Libraries',
        drawerClosedLabel: '📦 4 Libraries',
        badgeSuffix: 'Python & 4 Libraries',
        labHeadingPrefix: '🐍 Runnable Python',
        terminalFilename: 'analytics_python.py',
        renderCodeLine: renderPythonLine,
        ariaNav: 'Select Python Chapter'
      };
    }
    const idx = Math.max(
      0,
      SQL_CHAPTERS.findIndex((c) => c.id === selectedSqlChapter)
    );
    return {
      mode: 'sql',
      seal: '鍵',
      subLabel: 'Oracle SQL 4-Table Lab (12 Chapters · 00–12)',
      chapters: SQL_CHAPTERS,
      chapterIdx: idx,
      activeChapter: SQL_CHAPTERS[idx] || SQL_CHAPTERS[0],
      selectedChapterId: selectedSqlChapter,
      setSelectedChapter: setSelectedSqlChapter,
      masteredIds: sqlMasteredIds,
      setMasteredIds: setSqlMasteredIds,
      storageKey: SQL_PROGRESS_KEY,
      drawerOpen: sqlSchemaOpen,
      toggleDrawer: () => setSqlSchemaOpen((v) => !v),
      closeDrawer: () => setSqlSchemaOpen(false),
      drawerOpenLabel: 'Hide Schema',
      drawerClosedLabel: '🗄️ 4-Table Schema',
      badgeSuffix: '4-Table Company Schema',
      labHeadingPrefix: '🧪 Practical Query',
      terminalFilename: 'oracle_4_tables.sql',
      renderCodeLine: renderSqlLine,
      ariaNav: 'Select SQL Chapter'
    };
  }, [activeMode, selectedExcelChapter, excelMasteredIds, excelRefOpen, selectedPythonChapter, pythonMasteredIds, pythonLibsOpen, selectedSqlChapter, sqlMasteredIds, sqlSchemaOpen]);

  const handleToggleStudioMastered = useCallback(
    (id) => {
      studio.setMasteredIds((prev) => {
        const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
        try {
          window.localStorage.setItem(studio.storageKey, JSON.stringify(next));
        } catch {
          // Ignore storage restrictions
        }
        return next;
      });
    },
    [studio]
  );

  const goPrevStudioChapter = useCallback(() => {
    studio.setSelectedChapter(studio.chapters[Math.max(0, studio.chapterIdx - 1)].id);
  }, [studio]);

  const goNextStudioChapter = useCallback(() => {
    studio.setSelectedChapter(studio.chapters[Math.min(studio.chapters.length - 1, studio.chapterIdx + 1)].id);
  }, [studio]);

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
  }, [selectedTopic, selectedSqlChapter, selectedPythonChapter, selectedExcelChapter, activeMode]);

  useEffect(() => {
    const p = new URLSearchParams(window.location.search);
    p.set('mode', activeMode);
    if (isStudioMode) {
      p.set('chapter', studio.selectedChapterId);
      p.delete('topic');
      p.delete('q');
    } else if (currentQuestion) {
      p.set('topic', selectedTopic);
      p.set('q', String(currentQuestion.num));
      p.delete('chapter');
    }
    window.history.replaceState(null, '', `?${p.toString()}`);
  }, [activeMode, isStudioMode, studio.selectedChapterId, selectedTopic, currentQuestion]);

  useEffect(() => {
    function onKey(e) {
      if (hrUnlockOpen) return;
      if (modalOpen) {
        if (e.key === 'Escape') setModalOpen(false);
        return;
      }
      if (e.target.tagName === 'INPUT' || e.target.tagName === 'SELECT') return;
      if (isStudioMode) {
        if (e.key === 'ArrowRight' || e.key === 'PageDown') {
          e.preventDefault();
          goNextStudioChapter();
        } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
          e.preventDefault();
          goPrevStudioChapter();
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
  }, [isStudioMode, goNext, goPrev, goNextStudioChapter, goPrevStudioChapter, replay, modalOpen, hrUnlockOpen]);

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
            {isStudioMode ? studio.seal : '問'}
          </div>
          <div className="brand-text">
            <div className="brand-title">Data Analytics Interview · Washi Slide Deck</div>
            <div className="brand-sub">
              <strong>Made by Girish Sabale</strong> ·{' '}
              {isStudioMode
                ? studio.subLabel
                : selectedTopic === 'all'
                  ? `All Topics (${questions.length} Questions)`
                  : `${topicInfo?.id} ${topicInfo?.fullTitle} (${visibleSlides.length} Questions)`}
            </div>
          </div>
        </div>

        {/* Mode Switcher: Technical Interview | SQL | Python | Excel */}
        <div className="studio-mode-switch" role="tablist" aria-label="Study Mode">
          <button
            type="button"
            role="tab"
            aria-selected={activeMode === 'interview'}
            className={`mode-switch-btn ${activeMode === 'interview' ? 'active' : ''}`}
            onClick={() => handleToggleFullscreenOrSwitch('interview')}
          >
            <span>
              📚 <span className="hide-xs">Technical </span>
              <span className="show-xs-inline">Tech</span>
              <span className="hide-xs">Interview</span>
            </span>
            <span className="mode-pill-tag">{topics.length + (!hrQuestions && hrVault?.topic ? 1 : 0)}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeMode === 'sql'}
            className={`mode-switch-btn is-sql ${activeMode === 'sql' ? 'active' : ''}`}
            onClick={() => handleToggleFullscreenOrSwitch('sql')}
          >
            <span>
              🗄️ SQL<span className="hide-xs"> · 12 Ch</span>
            </span>
            <span className="mode-pill-tag">Lab</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeMode === 'python'}
            className={`mode-switch-btn is-python ${activeMode === 'python' ? 'active' : ''}`}
            onClick={() => handleToggleFullscreenOrSwitch('python')}
          >
            <span>
              🐍 Python<span className="hide-xs"> · 4 Libs</span>
            </span>
            <span className="mode-pill-tag">11 Ch</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={activeMode === 'excel'}
            className={`mode-switch-btn is-excel ${activeMode === 'excel' ? 'active' : ''}`}
            onClick={() => handleToggleFullscreenOrSwitch('excel')}
          >
            <span>
              📊 Excel<span className="hide-xs"> · All-in-1</span>
            </span>
            <span className="mode-pill-tag">3 Ch</span>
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
                className={`w-btn ${studio.drawerOpen ? 'w-btn-primary' : ''}`}
                onClick={studio.toggleDrawer}
              >
                {studio.drawerOpen ? `✕ ${studio.drawerOpenLabel}` : studio.drawerClosedLabel}
              </button>
              <button type="button" className="w-btn fullscreen-btn" onClick={toggleFullscreen}>
                ⛶ Fullscreen
              </button>
            </>
          )}
        </div>
      </header>

      {isStudioMode ? (
        <>
          {/* Desktop Unified Chapter Pill Ribbon (Consistent across Technical, SQL & Python!) */}
          <nav ref={topicStripRef} className="topic-strip" aria-label={studio.ariaNav}>
            {studio.chapters.map((ch) => {
              const isMastered = studio.masteredIds.includes(ch.id);
              return (
                <button
                  key={ch.id}
                  type="button"
                  className={`topic-pill ${studio.selectedChapterId === ch.id ? 'active' : ''}`}
                  onClick={() => studio.setSelectedChapter(ch.id)}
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
              {studio.activeChapter.seal}
            </span>
            <select
              aria-label={studio.ariaNav}
              className="mobile-topic-select"
              value={studio.selectedChapterId}
              onChange={(e) => studio.setSelectedChapter(e.target.value)}
            >
              {studio.chapters.map((ch) => (
                <option key={ch.id} value={ch.id}>
                  {studio.masteredIds.includes(ch.id) ? '✓ ' : ''}
                  {ch.numLabel} · {ch.shortTitle}
                </option>
              ))}
            </select>
          </div>

          <ChapterStudio
            chapters={studio.chapters}
            chapterId={studio.selectedChapterId}
            badgeSuffix={studio.badgeSuffix}
            labHeadingPrefix={studio.labHeadingPrefix}
            terminalFilename={studio.terminalFilename}
            renderCodeLine={studio.renderCodeLine}
            drawer={
              studio.mode === 'excel' ? (
                <ExcelReferenceExplorer open={studio.drawerOpen} onClose={studio.closeDrawer} />
              ) : studio.mode === 'python' ? (
                <PythonLibraryExplorer open={studio.drawerOpen} onClose={studio.closeDrawer} />
              ) : (
                <SqlSchemaExplorer open={studio.drawerOpen} onClose={studio.closeDrawer} />
              )
            }
            masteredIds={studio.masteredIds}
            onToggleMastered={handleToggleStudioMastered}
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
                  onClick={goPrevStudioChapter}
                  disabled={studio.chapterIdx === 0}
                >
                  ← Back
                </button>
                <button
                  type="button"
                  className="w-btn w-btn-primary"
                  onClick={goNextStudioChapter}
                  disabled={studio.chapterIdx >= studio.chapters.length - 1}
                >
                  Forward →
                </button>
              </div>

              <div className="progress-track-wrap">
                <div className="progress-bar-bg">
                  <div
                    className="progress-bar-fill"
                    style={{ width: `${((studio.chapterIdx + 1) / studio.chapters.length) * 100}%` }}
                  />
                </div>
                <span style={{ fontSize: 12.5, fontWeight: 700, whiteSpace: 'nowrap', color: '#355070' }}>
                  {studio.chapterIdx + 1} / {studio.chapters.length}{' '}
                  <span className="hide-xs">
                    ({studio.activeChapter.numLabel} · {studio.masteredIds.length} Mastered)
                  </span>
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
