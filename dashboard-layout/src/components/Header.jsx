function Header({ isSidebarOpen, onToggleSidebar }) {
  return (
    <header className="dashboard-header">
      <div className="header-content">
        <div>
          <Button
            text={isSidebarOpen ? "✕" : "☰"}
            className="sidebar-toggle"
            onClick={onToggleSidebar}
          />
          <span className="header-title">Analytics Overview</span>
        </div>
        <div className="header-actions">
          <Button text="🔍 Search" />
          <Button text="Logout" />
        </div>
      </div>
    </header>
  );
}

function Button({ text, className = "", onClick }) {
  return (
    <button className={className} onClick={onClick}>
      {text}
    </button>
  );
}

export default Header;
