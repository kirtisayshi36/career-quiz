import { useState } from "react";
import { Link } from "react-router-dom";
import { fields } from "../data/fields";
import CareerCard from "../components/CareerCard";

export default function Explore({ saved, toggleSave }) {
  const [search, setSearch] = useState("");
  const [hiddenOnly, setHiddenOnly] = useState(false);

  const all = Object.values(fields).flatMap((f) => f.careers.map((c) => ({ ...c, field: f.name })));
  const shown = all.filter((c) =>
    (c.title + " " + c.desc + " " + c.field).toLowerCase().includes(search.toLowerCase()) &&
    (!hiddenOnly || c.hidden)
  );

  return (
    <div>
      <h1>Explore All Careers</h1>
      <div className="chips">
        {Object.entries(fields).map(([k, f]) => (
          <Link key={k} className="chip" to={"/field/" + k}>{f.emoji} {f.name}</Link>
        ))}
      </div>
      <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search careers..." />
      <label className="check">
        <input type="checkbox" checked={hiddenOnly} onChange={(e) => setHiddenOnly(e.target.checked)} />
        Show only hidden-gem careers
      </label>
      <div className="grid">
        {shown.map((c) => (
          <CareerCard key={c.title} career={c} saved={saved.includes(c.title)} onToggleSave={() => toggleSave(c.title)} />
        ))}
      </div>
    </div>
  );
}
