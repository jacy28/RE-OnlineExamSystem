import { useState, useEffect } from "react";
import { questions } from "../data/questions";
import { useForm } from "../hooks/useForm";

const Exam = () => {
  const [currentQ, setCurrentQ] = useState(0);
  const [timeLeft, setTimeLeft] = useState(questions[0].timeLimit);
  const { values, handleChange, setValues } = useForm({});
  const [score, setScore] = useState(0);

  // Countdown Timer
  useEffect(() => {
    setTimeLeft(questions[currentQ].timeLimit);
    const timer = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) {
          nextQuestion();
          return questions[currentQ].timeLimit;
        }
        return t - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [currentQ]);

  // Auto-Save Answers Every 30s
  useEffect(() => {
    const autosave = setInterval(() => {
      console.log("Auto-saving progress:", values);
      localStorage.setItem("examProgress", JSON.stringify(values));
    }, 30000);
    return () => clearInterval(autosave);
  }, [values]);

  const nextQuestion = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ(currentQ + 1);
    } else {
      submitExam();
    }
  };

  const submitExam = () => {
    let calculated = 0;
    questions.forEach((q) => {
      if (values[q.id] === q.answer) calculated++;
    });
    setScore(calculated);
    alert(`Exam submitted! Score: ${calculated}/${questions.length}`);
  };

  const q = questions[currentQ];

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg w-full max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Question {currentQ + 1}</h2>
      <p className="mb-2">{q.question}</p>
      <p className="text-sm text-gray-500 mb-4">Time Left: {timeLeft}s</p>

      <div className="flex flex-col gap-2">
        {q.options.map((opt) => (
          <label
            key={opt}
            className={`p-2 rounded border cursor-pointer ${
              values[q.id] === opt ? "bg-blue-500 text-white" : "bg-gray-100"
            }`}
          >
            <input
              type="radio"
              name={q.id}
              value={opt}
              checked={values[q.id] === opt}
              onChange={handleChange}
              className="hidden"
            />
            {opt}
          </label>
        ))}
      </div>

      <div className="mt-6 flex justify-between">
        <button
          onClick={nextQuestion}
          className="bg-blue-600 px-4 py-2 text-white rounded"
        >
          {currentQ < questions.length - 1 ? "Next" : "Submit"}
        </button>
      </div>

      {score > 0 && (
        <p className="mt-4 font-semibold text-green-600">
          Final Score: {score}/{questions.length}
        </p>
      )}
    </div>
  );
};

export default Exam;
