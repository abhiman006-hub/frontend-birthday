import { Link } from 'react-router-dom';
import config from '../config.js';
import MusicPlayer from '../components/MusicPlayer.jsx';
import Typewriter from '../components/Typewriter.jsx';
import { Particles } from '../components/FloatingHearts.jsx';
export default function Birthday() {
  return (
    <>
      <Particles className="fall confetti" count={60} items={['▮', '●', '▲', '◆']} />
      <div className="balloons" aria-hidden><span>🎈</span><span>🎈</span><span>🎈</span></div>
      <h1>Happiest Birthday, My Love! ❤️</h1>
      <p>{config.herBirthday}</p>
      <div className="cake" aria-hidden><div className="candles"><i /><i /><i /></div><div className="tier top" /><div className="tier" /></div>
      <Typewriter text={config.birthdayMessage} />
      <MusicPlayer />
      <Link className="btn" to="/shayari">There's More for You...</Link>
    </>
  );
}
