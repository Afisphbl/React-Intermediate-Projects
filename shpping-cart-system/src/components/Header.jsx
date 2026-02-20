import Button from "./Button";
import { useAppData } from "../context/useContext";

function Header({ theme }) {
  const { onToggleTheme } = useAppData();
  const { totalCalculate, onToggleCart } = useAppData();
  const { sumQtn } = totalCalculate();
  return (
    <header className="header">
      <section className="header__inner">
        <div className="header__brand">
          <span className="header__logo">🛒</span>
          <span className="header__name">ShopCart</span>
        </div>
        <div className="header__actions">
          <Button
            className="theme-toggle"
            icon={theme ? "🌙" : "☀️"}
            label={theme ? "Dark" : "Light"}
            onClick={onToggleTheme}
          />

          <Button
            className="header__cart-btn"
            icon="🛍️"
            label="Cart"
            count={sumQtn}
            onClick={onToggleCart}
          />
        </div>
      </section>
    </header>
  );
}

export default Header;
