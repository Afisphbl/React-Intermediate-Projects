import { useState } from "react";
import Header from "./components/Header";
import SideBar from "./components/SideBar";
import Main from "./components/Main";
import "./App.css";

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const toggleSidebar = () => {
    setIsSidebarOpen((is) => !is);
  };
  return (
    <article
      className={isSidebarOpen ? "dashboard" : "dashboard dashboard--collapsed"}
    >
      <Header isSidebarOpen={isSidebarOpen} onToggleSidebar={toggleSidebar} />
      <SideBar />
      <Main />
    </article>
  );
}

export default App;
