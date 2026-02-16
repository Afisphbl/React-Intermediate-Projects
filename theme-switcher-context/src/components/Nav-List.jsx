import { useNavItem } from "../context/ThemeSwithcher";
import NavItem from "./Nav-Item";

function NavList() {
  const navItem = useNavItem();
  return (
    <ul className="nav-list">
      {navItem.map((item) => {
        return <NavItem key={item.title} item={item} />;
      })}
    </ul>
  );
}

export default NavList;
