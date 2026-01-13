(() => {
  const prefix = window.location.pathname.includes('/pages/') ? '..' : '.';
  const music = new Audio(`${prefix}/assets/sounds/background-music.mp3`);
  music.loop = true;
  music.volume = 0.2;
  music.preload = 'auto';
  music.autoplay = true;

  const STORAGE_KEY = 'bgMusicMuted';
  const TIME_KEY = 'bgMusicTime';
  let muted = localStorage.getItem(STORAGE_KEY) === '1';
  music.muted = muted;

  // Restore last position to minimize silence between pages
  const savedTime = parseFloat(localStorage.getItem(TIME_KEY));
  if (Number.isFinite(savedTime) && savedTime > 0) {
    try {
      music.currentTime = savedTime;
    } catch (e) {
      /* ignore seek errors */
    }
  }
  const applySavedTime = () => {
    if (!Number.isFinite(savedTime) || savedTime <= 0) return;
    try {
      const safeTime = Math.max(0, Math.min(savedTime, (music.duration || savedTime) - 0.25));
      music.currentTime = safeTime;
    } catch (e) {
      /* ignore seek errors */
    }
  };
  music.addEventListener('loadedmetadata', applySavedTime, { once: true });
  music.addEventListener('canplaythrough', () => ensurePlaying(), { once: true });

  const updateButtons = () => {
    document.querySelectorAll('[data-music-toggle]').forEach(btn => {
      btn.textContent = muted ? '🔇' : '🔊';
    });
  };

  const ensurePlaying = () => {
    if (!muted && music.paused) {
      music.play().catch(() => {});
    }
  };

  const toggle = () => {
    muted = !muted;
    music.muted = muted;
    localStorage.setItem(STORAGE_KEY, muted ? '1' : '0');
    if (!muted) ensurePlaying();
    updateButtons();
  };

  // Save current time on navigation to resume quickly
  const persistTime = () => {
    if (!Number.isFinite(music.currentTime)) return;
    localStorage.setItem(TIME_KEY, music.currentTime.toString());
  };
  window.addEventListener('beforeunload', persistTime);
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') persistTime();
  });

  // Fallback play on first user interaction if autoplay is blocked
  const unlock = () => {
    ensurePlaying();
    document.removeEventListener('pointerdown', unlock);
    document.removeEventListener('touchstart', unlock);
  };
  document.addEventListener('pointerdown', unlock);
  document.addEventListener('touchstart', unlock, { passive: true });

  // Kick off playback attempt early to shrink initial gap
  setTimeout(ensurePlaying, 0);

  document.addEventListener('DOMContentLoaded', () => {
    ensurePlaying();
    updateButtons();
    document.querySelectorAll('[data-music-toggle]').forEach(btn => {
      btn.addEventListener('click', toggle);
    });
  });

  window.__bgMusic = {
    toggle,
    updateButtons,
    ensurePlaying,
    isMuted: () => muted,
    audio: music
  };
})();
