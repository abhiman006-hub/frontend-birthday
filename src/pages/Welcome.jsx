import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import config from '../config.js';
import MusicPlayer from '../components/MusicPlayer.jsx';
export default function Welcome() {
  const [open, setOpen] = useState(false);
  const go = useNavigate();
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => go('/birthday'), 3200);
    return () => clearTimeout(t);
  }, [open, go]);
  return (
    <>
      <div className="big-heart" aria-hidden>❤️</div>
      <h1>Hey {config.herName}... ❤️</h1>
      <p className="reveal">Someone has prepared a little world of happiness just for you.</p>
      <div className={`envelope ${open ? 'open' : ''}`} aria-hidden><div className="note">Welcome to your universe ✨</div><div className="flap" /><div className="front" /></div>

      <button className="btn" disabled={open} onClick={() => setOpen(true)}>Open Your Surprise 💌</button>
    </>
  );
}
