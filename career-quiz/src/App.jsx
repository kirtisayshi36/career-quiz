import { Routes, Route, Link } from "react-router-dom";
import useLocalState from "./useLocalState";
import Login from "./pages/Login";
import Home from "./pages/Home";
import QuizPage from "./pages/QuizPage";
import Result from "./pages/Result";
import FieldPage from "./pages/FieldPage";
import Explore from "./pages/Explore";
import Quizzes from "./pages/Quizzes";
import Saved from "./pages/Saved";

export default function App() {
  const [user, setUser] = useLocalState("user", null);
  const [results, setResults] = useLocalState("results", {});
  const [saved, setSaved] = useLocalState("saved", []);

  const saveResult = (id, sorted) => setResults({ ...results, [id]: sorted });
  const toggleSave = (title) =>
    setSaved(saved.includes(title) ? saved.filter((t) => t !== title) : [...saved, title]);

  if (!user) return <main><Login onLogin={setUser} /></main>;

  return (
    <>
      <nav>
        <Link to="/" className="brand">PathFinder</Link>
        <Link to="/explore">Explore</Link>
        <Link to="/quizzes">Quizzes</Link>
        <Link to="/saved">Saved ({saved.length})</Link>
        <button className="link" onClick={() => { setUser(null); setResults({}); setSaved([]); }}>Log out</button>
      </nav>
      <main>
        <Routes>
          <Route path="/" element={<Home user={user} results={results} />} />
          <Route path="/quiz/:id" element={<QuizPage saveResult={saveResult} />} />
          <Route path="/result/:id" element={<Result results={results} />} />
          <Route path="/field/:key" element={<FieldPage saved={saved} toggleSave={toggleSave} />} />
          <Route path="/explore" element={<Explore saved={saved} toggleSave={toggleSave} />} />
          <Route path="/quizzes" element={<Quizzes results={results} />} />
          <Route path="/saved" element={<Saved saved={saved} toggleSave={toggleSave} />} />
        </Routes>
      </main>
    </>
  );
}
