let audioCtx = null;

/**
 * Generates a premium mechanical click/pop sound
 * @param {number} pitch - Base frequency (Hz)
 * @param {string} type - 'click' or 'error'
 */
export const playPopSound = (pitch = 440, type = 'click') => {
  try {
    if (!audioCtx) {
      audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    }

    if (audioCtx.state === 'suspended') {
      audioCtx.resume();
    }

    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();
    const filter = audioCtx.createBiquadFilter();

    // Sound customization
    if (type === 'error') {
      oscillator.type = 'triangle';
      oscillator.frequency.setValueAtTime(pitch * 0.3, audioCtx.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.2);

      gainNode.gain.setValueAtTime(0.2, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.2);
    } else {
      // "Bubble Pop" Sound
      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(pitch * 2, audioCtx.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(pitch, audioCtx.currentTime + 0.05);

      gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.1);
    }

    oscillator.connect(filter);
    filter.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 0.2);
  } catch (error) {
    console.warn('Audio playback failed:', error);
  }
};
