import { Link } from "react-router-dom";

export default function Home({ user, results }) {
  const done = results.field;
  return (
    <div className="card center">
      <h1>Welcome, {user}!</h1>
      {done ? (
        <>
          <p>You already took the quiz. Jump back to your field or retake it.</p>
          <Link className="btn" to={"/field/" + results.field[0][0]}>Go to my field</Link>
          <Link className="btn secondary" to="/quiz/field">Retake quiz</Link>
        </>
      ) : (
        <>
          <p>Take a quick quiz to find your best-fit field of business.</p>
          <Link className="btn" to="/quiz/field">Take the quiz</Link>
        </>
      )}
      <Link className="btn secondary" to="/explore">Explore all careers</Link>
    </div>
  );
}
