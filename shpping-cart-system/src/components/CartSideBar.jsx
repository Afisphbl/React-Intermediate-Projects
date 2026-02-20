import Button from "./Button";
import CartItem from "./CartItem";
import { useAppData } from "../context/useContext";
import "../styles/CartSideBar.css";

function CartSideBar() {
  const { onCart, cartOpen, totalCalculate, onToggleCart } = useAppData();
  const { sumQtn, totalPrice } = totalCalculate();
  return (
    <>
      <div
        className={`cart-overlay ${cartOpen && "cart-overlay--visible"}`}
        onClick={onToggleCart}
      ></div>
      <aside className={`cart-sidebar ${cartOpen && "cart-sidebar--open"}`}>
        <CartHeader sumQtn={sumQtn} onToggleCart={onToggleCart} />
        <CartBody onCart={onCart} />
        <CartFooter sumQtn={sumQtn} totalPrice={totalPrice} />
      </aside>
    </>
  );
}

function CartHeader({ sumQtn, onToggleCart }) {
  return (
    <header className="cart-sidebar__header">
      <h2 className="cart-sidebar__title">
        Your Cart
        <span className="cart-sidebar__badge">{sumQtn}</span>
      </h2>

      <Button
        className="cart-sidebar__close"
        label="✕"
        onClick={onToggleCart}
      />
    </header>
  );
}

function CartBody({ onCart }) {
  return (
    <div className="cart-sidebar__body">
      {onCart.length === 0 && (
        <div className="cart-sidebar__empty">
          <span className="cart-sidebar__empty-icon">🛒</span>
          <p>Your cart is empty</p>
          <small>Add some products to get started!</small>
        </div>
      )}
      <ul className="cart-sidebar__list">
        {onCart.map((product) => (
          <CartItem key={product.id} product={product} />
        ))}
      </ul>
    </div>
  );
}

function CartFooter({ sumQtn, totalPrice }) {
  return (
    <footer className="cart-sidebar__footer">
      <div className="cart-sidebar__subtotal">
        <span>
          Subtotal
          {sumQtn !== 0 && ` (${sumQtn} ${sumQtn === 1 ? "Item" : "Items"})`}
        </span>
        <strong>${totalPrice.toFixed(2)}</strong>
      </div>
    </footer>
  );
}

export default CartSideBar;
