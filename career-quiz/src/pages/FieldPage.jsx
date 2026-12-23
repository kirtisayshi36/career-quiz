import { Link, Navigate, useParams } from "react-router-dom";
import { fields } from "../data/fields";
import CareerCard from "../components/CareerCard";

export default function FieldPage({ saved, toggleSave }) {
  const { key } = useParams();
  const field = fields[key];
  if (!field) return <Navigate to="/explore" />;

  return (
    <div>
      <h1>{field.emoji} {field.name}</h1>
      <p>{field.blurb}</p>
      <div className="grid">
        {field.careers.map((c) => (
          <CareerCard key={c.title} career={c} saved={saved.includes(c.title)} onToggleSave={() => toggleSave(c.title)} />
        ))}
      </div>
      <div className="actions">
        <Link className="btn" to="/explore">View more careers</Link>
        <Link className="btn secondary" to="/quizzes">Take other quizzes</Link>
      </div>
    </div>
  );
}
