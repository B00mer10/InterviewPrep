// Natural-sounding soothing Web Speech reader + gentle Japanese Zen chime (Web Audio API)

let activeSessionId = 0;
let activeTimer = null;
let sharedAudioCtx = null;

function isSpeechSupported() {
  return (
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof SpeechSynthesisUtterance !== 'undefined'
  );
}

/**
 * Plays a very soft, soothing harmonic Zen bell chime (pure Web Audio, zero network assets)
 * used gently between Podcast questions so transitions feel calm and natural.
 */
export function playSoothingChime() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    if (!sharedAudioCtx) sharedAudioCtx = new AudioCtx();
    if (sharedAudioCtx.state === 'suspended') {
      sharedAudioCtx.resume().catch(() => {});
    }

    const now = sharedAudioCtx.currentTime;
    const freqs = [528, 792]; // Warm C5 + G5 fifth interval
    freqs.forEach((hz, i) => {
      const osc = sharedAudioCtx.createOscillator();
      const gain = sharedAudioCtx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(hz, now);

      const peak = i === 0 ? 0.045 : 0.02;
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(peak, now + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.05);

      osc.connect(gain);
      gain.connect(sharedAudioCtx.destination);
      osc.start(now);
      osc.stop(now + 1.1);
    });
  } catch {
    // Ignore audio context restrictions gracefully
  }
}

export function scoreVoice(v) {
  if (!v || !v.lang || !v.lang.toLowerCase().startsWith('en')) return -100;
  const name = (v.name || '').toLowerCase();
  const lang = (v.lang || '').toLowerCase();
  let score = 0;

  // Strongly prioritize warm, natural neural voices
  if (name.includes('natural')) score += 140;
  if (name.includes('online')) score += 85;
  if (name.includes('neural') || name.includes('wavenet')) score += 85;
  if (
    name.includes('aria') ||
    name.includes('jenny') ||
    name.includes('neerja') ||
    name.includes('ava') ||
    name.includes('emma') ||
    name.includes('andrew')
  ) {
    score += 65;
  }
  if (
    name.includes('samantha') ||
    name.includes('siri') ||
    name.includes('allison') ||
    name.includes('sonia') ||
    name.includes('libby') ||
    name.includes('natasha')
  ) {
    score += 58;
  }
  if (name.includes('google uk english female') || name.includes('google us english')) score += 78;
  if (
    name.includes('prabhat') ||
    name.includes('ryan') ||
    name.includes('brian') ||
    name.includes('steffan') ||
    name.includes('daniel') ||
    name.includes('rishi') ||
    name.includes('guy')
  ) {
    score += 50;
  }
  if (name.includes('enhanced') || name.includes('premium')) score += 40;
  if (lang === 'en-in' || lang === 'en-us' || lang === 'en-gb') score += 15;
  // Deprioritize robotic legacy SAPI/eSpeak voices
  if (name.includes('david') || name.includes('zira') || name.includes('mark')) score -= 30;
  if (name.includes('espeak') || name.includes('festival')) score -= 50;

  return score;
}

export function formatVoiceLabel(v) {
  if (!v || !v.name) return 'Default Voice';
  const cleanName = v.name
    .replace(/^Microsoft\s+/i, '')
    .replace(/\s+Online\s+\(Natural\)/i, ' ★')
    .replace(/\s+\(Natural\)/i, ' ★')
    .replace(/\s+-\s+English\s+\([^)]+\)/i, '')
    .replace(/^Google\s+/i, 'Google ')
    .trim();
  const region = (v.lang || '').toUpperCase().replace('EN-GB', 'EN-UK');
  return region ? `${cleanName} (${region})` : cleanName;
}

export function getRankedEnglishVoices() {
  if (!isSpeechSupported()) return [];
  const voices = window.speechSynthesis.getVoices() || [];
  return voices
    .filter((v) => v.lang && v.lang.toLowerCase().startsWith('en'))
    .sort((a, b) => scoreVoice(b) - scoreVoice(a));
}

export function getBestNaturalVoice(preferredName) {
  const ranked = getRankedEnglishVoices();
  if (ranked.length === 0) return null;
  if (preferredName) {
    const exact = ranked.find((v) => v.name === preferredName);
    if (exact) return exact;
  }
  return ranked[0];
}

export function cleanTextForSpeech(raw) {
  if (!raw) return '';
  return String(raw)
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/\[([^\]]+)\]/g, '$1')
    .replace(/₹\s?([\d,]+(?:\.\d+)?)/g, '$1 rupees')
    .replace(/1\s*:\s*\*/g, 'one to many')
    .replace(/\|>/g, ' pipe operator ')
    .replace(/->|→/g, ', then ')
    .replace(/>=/g, ' greater than or equal to ')
    .replace(/<=/g, ' less than or equal to ')
    .replace(/!=/g, ' not equal to ')
    .replace(/</g, ' less than ')
    .replace(/>/g, ' greater than ')
    .replace(/\bH0\b/g, 'H null')
    .replace(/\bH1\b/g, 'H one')
    .replace(/\be\.g\./gi, 'for example,')
    .replace(/\bi\.e\./gi, 'that is,')
    .replace(/\bvs\.?\b/gi, 'versus')
    .replace(/\.twbx\b/gi, ' T W B X packaged workbook')
    .replace(/\.twb\b/gi, ' T W B file')
    .replace(/\.pbix\b/gi, ' P B I X file')
    .replace(/\.csv\b/gi, ' C S V')
    .replace(/—/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

function splitSentences(text) {
  if (!text) return [];
  const matches = text.match(/[^.!?]+[.!?]*/g);
  return (matches || [text])
    .map((s) => s.trim())
    .filter((s) => s.length > 0);
}

export function buildSpeechQueue(question, { includeExample = true } = {}) {
  if (!question) return [];
  const titleText = cleanTextForSpeech(question.title);
  const spokenSentences = splitSentences(cleanTextForSpeech(question.spoken));
  const shouldIncludeExample = includeExample && question.slideType !== 'hr';
  const exampleSentences = shouldIncludeExample
    ? splitSentences(cleanTextForSpeech(question.example))
    : [];

  const queue = [];
  if (titleText) {
    queue.push({ part: 'title', text: titleText, pauseAfter: 340 });
  }
  spokenSentences.forEach((s, i) => {
    queue.push({
      part: 'spoken',
      text: s,
      pauseAfter: i === spokenSentences.length - 1 ? (exampleSentences.length > 0 ? 360 : 0) : 180
    });
  });
  if (exampleSentences.length > 0) {
    exampleSentences.forEach((s, i) => {
      queue.push({
        part: 'example',
        text: i === 0 ? `For example, ${s}` : s,
        pauseAfter: i === exampleSentences.length - 1 ? 0 : 170
      });
    });
  }
  return queue;
}

export function stopSpeaking() {
  activeSessionId++;
  if (activeTimer) {
    clearTimeout(activeTimer);
    activeTimer = null;
  }
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
}

export function speakQuestionSlide(
  question,
  {
    startIdx = 0,
    voiceName = '',
    rate = 0.91,
    pitch = 0.97,
    includeExample = true,
    chimeStart = false,
    onIndexChange,
    onPartChange,
    onEnd
  } = {}
) {
  if (!isSpeechSupported() || !question) {
    onEnd?.();
    return false;
  }

  stopSpeaking();
  const sessionId = activeSessionId;
  const queue = buildSpeechQueue(question, { includeExample });
  if (queue.length === 0) {
    onEnd?.();
    return false;
  }

  let idx = Math.max(0, Math.min(startIdx, queue.length - 1));
  if (chimeStart) playSoothingChime();

  function speakNext() {
    if (sessionId !== activeSessionId) return;
    if (idx >= queue.length) {
      onPartChange?.(null);
      onEnd?.();
      return;
    }

    const currentIdx = idx;
    const item = queue[idx++];
    onIndexChange?.(currentIdx);
    onPartChange?.(item.part);

    const voice = getBestNaturalVoice(voiceName);
    const utter = new SpeechSynthesisUtterance(item.text);
    if (voice) {
      utter.voice = voice;
      utter.lang = voice.lang;
    } else {
      utter.lang = 'en-IN';
    }
    // Slightly softer rate & pitch for relaxed, soothing storytelling
    utter.rate = rate;
    utter.pitch = pitch;
    utter.volume = 0.95;

    let settled = false;
    const advance = () => {
      if (settled || sessionId !== activeSessionId) return;
      settled = true;
      if (item.pauseAfter > 0 && idx < queue.length) {
        const scaledPause = Math.max(70, Math.round(item.pauseAfter / Math.max(0.75, rate)));
        activeTimer = setTimeout(speakNext, scaledPause);
      } else {
        speakNext();
      }
    };

    utter.onend = advance;
    utter.onerror = (ev) => {
      if (ev?.error === 'interrupted' || ev?.error === 'canceled') return;
      if (sessionId === activeSessionId) {
        onPartChange?.(null);
        onEnd?.();
      }
    };

    window.speechSynthesis.speak(utter);
  }

  const startDelay = chimeStart ? 260 : 20;
  if (window.speechSynthesis.getVoices().length === 0) {
    const onVoices = () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', onVoices);
      if (sessionId === activeSessionId) {
        activeTimer = setTimeout(speakNext, startDelay);
      }
    };
    window.speechSynthesis.addEventListener?.('voiceschanged', onVoices);
    activeTimer = setTimeout(() => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', onVoices);
      if (sessionId === activeSessionId && idx === startIdx) speakNext();
    }, 180);
  } else {
    activeTimer = setTimeout(speakNext, startDelay);
  }

  return true;
}

export { isSpeechSupported };
