import { useParams, useNavigate, Navigate } from "react-router-dom";
import Quiz from "../components/Quiz";
import { quizzes } from "../data/quizzes";

export default function QuizPage({ saveResult }) {
  const { id } = useParams();
  const navigate = useNavigate();
  const quiz = quizzes[id];
  if (!quiz) return <Navigate to="/" />;
  return (
    <>
      <h1>{quiz.title}</h1>
      <Quiz
        key={id}
        quiz={quiz}
        onFinish={(sorted) => { saveResult(id, sorted); navigate("/result/" + id); }}
      />
    </>
  );
}
