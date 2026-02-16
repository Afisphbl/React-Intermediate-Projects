import { UseTheme } from "../context/ThemeSwithcher";

function Header() {
  const { theme, toggleTheme } = UseTheme();
  return (
    <header className="header">
      <div>
        <p className="eyebrow">Context API Demo</p>
        <h1 className="title">Theme Switcher</h1>
      </div>

      <div className="toggle" onClick={toggleTheme}>
        <span
          className="toggle-thumb"
          data-active={theme === "dark" && "true"}
        ></span>
        <span className="toggle-label">
          {theme.charAt(0).toUpperCase() + theme.slice(1)} Mode
        </span>
      </div>
    </header>
  );
}

export default Header;
