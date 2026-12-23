import { Link, Navigate, useParams } from "react-router-dom";
import { quizzes } from "../data/quizzes";
import { fields } from "../data/fields";

export default function Result({ results }) {
  const { id } = useParams();
  const quiz = quizzes[id];
  const sorted = results[id];
  if (!quiz || !sorted) return <Navigate to="/" />;

  const top = quiz.categories[sorted[0][0]];
  const max = sorted[0][1];
  const second = sorted[1] && quiz.categories[sorted[1][0]];
  const close = sorted[1] && max - sorted[1][1] <= 1;

  return (
    <div className="card">
      <p className="muted">Your top result</p>
      <h1>{top.name}</h1>
      <p>{top.blurb}</p>
      {close && <p className="note">Your top two results are very close, so check out both!</p>}

      <h3>Your score breakdown</h3>
      {sorted.map(([key, pts]) => (
        <div key={key} className="bar-row">
          <span>{quiz.categories[key].name}</span>
          <div className="bar"><div style={{ width: (pts / max) * 100 + "%" }} /></div>
        </div>
      ))}

      {id === "field" ? (
        <>
          <Link className="btn" to={"/field/" + sorted[0][0]}>See {top.name} careers</Link>
          {second && <Link className="btn secondary" to={"/field/" + sorted[1][0]}>Also try: {second.name}</Link>}
        </>
      ) : (
        <>
          <h3>Fields that fit this style</h3>
          {top.fields.map((f) => (
            <Link key={f} className="btn" to={"/field/" + f}>{fields[f].name}</Link>
          ))}
        </>
      )}
      <Link className="btn secondary" to="/quizzes">Take other quizzes</Link>
    </div>
  );
}
