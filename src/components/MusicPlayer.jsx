
import { useRef, useState } from 'react';
import { Play, Pause, Volume2 } from 'lucide-react';
import config from '../config.js';

export default function MusicPlayer() {
  const audio = useRef(null);
  const [playing, setPlaying] = useState(false);
  const [time, setTime] = useState(0);
  const [length, setLength] = useState(0);
  const [volume, setVolume] = useState(1);

  const toggle = async () => {
    if (!audio.current) return;

    if (audio.current.paused) {
      try {
        await audio.current.play();
      } catch (error) {
        console.error('Music playback failed:', error);
      }
    } else {
      audio.current.pause();
    }
  };

  const formatTime = (seconds) => {
    if (!Number.isFinite(seconds)) return '0:00';

    const minutes = Math.floor(seconds / 60);
    const remaining = Math.floor(seconds % 60);

    return `${minutes}:${String(remaining).padStart(2, '0')}`;
  };

  const changeVolume = (e) => {
    const value = Number(e.target.value);
    setVolume(value);

    if (audio.current) {
      audio.current.volume = value;
    }
  };

  const changeProgress = (e) => {
    const value = Number(e.target.value);

    if (audio.current) {
      audio.current.currentTime = value;
      setTime(value);
    }
  };

  return (
    <div className="glass player">
      <audio
        ref={audio}
        src={config.audio}
        loop
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        onEnded={() => setPlaying(false)}
        onTimeUpdate={(e) => setTime(e.target.currentTime)}
        onLoadedMetadata={(e) => setLength(e.target.duration)}
      />

      <button
        className="round"
        onClick={toggle}
        aria-label={playing ? 'Pause music' : 'Play music'}
        title={playing ? 'Pause music' : 'Play music'}
      >
        {playing ? <Pause size={21} /> : <Play size={21} />}
      </button>

      <div className="grow">
        <strong>{config.trackTitle}</strong>

        <div className={`bars ${playing ? 'on' : ''}`} aria-hidden="true">
          {Array.from({ length: 18 }, (_, i) => (
            <i
              key={i}
              style={{
                animationDelay: `${(i % 6) * -0.17}s`
              }}
            />
          ))}
        </div>

        <input
          type="range"
          aria-label="Music progress"
          min="0"
          max={length || 1}
          step="0.1"
          value={Math.min(time, length || 1)}
          onChange={changeProgress}
        />

        <div className="player-controls">
          <span className="music-time">
            {formatTime(time)} / {formatTime(length)}
          </span>

          <label className="volume-control">
            <Volume2 size={16} />

            <input
              type="range"
              aria-label="Volume"
              min="0"
              max="1"
              step="0.05"
              value={volume}
              onChange={changeVolume}
            />
          </label>
        </div>
      </div>
    </div>
  );
}
