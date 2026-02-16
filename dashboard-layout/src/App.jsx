import { useState } from "react";
import Header from "./components/Header";
import SideBar from "./components/SideBar";
import Main from "./components/Main";
import { SideBarToggle } from "./components/Contex";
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
      <SideBarToggle.Provider value={{ isSidebarOpen, toggleSidebar }}>
        <Header />
        <SideBar />
        <Main />
      </SideBarToggle.Provider>
    </article>
  );
}

export default App;
