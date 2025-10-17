import { useState } from "react";

function App() {





  const questions = [
    {
      questionText: "National animal",

      options: ["crow", "peacok", "rat", "tiger"],
      correctAnswer: "tiger",
    },
    {
      questionText: "national flower",
      options: ["rose", "lotus", "jasmine", "daisy"],
      correctAnswer: "lotus",
    },
    {
      questionText: "How is our prime minister?",
      options: [
        "Modiji",
        "Gandhiji",
        "Nethaji",
        "patel",
      ],
      correctAnswer: "Modiji",
    },
  ];

  const [current, setCurrent] = useState(0);

  const [score, setScore] = useState(0);


  const [showScore, setShowScore] = useState(false);


  const handleAnswer = (option) => {  


    if (option === questions[current].correctAnswer) {


      setScore(score + 1);

    }
    const next = current + 1;


    if (next < questions.length) {


      setCurrent(next);


    } else {


      setShowScore(true);
    }
  };

  return (
    <div>
      <h1>Simple React Quiz</h1>
      {showScore ? (
        <div>
          <h2>Your Score: {score} / {questions.length}</h2>
        </div>
      ) : (
        <div>
          <h3>{questions[current].questionText}</h3>
          {questions[current].options.map((option) => (
            <button key={option} onClick={() => handleAnswer(option)}>
              {option}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;
