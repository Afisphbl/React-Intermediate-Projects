function SideBar() {
  return (
    <aside className="dashboard-sidebar">
      <div className="sidebar-content">
        <SideBarHeader>AdminPanel</SideBarHeader>
        <NavItem title="Analytics">
          <span className="nav-icon">📊</span>
          <span className="nav-label">Analytics</span>
        </NavItem>
        <NavItem title="Users">
          <span className="nav-icon">👥</span>
          <span className="nav-label">Users</span>
        </NavItem>
        <NavItem title="Settings">
          <span className="nav-icon">⚙️</span>
          <span className="nav-label">Settings</span>
        </NavItem>
        <NavItem title="Messages">
          <span className="nav-icon">📨</span>
          <span className="nav-label">Messages</span>
        </NavItem>
      </div>
    </aside>
  );
}

const SideBarHeaderContainerStyle = {
  padding: "1rem",
  marginBottom: "1rem",
  borderBottom: "1px solid rgb(55, 65, 81)",
};

const SideBarHeaderSpanStyle = {
  fontWeight: "bold",
  fontSize: "1.2rem",
  color: "rgb(255, 255, 255)",
};

function SideBarHeader({ children }) {
  return (
    <div style={SideBarHeaderContainerStyle}>
      <span style={SideBarHeaderSpanStyle}>{children}</span>
    </div>
  );
}

function NavItem({ title, children }) {
  return (
    <div className="nav-item" title={title}>
      {children}
    </div>
  );
}

export default SideBar;
