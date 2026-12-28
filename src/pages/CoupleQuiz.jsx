import { useState } from 'react';
import { Link } from 'react-router-dom';
import config from '../config.js';
import ProgressBar from '../components/ProgressBar.jsx';
export default function CoupleQuiz() {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState('');
  const total = config.quiz.length;
  const done = i === total;
  return (
    <>
      <h1>Let's See How Much You Know About Us ❤️</h1>
      <div className="glass card">
        <ProgressBar value={i} max={total} />
        {done ? (
          <div className="result"><b>100%</b><h2>Certified cutest couple 💞</h2><p>No wrong answers when it's us.</p>
            <button className="ghost" onClick={() => { setI(0); setPicked(''); }}>Play again</button></div>
        ) : (
          <>
            <h2>{config.quiz[i][0]}</h2>
            {['Me 🙋‍♀️', 'You 🙋‍♂️', 'Both of us 💑'].map((o) => (
              <button key={o} className={`option ${picked === o ? 'picked' : ''}`} onClick={() => setPicked(o)}>{o}</button>
            ))}
            {picked && <><p role="status">{config.quiz[i][1]}</p><button className="btn" onClick={() => { setI(i + 1); setPicked(''); }}>Next</button></>}
          </>
        )}
      </div>
      {done && <Link className="btn" to="/questions">One last thing</Link>}
    </>
  );
}
