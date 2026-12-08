import confetti from 'canvas-confetti';
import { AUDIO_MANIFEST } from '../data/audioManifest';

const SOUND_PREF_KEY = 'sas_pintar_sound_enabled';

let audioCtx: AudioContext | null = null;
let arabicAudioPlayer: HTMLAudioElement | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (Ctx) {
      audioCtx = new Ctx();
    }
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isSoundEnabled(): boolean {
  try {
    const val = localStorage.getItem(SOUND_PREF_KEY);
    return val === null ? true : val === 'true';
  } catch {
    return true;
  }
}

export function setSoundEnabled(enabled: boolean): void {
  try {
    localStorage.setItem(SOUND_PREF_KEY, String(enabled));
  } catch {
    // Ignore storage errors
  }
}

function playTone(
  freq: number,
  duration: number,
  type: OscillatorType = 'sine',
  startDelay = 0,
  volume = 0.12
) {
  if (!isSoundEnabled()) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + startDelay;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

export function playTapSound() {
  playTone(520, 0.06, 'triangle', 0, 0.08);
}

export function playFlipSound() {
  playTone(380, 0.07, 'sine', 0, 0.08);
  playTone(570, 0.08, 'sine', 0.04, 0.07);
}

export function playCorrectSound() {
  playTone(523.25, 0.12, 'triangle', 0, 0.13); // C5
  playTone(659.25, 0.16, 'triangle', 0.08, 0.13); // E5
  playTone(783.99, 0.24, 'triangle', 0.16, 0.14); // G5
}

export function playWrongSound() {
  playTone(260, 0.14, 'sawtooth', 0, 0.06);
  playTone(210, 0.2, 'sawtooth', 0.1, 0.06);
}

export function playCelebrationSound() {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, idx) => {
    playTone(n, 0.22, 'triangle', idx * 0.09, 0.14);
  });
}

export function fireConfetti() {
  try {
    confetti({
      particleCount: 70,
      spread: 75,
      origin: { y: 0.65 },
      colors: ['#10b981', '#f59e0b', '#0ea5e9', '#8b5cf6', '#f43f5e']
    });
  } catch {
    // Ignore confetti errors in non-browser envs
  }
}

const ARABIC_LETTER_RE = /[\u0621-\u064A\u0671-\u06D3]/;

export function hasArabicText(text: string): boolean {
  return ARABIC_LETTER_RE.test(text);
}

/**
 * Ekstrak daftar segmen teks Arab yang terpisah oleh pemisah non-Arab
 * seperti `•`, `←`, `↔`, `–`, `/`, atau teks Latin.
 */
export function extractArabicSegmentList(text: string): string[] {
  const matches = text.match(/[\u0600-\u06FF\s.!]+/g);
  if (!matches) return [];
  return matches
    .map((seg) => seg.replace(/\s+/g, ' ').replace(/^[.!]+|[.!]+$/g, (m) => (m === '.' ? '.' : '')).trim())
    .map((seg) => seg.replace(/^\.+/, '').trim())
    .filter((seg) => ARABIC_LETTER_RE.test(seg));
}

export function extractArabicSegments(text: string): string {
  const segments = extractArabicSegmentList(text);
  return segments.length > 0 ? segments.join(' ') : '';
}

function stripArabicPunct(text: string): string {
  return text.replace(/[،؟!.؛::"'«»\-–—()[\]]/g, '').replace(/\s+/g, ' ').trim();
}

function isArabicDiacriticCode(code: number): boolean {
  return code === 0x0640 || (code >= 0x064b && code <= 0x065f) || code === 0x0670;
}

function stripArabicDiacritics(text: string): string {
  const cleaned = stripArabicPunct(text);
  let out = '';
  for (let i = 0; i < cleaned.length; i += 1) {
    if (!isArabicDiacriticCode(cleaned.charCodeAt(i))) {
      out += cleaned[i];
    }
  }
  return out;
}

function canonicalWithVowels(text: string): string {
  const cleaned = stripArabicPunct(text).normalize('NFC');
  let out = '';
  let marks: string[] = [];
  for (let i = 0; i < cleaned.length; i += 1) {
    const ch = cleaned[i];
    const code = ch.charCodeAt(0);
    if (code === 0x0640 || code === 0x0652) continue;
    if ((code >= 0x064b && code <= 0x065f) || code === 0x0670) {
      marks.push(ch);
    } else {
      if (marks.length > 0) {
        marks.sort();
        out += marks.join('');
        marks = [];
      }
      out += ch;
    }
  }
  if (marks.length > 0) {
    marks.sort();
    out += marks.join('');
  }
  return out;
}

const VOWEL_CANON_MANIFEST: Record<string, string> = (() => {
  const map: Record<string, string> = {};
  for (const [k, v] of Object.entries(AUDIO_MANIFEST)) {
    const canon = canonicalWithVowels(k);
    if (canon && !map[canon]) {
      map[canon] = v;
    }
  }
  return map;
})();

const NORMALIZED_MANIFEST: Record<string, string> = (() => {
  const map: Record<string, string> = {};
  for (const [k, v] of Object.entries(AUDIO_MANIFEST)) {
    const norm = stripArabicDiacritics(k);
    if (norm && !map[norm]) {
      map[norm] = v;
    }
  }
  return map;
})();

function lookupCandidate(text: string): string | null {
  if (AUDIO_MANIFEST[text]) return AUDIO_MANIFEST[text];

  const clean = stripArabicPunct(text);
  if (clean && AUDIO_MANIFEST[clean]) return AUDIO_MANIFEST[clean];

  const canon = canonicalWithVowels(text);
  if (canon && VOWEL_CANON_MANIFEST[canon]) return VOWEL_CANON_MANIFEST[canon];

  const norm = stripArabicDiacritics(text);
  if (norm && NORMALIZED_MANIFEST[norm]) return NORMALIZED_MANIFEST[norm];

  return null;
}

export function findManifestAudio(text: string): string | null {
  const raw = text.trim();
  if (!raw) return null;

  const direct = lookupCandidate(raw);
  if (direct) return direct;

  const segments = extractArabicSegmentList(raw);
  if (segments.length === 1 && segments[0] !== raw) {
    return lookupCandidate(segments[0]);
  }

  return null;
}

const FEMALE_ARABIC_PRIORITY = ['zariyah', 'salma', 'hoda', 'laila', 'fatima', 'female'];
const MALE_ARABIC_NAMES = ['hamed', 'shakir', 'naayf', 'tarik', 'maged'];

function pickPreferredArabicVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | undefined {
  const arabicVoices = voices.filter((v) => {
    const lang = (v.lang || '').toLowerCase();
    const name = (v.name || '').toLowerCase();
    return lang.startsWith('ar-') || lang === 'ar' || name.includes('arabic') || name.includes('العربية');
  });
  if (arabicVoices.length === 0) return undefined;

  for (const keyword of FEMALE_ARABIC_PRIORITY) {
    const match = arabicVoices.find((v) => (v.name || '').toLowerCase().includes(keyword));
    if (match) return match;
  }

  const nonMale = arabicVoices.find((v) => {
    const name = (v.name || '').toLowerCase();
    return !/\bmale\b/.test(name) && !MALE_ARABIC_NAMES.some((m) => name.includes(m));
  });
  return nonMale ?? arabicVoices[0];
}

let playbackSeqId = 0;
let sequenceTimer: ReturnType<typeof setTimeout> | null = null;

function speakViaWebSpeech(clean: string, onDone?: () => void): boolean {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return false;
  }
  try {
    window.speechSynthesis.cancel();
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }
    const utterance = new SpeechSynthesisUtterance(clean);
    const voices = window.speechSynthesis.getVoices();
    const arabicVoice = pickPreferredArabicVoice(voices);
    utterance.lang = arabicVoice ? arabicVoice.lang : 'ar-SA';
    if (arabicVoice) {
      utterance.voice = arabicVoice;
    }
    utterance.rate = 0.85;
    utterance.pitch = 1.0;
    if (onDone) {
      utterance.onend = onDone;
      utterance.onerror = onDone;
    }
    window.speechSynthesis.speak(utterance);
    return true;
  } catch {
    return false;
  }
}

export function stopArabicSpeech(): void {
  playbackSeqId += 1;
  if (sequenceTimer !== null) {
    clearTimeout(sequenceTimer);
    sequenceTimer = null;
  }
  if (arabicAudioPlayer) {
    try {
      arabicAudioPlayer.onended = null;
      arabicAudioPlayer.onerror = null;
      arabicAudioPlayer.pause();
      arabicAudioPlayer.currentTime = 0;
    } catch {
      // Ignore audio stop errors
    }
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore speechSynthesis cancel errors
    }
  }
}

function playSegmentQueue(
  segments: string[],
  index: number,
  seqId: number,
  onAllDone?: () => void
): boolean {
  if (seqId !== playbackSeqId || index >= segments.length) {
    onAllDone?.();
    return false;
  }
  const seg = segments[index];
  const hasMore = index + 1 < segments.length;

  const advance = () => {
    if (seqId !== playbackSeqId) return;
    if (!hasMore) {
      onAllDone?.();
      return;
    }
    sequenceTimer = setTimeout(() => {
      sequenceTimer = null;
      playSegmentQueue(segments, index + 1, seqId, onAllDone);
    }, 180);
  };

  const relPath = findManifestAudio(seg);
  if (relPath) {
    try {
      if (!arabicAudioPlayer) {
        arabicAudioPlayer = new Audio();
        arabicAudioPlayer.preload = 'auto';
      }
      const base = import.meta.env.BASE_URL || '/';
      const fullSrc = `${base.endsWith('/') ? base : `${base}/`}${relPath}`;
      arabicAudioPlayer.src = fullSrc;
      arabicAudioPlayer.playbackRate = 0.9;
      arabicAudioPlayer.onended = advance;
      arabicAudioPlayer.onerror = () => {
        if (seqId !== playbackSeqId) return;
        speakViaWebSpeech(seg, advance);
      };
      const playPromise = arabicAudioPlayer.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          if (seqId !== playbackSeqId) return;
          speakViaWebSpeech(seg, advance);
        });
      }
      return true;
    } catch {
      return speakViaWebSpeech(seg, advance);
    }
  }

  return speakViaWebSpeech(seg, advance);
}

/**
 * Putar pelafalan bahasa Arab:
 * 1. Prioritas utama file MP3 lokal dari public/assets/audio/ (jernih & konsisten di semua HP/PC)
 * 2. Jika teks berisi beberapa frasa Arab (dipisah `•`, `←`, `↔`, dll.), putar berurutan
 * 3. Fallback ke Web Speech API (preferensi suara perempuan ar-SA) jika belum ada di manifest MP3
 */
export function speakArabic(text: string, onDone?: () => void): boolean {
  if (typeof window === 'undefined') return false;
  stopArabicSpeech();

  const directPath = findManifestAudio(text);
  if (directPath) {
    return playSegmentQueue([text.trim()], 0, playbackSeqId, onDone);
  }

  const segments = extractArabicSegmentList(text);
  if (segments.length === 0) return false;

  return playSegmentQueue(segments, 0, playbackSeqId, onDone);
}
