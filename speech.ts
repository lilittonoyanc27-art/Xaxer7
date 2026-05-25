// Web Speech Synthesis wrapper for high-fidelity Spanish text-to-speech
// Designed to find a suitable Spanish voice (es-ES or es-MX) if available.

export class LearnSpanishSpeech {
  private static findSpanishVoice(): SpeechSynthesisVoice | null {
    if (typeof window === 'undefined' || !window.speechSynthesis) return null;
    const voices = window.speechSynthesis.getVoices();
    
    // Look for European Spanish first, then Latin American Spanish, then any Spanish
    const esES = voices.find(v => v.lang.toLowerCase() === 'es-es');
    if (esES) return esES;

    const esMX = voices.find(v => v.lang.toLowerCase() === 'es-mx');
    if (esMX) return esMX;

    const anyEs = voices.find(v => v.lang.toLowerCase().startsWith('es'));
    return anyEs || null;
  }

  static speak(text: string, speed: number = 1.0, callback?: (status: 'start' | 'end' | 'error') => void) {
    if (typeof window === 'undefined' || !window.speechSynthesis) {
      if (callback) callback('error');
      return;
    }

    // Cancel current playing speech to prevent queuing bottleneck
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    
    // Set Spanish voice if possible
    const voice = this.findSpanishVoice();
    if (voice) {
      utterance.voice = voice;
    }
    utterance.lang = 'es-ES';
    utterance.rate = speed; // e.g. 0.8 / 1.0 / 1.2
    utterance.volume = 1.0;

    utterance.onstart = () => {
      if (callback) callback('start');
    };

    utterance.onend = () => {
      if (callback) callback('end');
    };

    utterance.onerror = (e) => {
      console.warn("Speech Synthesis failed or canceled: ", e);
      if (callback) callback('error');
    };

    window.speechSynthesis.speak(utterance);
  }

  static stop() {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
  }

  // Pre-fetch voices, since getVoices is populated asynchronously in some browsers
  static init() {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.getVoices();
      if (window.speechSynthesis.onvoiceschanged !== undefined) {
        window.speechSynthesis.onvoiceschanged = () => {
          window.speechSynthesis.getVoices();
        };
      }
    }
  }
}
