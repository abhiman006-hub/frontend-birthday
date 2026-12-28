import { useEffect, useState } from 'react';
export default function Typewriter({ text, speed = 30 }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setN((v) => Math.min(v + 1, text.length)), speed);
    return () => clearInterval(t);
  }, [text, speed]);
  return <p className="typed" onClick={() => setN(text.length)} title="Tap to show all">{text.slice(0, n)}</p>;
}
