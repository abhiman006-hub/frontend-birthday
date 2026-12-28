import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import config from '../config.js';
import Typewriter from '../components/Typewriter.jsx';
export default function LoveLetter() {
  const [open, setOpen] = useState(false);
  const [show, setShow] = useState(false);
  return (
    <>
      <h1>A letter, sealed for you</h1>
      {!show ? (
        <button className={`envelope sealed ${open ? 'open' : ''}`} aria-label="Open the letter"
          onClick={() => { setOpen(true); setTimeout(() => setShow(true), 1300); }}>
          <div className="note">For {config.herName}</div><div className="flap" /><div className="front" /><div className="seal">♥</div>
        </button>
      ) : (
        <motion.article className="paper" initial={{ opacity: 0, y: 80, rotate: -3 }} animate={{ opacity: 1, y: 0, rotate: 0 }}>
          <span>🌹</span>
          <Typewriter text={config.letter} speed={25} />
          <p className="sign">Forever yours, {config.myName}</p>
        </motion.article>
      )}
      <Link className="btn" to="/memories">Our memories</Link>
    </>
  );
}
