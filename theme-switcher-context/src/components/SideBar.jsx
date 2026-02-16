function SideBar({ children }) {
  return (
    <aside className="sidebar">
      <p className="eyebrow">Navigation</p>
      {children}
    </aside>
  );
}

export default SideBar;
