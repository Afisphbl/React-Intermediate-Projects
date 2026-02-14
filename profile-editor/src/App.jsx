import React from "react";
import Header from "./components/Header";
import ProfileContainer from "./components/ProfileContainer";

import "./App.css";

function App() {
  return (
    <article className="App">
      <Header />
      <main>
        <ProfileContainer />
      </main>
    </article>
  );
}

export default App;
