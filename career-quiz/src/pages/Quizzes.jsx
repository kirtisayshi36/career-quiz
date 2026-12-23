import { Link } from "react-router-dom";
import { quizzes } from "../data/quizzes";

export default function Quizzes({ results }) {
  return (
    <div>
      <h1>Quizzes</h1>
      <div className="grid">
        {Object.entries(quizzes).map(([id, q]) => (
          <div key={id} className="career">
            <h3>{q.title}</h3>
            <p>{q.desc}</p>
            <Link className="btn" to={"/quiz/" + id}>{results[id] ? "Retake" : "Start"}</Link>
            {results[id] && <Link className="btn secondary" to={"/result/" + id}>View result</Link>}
          </div>
        ))}
      </div>
    </div>
  );
}
