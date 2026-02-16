import { useState, useEffect } from "react";
import Header from "./components/Header";
import SideBar from "./components/SideBar";
import NavList from "./components/Nav-List";
import Main from "./components/Content";
import MainLayout from "./components/MainLayout";
import { ThemeSwitcher, CardData, NavItemData } from "./context/ThemeSwithcher";
import "./App.css";

const navItems = [
  {
    active: true,
    title: "OverView",
    badge: "Light active",
  },
  {
    active: false,
    title: "Component",
  },
  {
    active: false,
    title: "Settings",
  },
];

function App() {
  const [theme, setTheme] = useState("light");

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  const cards = [
    {
      id: crypto.randomUUID(),
      title: "Global theme context",
      description:
        "Theme state is owned once in the provider and shared everywhere without props.",
      tag: "Context",
    },
    {
      id: crypto.randomUUID(),
      title: "Toggle from anywhere",
      description:
        "Any component can flip the mode using the shared toggle handler.",
      tag: "Actions",
      action: (
        <button className="ghost-button" onClick={toggleTheme}>
          Toggle theme
        </button>
      ),
    },
    {
      id: crypto.randomUUID(),
      title: "Persisted choice",
      description:
        "LocalStorage keeps your selection so refreshes stay in sync.",
      tag: "Persistence",
    },
  ];

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);

  return (
    <ThemeSwitcher.Provider value={{ theme, toggleTheme }}>
      <article className="app-shell" data-theme={theme}>
        <section className="layout">
          <Header />
          <Main>
            <SideBar>
              <NavItemData.Provider value={navItems}>
                <NavList />
              </NavItemData.Provider>
            </SideBar>

            <CardData.Provider value={cards}>
              <MainLayout />
            </CardData.Provider>
          </Main>
        </section>
      </article>
    </ThemeSwitcher.Provider>
  );
}

export default App;
