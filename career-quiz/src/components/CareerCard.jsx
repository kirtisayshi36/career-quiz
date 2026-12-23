export default function CareerCard({ career, saved, onToggleSave }) {
  return (
    <div className="career">
      <div className="row">
        <h3>{career.title}</h3>
        {career.hidden && <span className="badge">Hidden gem</span>}
      </div>
      <p>{career.desc}</p>
      <p className="muted"><b>Education:</b> {career.education}</p>
      <p className="muted"><b>Skills:</b> {career.skills.join(", ")}</p>
      <button className={saved ? "btn secondary" : "btn"} onClick={onToggleSave}>
        {saved ? "Saved ✓" : "Save career"}
      </button>
    </div>
  );
}
