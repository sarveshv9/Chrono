import { NativeModules, Platform } from 'react-native';

interface ToneNote {
  freq: number;
  startSec: number;
  durationSec: number;
  volume: number;
  wave?: 'sine' | 'triangle';
}

export class AudioFeedbackService {
  private static audioCtx: any = null;

  private static getAudioContext() {
    if (typeof window === 'undefined') return null;
    const AudioContextClass =
      (window as any).AudioContext || (window as any).webkitAudioContext;
    if (!AudioContextClass) return null;

    if (!this.audioCtx) {
      try {
        this.audioCtx = new AudioContextClass();
      } catch {
        return null;
      }
    }

    if (this.audioCtx.state === 'suspended') {
      this.audioCtx.resume().catch(() => {});
    }

    return this.audioCtx;
  }

  private static playWebNotes(notes: ToneNote[]) {
    try {
      const ctx = this.getAudioContext();
      if (!ctx) return;
      const now = ctx.currentTime;
      for (const n of notes) {
        this.playTone(ctx, n.freq, now + n.startSec, n.durationSec, n.volume, n.wave);
      }
    } catch {}
  }

  /**
   * Play soothing, gentle release chime when a FOCUS session ends (entering break).
   * Mellow descending Zen tone (E5 -> A4 with warm sub-harmonic A3).
   */
  static playFocusCompleteSound() {
    if (Platform.OS === 'android') {
      try {
        NativeModules.PomodoroNotification?.playChime?.('focus_complete');
      } catch {}
      return;
    }

    this.playWebNotes([
      { freq: 659.25, startSec: 0.0, durationSec: 0.38, volume: 0.45 },
      { freq: 1318.51, startSec: 0.0, durationSec: 0.26, volume: 0.18 },
      { freq: 440.0, startSec: 0.16, durationSec: 0.62, volume: 0.48 },
      { freq: 220.0, startSec: 0.16, durationSec: 0.62, volume: 0.26, wave: 'triangle' },
      { freq: 659.25, startSec: 0.95, durationSec: 0.38, volume: 0.45 },
      { freq: 1318.51, startSec: 0.95, durationSec: 0.26, volume: 0.18 },
      { freq: 440.0, startSec: 1.11, durationSec: 0.62, volume: 0.48 },
      { freq: 220.0, startSec: 1.11, durationSec: 0.62, volume: 0.26, wave: 'triangle' },
      { freq: 659.25, startSec: 1.9, durationSec: 0.38, volume: 0.45 },
      { freq: 1318.51, startSec: 1.9, durationSec: 0.26, volume: 0.18 },
      { freq: 440.0, startSec: 2.06, durationSec: 0.62, volume: 0.48 },
      { freq: 220.0, startSec: 2.06, durationSec: 0.62, volume: 0.26, wave: 'triangle' },
      { freq: 659.25, startSec: 2.85, durationSec: 0.38, volume: 0.45 },
      { freq: 1318.51, startSec: 2.85, durationSec: 0.26, volume: 0.18 },
      { freq: 440.0, startSec: 3.01, durationSec: 0.62, volume: 0.48 },
      { freq: 220.0, startSec: 3.01, durationSec: 0.62, volume: 0.26, wave: 'triangle' },
      { freq: 659.25, startSec: 3.8, durationSec: 0.42, volume: 0.45 },
      { freq: 1318.51, startSec: 3.8, durationSec: 0.3, volume: 0.18 },
      { freq: 440.0, startSec: 3.96, durationSec: 1.04, volume: 0.5 },
      { freq: 220.0, startSec: 3.96, durationSec: 1.04, volume: 0.28, wave: 'triangle' },
    ]);
  }

  /**
   * Play crisp, energizing prompt chime when a BREAK ends (entering focus).
   * Bright ascending major triad (D5 -> F#5 -> A5) to invigorate and alert.
   */
  static playBreakCompleteSound() {
    if (Platform.OS === 'android') {
      try {
        NativeModules.PomodoroNotification?.playChime?.('break_complete');
      } catch {}
      return;
    }

    this.playWebNotes([
      { freq: 587.33, startSec: 0.0, durationSec: 0.2, volume: 0.42 },
      { freq: 739.99, startSec: 0.09, durationSec: 0.22, volume: 0.45 },
      { freq: 880.0, startSec: 0.18, durationSec: 0.25, volume: 0.48 },
      { freq: 1174.66, startSec: 0.27, durationSec: 0.5, volume: 0.44 },
      { freq: 587.33, startSec: 0.95, durationSec: 0.2, volume: 0.42 },
      { freq: 739.99, startSec: 1.04, durationSec: 0.22, volume: 0.45 },
      { freq: 880.0, startSec: 1.13, durationSec: 0.25, volume: 0.48 },
      { freq: 1174.66, startSec: 1.22, durationSec: 0.5, volume: 0.44 },
      { freq: 587.33, startSec: 1.9, durationSec: 0.2, volume: 0.42 },
      { freq: 739.99, startSec: 1.99, durationSec: 0.22, volume: 0.45 },
      { freq: 880.0, startSec: 2.08, durationSec: 0.25, volume: 0.48 },
      { freq: 1174.66, startSec: 2.17, durationSec: 0.5, volume: 0.44 },
      { freq: 587.33, startSec: 2.85, durationSec: 0.2, volume: 0.42 },
      { freq: 739.99, startSec: 2.94, durationSec: 0.22, volume: 0.45 },
      { freq: 880.0, startSec: 3.03, durationSec: 0.25, volume: 0.48 },
      { freq: 1174.66, startSec: 3.12, durationSec: 0.5, volume: 0.44 },
      { freq: 587.33, startSec: 3.8, durationSec: 0.2, volume: 0.42 },
      { freq: 739.99, startSec: 3.89, durationSec: 0.22, volume: 0.45 },
      { freq: 880.0, startSec: 3.98, durationSec: 0.28, volume: 0.48 },
      { freq: 1174.66, startSec: 4.07, durationSec: 0.93, volume: 0.48 },
    ]);
  }

  /**
   * Route stage completion sound based on whether focus or break just finished.
   */
  static playStageCompleteSound(completedType: 'focus' | 'short' | 'long' = 'focus') {
    if (completedType === 'focus') {
      this.playFocusCompleteSound();
    } else {
      this.playBreakCompleteSound();
    }
  }

  /**
   * Play DISTINCT full-cycle completion celebratory fanfare (Ascending C Major chord with harmonic richness).
   */
  static playCycleCompleteSound() {
    if (Platform.OS === 'android') {
      try {
        NativeModules.PomodoroNotification?.playChime?.('cycle_complete');
      } catch {}
      return;
    }

    this.playWebNotes([
      { freq: 523.25, startSec: 0.0, durationSec: 0.2, volume: 0.4 },
      { freq: 659.25, startSec: 0.09, durationSec: 0.2, volume: 0.42 },
      { freq: 783.99, startSec: 0.18, durationSec: 0.24, volume: 0.45 },
      { freq: 1046.5, startSec: 0.27, durationSec: 0.5, volume: 0.48 },
      { freq: 261.63, startSec: 0.27, durationSec: 0.5, volume: 0.26, wave: 'triangle' },
      { freq: 523.25, startSec: 0.95, durationSec: 0.2, volume: 0.4 },
      { freq: 659.25, startSec: 1.04, durationSec: 0.2, volume: 0.42 },
      { freq: 783.99, startSec: 1.13, durationSec: 0.24, volume: 0.45 },
      { freq: 1046.5, startSec: 1.22, durationSec: 0.5, volume: 0.48 },
      { freq: 261.63, startSec: 1.22, durationSec: 0.5, volume: 0.26, wave: 'triangle' },
      { freq: 523.25, startSec: 1.9, durationSec: 0.2, volume: 0.4 },
      { freq: 659.25, startSec: 1.99, durationSec: 0.2, volume: 0.42 },
      { freq: 783.99, startSec: 2.08, durationSec: 0.24, volume: 0.45 },
      { freq: 1046.5, startSec: 2.17, durationSec: 0.5, volume: 0.48 },
      { freq: 261.63, startSec: 2.17, durationSec: 0.5, volume: 0.26, wave: 'triangle' },
      { freq: 523.25, startSec: 2.85, durationSec: 0.2, volume: 0.4 },
      { freq: 659.25, startSec: 2.94, durationSec: 0.2, volume: 0.42 },
      { freq: 783.99, startSec: 3.03, durationSec: 0.24, volume: 0.45 },
      { freq: 1046.5, startSec: 3.12, durationSec: 0.5, volume: 0.48 },
      { freq: 261.63, startSec: 3.12, durationSec: 0.5, volume: 0.26, wave: 'triangle' },
      { freq: 523.25, startSec: 3.8, durationSec: 0.2, volume: 0.4 },
      { freq: 659.25, startSec: 3.89, durationSec: 0.2, volume: 0.42 },
      { freq: 783.99, startSec: 3.98, durationSec: 0.26, volume: 0.45 },
      { freq: 1046.5, startSec: 4.07, durationSec: 0.93, volume: 0.5 },
      { freq: 261.63, startSec: 4.07, durationSec: 0.93, volume: 0.28, wave: 'triangle' },
    ]);
  }

  private static playTone(
    ctx: any,
    freq: number,
    startTime: number,
    duration: number,
    peakVolume: number,
    type: string = 'sine'
  ) {
    try {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.type = type;
      osc.frequency.setValueAtTime(freq, startTime);

      gain.gain.setValueAtTime(0.001, startTime);
      gain.gain.exponentialRampToValueAtTime(peakVolume, startTime + 0.04);
      gain.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.start(startTime);
      osc.stop(startTime + duration + 0.05);
    } catch {}
  }
}
