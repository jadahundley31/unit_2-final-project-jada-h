import Quiz from "./components/pages/personality-quiz/Quiz";
import Results from "./components/pages/personality-quiz/Results";
import UserPersonal from "./components/pages/UserPersonal";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import About from "./components/pages/common/About";
import { Routes, Route, Navigate } from "react-router";
import { useState } from "react";
import { getAllUsers } from "./services/api";
import Home from "./components/pages/common/Home";
import FeedbackMessage from "./components/shared-components/FeedbackMessage";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [feedback, setFeedback] = useState(null);

  function handleLogin() {
    setFeedback(null);

    getAllUsers()
      .then((users) => {
        const user = users.find((u) => u.id === 1);

        if (!user) {
          throw new Error("User not found");
        }

        setCurrentUser(user);
        setIsLoggedIn(true);
      })
      .catch(() => {
        setFeedback({
          type: "error",
          message: "Unable to log in. Please try again later.",
        });
      });
  }

  function handleLogout() {
    setCurrentUser(null);
    setIsLoggedIn(false);
  }

  function handlePersonalityUpdate(updatedUser) {
    setCurrentUser((previousUser) => {
      if (previousUser && previousUser.id === updatedUser.id) {
        return updatedUser;
      }
      return previousUser;
    });
  }

  return (
    <div>
      <Header
        isLoggedIn={isLoggedIn}
        currentUser={currentUser}
        handleLogin={handleLogin}
        handleLogout={handleLogout}
      />

      <FeedbackMessage feedback={feedback} setFeedback={setFeedback} />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route
          path="/quiz"
          element={
            <Quiz
              currentUser={currentUser}
              isLoggedIn={isLoggedIn}
              handlePersonalityUpdate={handlePersonalityUpdate}
            />
          }
        />
        <Route path="/about" element={<About />} />
        <Route
          path="/results"
          element={
            <Results currentUser={currentUser} isLoggedIn={isLoggedIn} />
          }
        />
        <Route
          path="/user"
          element={
            isLoggedIn ? (
              <UserPersonal currentUser={currentUser} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />{" "}
        {/* replace prevents user from going back to /user after logging out */}
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
