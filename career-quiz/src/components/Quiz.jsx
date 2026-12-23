import { useState } from "react";

export default function Quiz({ quiz, onFinish }) {
  const [i, setI] = useState(0);
  const [totals, setTotals] = useState({});
  const q = quiz.questions[i];
  const total = quiz.questions.length;

  function pick(option) {
    const next = { ...totals };
    for (const [k, v] of Object.entries(option.pts)) next[k] = (next[k] || 0) + v;
    setTotals(next);
    if (i + 1 < total) {
      setI(i + 1);
    } else {
      onFinish(Object.entries(next).sort((a, b) => b[1] - a[1]));
    }
  }

  return (
    <div className="card">
      <div className="progress"><div style={{ width: (i / total) * 100 + "%" }} /></div>
      <p className="muted">Question {i + 1} of {total}</p>
      <h2>{q.text}</h2>
      <div className="options">
        {q.options.map((o) => (
          <button key={o.label} className="option" onClick={() => pick(o)}>{o.label}</button>
        ))}
      </div>
      {i > 0 && <button className="link" onClick={() => setI(i - 1)}>Back</button>}
    </div>
  );
}
