import { useState } from 'react';
import { motion } from 'framer-motion';
import config from '../config.js';
import ProgressBar from '../components/ProgressBar.jsx';
import { Particles } from '../components/FloatingHearts.jsx';
import { sendResponse } from '../services/responseService.js';

const cheers = ['You know him so well 💕', 'That made me smile 🌷', 'Keep going, sweetheart ✨', 'He is lucky to have you ❤️'];

export default function FinalQuestions() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const [error, setError] = useState('');
  const [state, setState] = useState('idle');
  const total = config.questions.length;
  const review = step === total;
  const [field, question, type = 'text', options, required] = config.questions[step] || [];
  const value = answers[field] || '';
  const set = (v) => { setAnswers({ ...answers, [field]: v }); setError(''); };

  function next(e) {
    e.preventDefault();
    if (required && !value.trim()) return setError('This one is needed, love.');
    setError(''); setStep(step + 1);
  }
  async function send() {
    if (!Object.values(answers).some((v) => v.trim())) return setError('Answer at least one question before sending.');
    setState('sending'); setError('');
    try { await sendResponse(answers); setState('sent'); }
    catch (err) { setState('idle'); setError(err.response?.data?.message || 'Could not send. Please try again.'); }
  }

  if (state === 'sent') return (
    <>
      <Particles className="fall confetti" count={80} items={['♥', '▮', '●', '✦']} />
      <div className="big-heart">💖</div>
      <h1>Thank you for making my world more beautiful. Happy Birthday, My Love! ❤️</h1>
    </>
  );

  return (
    <>
      <h1>Before You Go... I Have a Few Questions for You ❤️</h1>
      <p>Let's see how well you know the person who made this little world for you.</p>
      <p className="notice">Nothing is saved until you press Send. If you send, your answers are stored in a private database that I can read. Skipping is perfectly fine.</p>
      <div className="glass card">
        <ProgressBar value={step} max={total} />
        {review ? (
          <div>
            <h2>Your answers mean a lot to me. Thank you for being part of this little surprise. ❤️</h2>
            <button className="btn" disabled={state === 'sending'} onClick={send}>{state === 'sending' ? 'Sending…' : 'Send My Answers ❤️'}</button>
            <button className="ghost" onClick={() => setStep(total - 1)}>Previous</button>
          </div>
        ) : (
          <motion.form key={step} onSubmit={next} initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }}>
            <small>Question {step + 1} of {total}. {cheers[step % cheers.length]}</small>
            <h2 id="q">{question}</h2>
            {type === 'choice' && <div>{options.map((o) => <button type="button" key={o} className={`option ${value === o ? 'picked' : ''}`} onClick={() => set(o)}>{o}</button>)}</div>}
            {type === 'long'
              ? <textarea aria-labelledby="q" rows="4" maxLength="2000" value={value} onChange={(e) => set(e.target.value)} />
              : <input aria-labelledby="q" type={type === 'date' ? 'date' : 'text'} maxLength="2000" value={value} onChange={(e) => set(e.target.value)}
                  placeholder={type === 'choice' ? 'Or type another' : ''} />}
            <button type="button" className="ghost" disabled={!step} onClick={() => { setError(''); setStep(step - 1); }}>Previous</button>
            {!required && <button type="button" className="ghost" onClick={() => { set(''); setStep(step + 1); }}>Skip</button>}
            <button className="btn">Next</button>
          </motion.form>
        )}
        {error && <p className="error" role="alert">{error}</p>}
      </div>
    </>
  );
}
