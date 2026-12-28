import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import config from '../config.js';
export default function Shayari() {
  return (
    <>
      <h1>Kuch Lafz Sirf Tumhare Liye... ❤️</h1>
      <div className="verses">
        {config.shayari.map((s, i) => (
          <motion.blockquote key={i} initial={{ opacity: 0, x: i % 2 ? 60 : -60 }} whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }} whileHover={{ scale: 1.03 }}><span>♥</span>{s}</motion.blockquote>
        ))}
      </div>
      <Link className="btn" to="/letter">One More Surprise ❤️</Link>
    </>
  );
}
