const ROOM_AUDIO_FILES = {
  "sparkling-synthpop": "./audio/starlight-plaza-synthpop.mp3",
  "warm-slow-lounge-rnb": "./audio/nova-lounge-rnb.mp3",
  "cosmic-lofi-lounge": "./audio/orbit-bazaar-lofi.mp3",
  "serene-music-box-ambience": "./audio/constellation-nook-musicbox.mp3",
  "ambient-cosmic-reggae": "./audio/cosmic-beach-reggae.mp3",
  "cosmic-station-loop": "./audio/gas-station-loop.mp3",
  "ambient-relaxing-synth": "./audio/galaxy-vip-synth.mp3"
};

export class RoomAudioController {
  constructor() {
    this.audio = new Audio();
    this.audio.loop = true;
    this.muted = false;
    this.volume = 0.6;
    this.fadeTimer = null;
  }

  playTrack(trackKey) {
    const src = ROOM_AUDIO_FILES[trackKey];
    if (!src || this.audio.dataset.track === trackKey) return;

    clearInterval(this.fadeTimer);
    const stepOut = () => {
      this.audio.volume = Math.max(0, this.audio.volume - 0.1);
      if (this.audio.volume <= 0.02) {
        clearInterval(this.fadeTimer);
        this.audio.dataset.track = trackKey;
        this.audio.src = src;
        this.audio.muted = this.muted;
        this.audio.play().catch(() => {});
        this.fadeTimer = setInterval(() => {
          this.audio.volume = Math.min(this.volume, this.audio.volume + 0.1);
          if (this.audio.volume >= this.volume) clearInterval(this.fadeTimer);
        }, 40);
      }
    };

    if (this.audio.src) {
      this.fadeTimer = setInterval(stepOut, 35);
    } else {
      this.audio.dataset.track = trackKey;
      this.audio.src = src;
      this.audio.volume = this.volume;
      this.audio.muted = this.muted;
      this.audio.play().catch(() => {});
    }
  }

  toggleMute() {
    this.muted = !this.muted;
    this.audio.muted = this.muted;
    return this.muted;
  }
}
