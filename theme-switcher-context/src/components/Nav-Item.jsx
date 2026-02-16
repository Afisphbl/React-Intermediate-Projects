function NavItem({ item }) {
  return (
    <li>
      <button className="nav-item">
        <span className="nav-dot" data-active={item.active}></span>
        <span>{item.title}</span>
        {item.badge && <span className="nav-badge">{item.badge}</span>}
      </button>
    </li>
  );
}

export default NavItem;
