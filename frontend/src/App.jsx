import Quiz from "./components/pages/personality-quiz/Quiz";
import Results from "./components/pages/personality-quiz/Results";
import UserPersonal from "./components/pages/UserPersonal";
import Header from "./components/layout/Header";
import Footer from "./components/layout/Footer";
import About from "./components/pages/common/About";
import { Routes, Route, Navigate } from "react-router";
import { useState } from "react";
import { getAllUsers } from "./services/api";
import "./App.css";
import Home from "./components/pages/common/Home";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);

  function handleLogin() {
    getAllUsers()
      .then((users) => {
        const user = users.find((u) => u.id === 1); // For demonstration, take the user with id 1
        if (!user) {
          throw new Error("User not found");
        }

        setCurrentUser(user);
        setIsLoggedIn(true);
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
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
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/home" element={<Home />} />
        <Route 
          path="/quiz" 
          element={
            <Quiz currentUser={currentUser}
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
              <Navigate to="/home" replace />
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
