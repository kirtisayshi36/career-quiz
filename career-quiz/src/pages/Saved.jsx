import { fields } from "../data/fields";
import CareerCard from "../components/CareerCard";

export default function Saved({ saved, toggleSave }) {
  const all = Object.values(fields).flatMap((f) => f.careers);
  const list = all.filter((c) => saved.includes(c.title));
  return (
    <div>
      <h1>Saved Careers</h1>
      {list.length === 0 && <p>Nothing saved yet. Save careers from any field page.</p>}
      <div className="grid">
        {list.map((c) => (
          <CareerCard key={c.title} career={c} saved onToggleSave={() => toggleSave(c.title)} />
        ))}
      </div>
    </div>
  );
}
