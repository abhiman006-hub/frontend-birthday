import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import config from '../config.js';
export default function Memories() {
  return (
    <>
      <h1>Some Moments, Some Feelings, Some Memories...</h1>
      <div className="gallery">
        {config.photos.map((p, i) => (
          <motion.figure key={i} initial={{ rotate: i % 2 ? 4 : -4 }} whileHover={{ rotate: 0, y: -10, scale: 1.05 }}>
            {p.src ? <img src={p.src} alt={p.caption} /> : <div className="art" role="img" aria-label={p.caption}>{p.art}</div>}
            <figcaption>{p.caption}</figcaption>
          </motion.figure>
        ))}
      </div>
      <ol className="timeline">{config.memories.map((m) => <li key={m.when}><h3>{m.when}</h3>{m.text}</li>)}</ol>
      <Link className="btn" to="/quiz">Play a little game</Link>
    </>
  );
}
