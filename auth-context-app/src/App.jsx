import { useEffect, useState } from "react";
import NavBar from "./components/NavBar";
import Content from "./content/Content";
import { IsLoggedIn } from "./context/IsLoggedIn";
import "./App.css";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(
    JSON.parse(localStorage.getItem("isLoggedIn")) || false,
  );

  const [isSignUp, setIsSignUp] = useState(
    JSON.parse(localStorage.getItem("isSignUp")) || false,
  );

  const [loginData, setLoginData] = useState(
    JSON.parse(localStorage.getItem("loginData")) || {
      email: "",
      password: "",
      userName: "",
    },
  );

  useEffect(() => {
    localStorage.setItem("isLoggedIn", JSON.stringify(isLoggedIn));
    localStorage.setItem("isSignUp", JSON.stringify(isSignUp));
  }, [isLoggedIn, isSignUp]);

  function handleLogin() {
    setIsLoggedIn(true);
  }

  function handleLogout() {
    setIsLoggedIn(false);
    setIsSignUp(true);
  }

  function toggleForm() {
    setIsSignUp((prev) => !prev);
    setIsLoggedIn((prev) => !prev);
  }

  function onSubmitHandler(data) {
    setLoginData(data);
    setIsSignUp(true);
    handleLogin();
  }

  return (
    <article className="App">
      <IsLoggedIn.Provider
        value={{
          isLoggedIn,
          isSignUp,
          loginData,
          onSubmitHandler,
          handleLogout,
          toggleForm,
        }}
      >
        <NavBar />
        <Content />
      </IsLoggedIn.Provider>
    </article>
  );
}

export default App;
