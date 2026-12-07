// Natural-sounding Web Speech reader with neural voice ranking, technical symbol
// normalization, and sentence-level chunking (prevents Chrome 15s cutoff).

let activeSessionId = 0;
let activeTimer = null;

function isSpeechSupported() {
  return typeof window !== 'undefined' && 'speechSynthesis' in window && typeof SpeechSynthesisUtterance !== 'undefined';
}

function scoreVoice(v) {
  if (!v || !v.lang || !v.lang.toLowerCase().startsWith('en')) return -100;
  const name = (v.name || '').toLowerCase();
  const lang = (v.lang || '').toLowerCase();
  let score = 0;

  // Prefer Microsoft Edge / Apple / Google natural neural voices
  if (name.includes('natural')) score += 120;
  if (name.includes('online')) score += 80;
  if (name.includes('neural') || name.includes('wavenet')) score += 80;
  if (name.includes('google us english') || name.includes('google uk english')) score += 75;
  if (name.includes('aria') || name.includes('jenny') || name.includes('neerja') || name.includes('prabhat')) score += 50;
  if (name.includes('samantha') || name.includes('siri') || name.includes('daniel') || name.includes('ava') || name.includes('rishi')) score += 45;
  if (name.includes('enhanced') || name.includes('premium')) score += 40;
  if (lang === 'en-in' || lang === 'en-us' || lang === 'en-gb') score += 15;
  if (name.includes('espeak') || name.includes('desktop')) score -= 25;

  return score;
}

export function getBestNaturalVoice() {
  if (!isSpeechSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices || voices.length === 0) return null;

  let best = null;
  let bestScore = -999;
  for (const v of voices) {
    const s = scoreVoice(v);
    if (s > bestScore) {
      bestScore = s;
      best = v;
    }
  }
  return bestScore > -50 ? best : voices[0];
}

export function cleanTextForSpeech(raw) {
  if (!raw) return '';
  return String(raw)
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/\*([^*]+)\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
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

export function speakQuestionSlide(question, { onPartChange, onEnd, rate = 0.98 } = {}) {
  if (!isSpeechSupported() || !question) {
    onEnd?.();
    return false;
  }

  stopSpeaking();
  const sessionId = activeSessionId;
  const voice = getBestNaturalVoice();

  const titleText = cleanTextForSpeech(question.title);
  const spokenSentences = splitSentences(cleanTextForSpeech(question.spoken));
  const exampleSentences = splitSentences(cleanTextForSpeech(question.example));

  const queue = [];
  if (titleText) {
    queue.push({ part: 'title', text: titleText, pauseAfter: 260 });
  }
  spokenSentences.forEach((s, i) => {
    queue.push({
      part: 'spoken',
      text: s,
      pauseAfter: i === spokenSentences.length - 1 ? 260 : 120
    });
  });
  if (exampleSentences.length > 0) {
    exampleSentences.forEach((s, i) => {
      queue.push({
        part: 'example',
        text: i === 0 ? `For example: ${s}` : s,
        pauseAfter: i === exampleSentences.length - 1 ? 0 : 120
      });
    });
  }

  let idx = 0;

  function speakNext() {
    if (sessionId !== activeSessionId) return;
    if (idx >= queue.length) {
      onPartChange?.(null);
      onEnd?.();
      return;
    }

    const item = queue[idx++];
    onPartChange?.(item.part);

    const utter = new SpeechSynthesisUtterance(item.text);
    if (voice) {
      utter.voice = voice;
      utter.lang = voice.lang;
    } else {
      utter.lang = 'en-IN';
    }
    utter.rate = rate;
    utter.pitch = 1.0;

    let settled = false;
    const advance = () => {
      if (settled || sessionId !== activeSessionId) return;
      settled = true;
      if (item.pauseAfter > 0 && idx < queue.length) {
        activeTimer = setTimeout(speakNext, item.pauseAfter);
      } else {
        speakNext();
      }
    };

    utter.onend = advance;
    utter.onerror = () => {
      if (sessionId === activeSessionId) {
        onPartChange?.(null);
        onEnd?.();
      }
    };

    window.speechSynthesis.speak(utter);
  }

  // Trigger voice loading warm-up if voices list wasn't populated yet
  if (window.speechSynthesis.getVoices().length === 0) {
    const onVoices = () => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', onVoices);
      if (sessionId === activeSessionId) speakNext();
    };
    window.speechSynthesis.addEventListener?.('voiceschanged', onVoices);
    activeTimer = setTimeout(() => {
      window.speechSynthesis.removeEventListener?.('voiceschanged', onVoices);
      if (sessionId === activeSessionId && idx === 0) speakNext();
    }, 150);
  } else {
    speakNext();
  }

  return true;
}

export { isSpeechSupported };
