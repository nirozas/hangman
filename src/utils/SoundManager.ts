const SOUND_URLS = {
  click: 'https://assets.mixkit.co/active_storage/sfx/2568/2568-preview.mp3',
  success: 'https://assets.mixkit.co/active_storage/sfx/1435/1435-preview.mp3',
  error: 'https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3',
  win: 'https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3',
  lose: 'https://assets.mixkit.co/active_storage/sfx/2572/2572-preview.mp3',
  reveal: 'https://assets.mixkit.co/active_storage/sfx/2567/2567-preview.mp3',
};

class SoundManager {
  private enabled: boolean = true;
  private audios: Record<string, HTMLAudioElement> = {};

  constructor() {
    if (typeof window !== 'undefined') {
      Object.entries(SOUND_URLS).forEach(([key, url]) => {
        const audio = new Audio(url);
        audio.preload = 'auto';
        this.audios[key] = audio;
      });
    }
  }

  setEnabled(enabled: boolean) {
    this.enabled = enabled;
  }

  play(sound: keyof typeof SOUND_URLS) {
    if (!this.enabled || !this.audios[sound]) return;
    
    // Clone and play to allow overlapping sounds
    const audio = this.audios[sound].cloneNode() as HTMLAudioElement;
    audio.volume = 0.5;
    audio.play().catch(() => {
      // Ignore autoplay block errors
    });
  }
}

export const soundManager = new SoundManager();
