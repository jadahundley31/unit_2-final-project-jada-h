import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import {
  getAllPersonalities,
  updateUserPersonality,
} from "../../../services/api";
import "./personality-quiz.css";

const Quiz = ({ currentUser, isLoggedIn, handlePersonalityUpdate }) => {
  const [questions, setQuestions] = useState([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState("");
  const [scores, setScores] = useState({
    Adventurer: 0,
    Comedic: 0,
    Romantic: 0,
    Detective: 0,
    Horror: 0,
  });
  const [isComplete, setIsComplete] = useState(false);
  const navigate = useNavigate();
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`${import.meta.env.BASE_URL}mock-data/personalityQuestions.json`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to load file");
        }
        return response.json();
      })
      .then((jsonData) => {
        setQuestions(jsonData);
      })
      .catch(() => {
        setError("Unable to load the quiz. Please try again later.");
      });
  }, []);

  if (error) {
    return <p className="library-error">{error}</p>;
  }

  if (questions.length === 0) {
    return <p>Loading quiz...</p>;
  } else {
    const handleUserChoice = (choice) => {
      if (selectedCategory === "") {
        setSelectedCategory(choice.category);
        updateScore(choice);

        if (currentQuestion === questions.length - 1) {
          setIsComplete(true);
        }
      }
    }; //The object of whatever user chooses get passed into choice

    const handleNextQuestion = () => {
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion((previousQuestion) => {
          return previousQuestion + 1;
        });
        setSelectedCategory("");
      }
    };

    const updateScore = (choice) => {
      if (choice.category === "Adventurer") {
        setScores((prevScores) => {
          return {
            ...prevScores, //spread operator
            Adventurer: prevScores.Adventurer + 1,
          };
        });
      } else if (choice.category === "Comedic") {
        setScores((prevScores) => {
          return {
            ...prevScores,
            Comedic: prevScores.Comedic + 1,
          };
        });
      } else if (choice.category === "Romantic") {
        setScores((prevScores) => {
          return {
            ...prevScores,
            Romantic: prevScores.Romantic + 1,
          };
        });
      } else if (choice.category === "Detective") {
        setScores((prevScores) => {
          return {
            ...prevScores,
            Detective: prevScores.Detective + 1,
          };
        });
      } else if (choice.category === "Horror") {
        setScores((prevScores) => {
          return {
            ...prevScores,
            Horror: prevScores.Horror + 1,
          };
        });
      }
    };

    const handleGetResults = () => {
      if (isSaving) {
        return;
      }
      const result = calculateResults(scores);

      if (!isLoggedIn || !currentUser) {
        navigate("/results", { state: { result } });
        return;
      }

      setIsSaving(true);

      getAllPersonalities()
        .then((personalities) => {
          const matchingPersonality = personalities.find(
            (p) => p.personality === result,
          );

          if (!matchingPersonality) {
            throw new Error("Matching personality not found");
          }

          return updateUserPersonality(currentUser.id, matchingPersonality.id);
        })
        .then((updatedUser) => {
          handlePersonalityUpdate(updatedUser);
          navigate("/results", { state: { result } });
        })
        .catch(() => {
          navigate("/results", {
            state: {
              result,
              saveError: "Unable to save your personality result.",
            },
          });
        })
        .finally(() => {
          setIsSaving(false);
        });
    };

    const calculateResults = (scores) => {
      let highestScore = 0;
      let winningCategory = "";

      for (let key in scores) {
        if (scores[key] > highestScore) {
          highestScore = scores[key];
          winningCategory = key;
        }
      }
      return winningCategory;
    };

    return (
      <main className="quiz-page">
        <div className="quiz-container">
          <p className="quiz-progress">
            Question {currentQuestion + 1} of {questions.length}
          </p>

          <h2 className="quiz-question">
            {questions[currentQuestion].question}
          </h2>

          <div className="quiz-choices">
            {questions[currentQuestion].choices.map((choice) => {
              return (
                <button
                  key={choice.id}
                  className={
                    selectedCategory === choice.category
                      ? "selected-answer"
                      : ""
                  }
                  onClick={() => handleUserChoice(choice)}
                  disabled={selectedCategory !== ""}
                >
                  {choice.text}
                </button>
              );
            })}
          </div>

          <div className="quiz-navigation">
            {currentQuestion < questions.length - 1 && (
              <button
                onClick={handleNextQuestion}
                disabled={selectedCategory === ""}
              >
                Next Question
              </button>
            )}

            {isComplete && (
              <button onClick={handleGetResults} disabled={isSaving}>
                {isSaving ? "Saving..." : "Get Results"}
              </button>
            )}
          </div>
        </div>
      </main>
    );
  }
};

export default Quiz;
