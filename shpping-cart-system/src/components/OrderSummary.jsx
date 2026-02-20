import { useAppData } from "../context/useContext";
import Button from "./Button";
import "../styles/Checkout.css";

function OrderSummary() {
  const { onCart } = useAppData();
  return (
    <section className="main__checkout">
      <div className={`checkout ${onCart.length === 0 && "checkout--empty"}`}>
        {onCart.length !== 0 ? (
          <Summary onCart={onCart} />
        ) : (
          <div className="checkout__empty-state">
            <span className="checkout__empty-icon">🛍️</span>
            <h3>No items to checkout</h3>
            <span>
              Add products to your cart to see the order summary here.
            </span>
          </div>
        )}
      </div>
    </section>
  );
}

function Summary({ onCart }) {
  const { totalCalculate, onClearCart } = useAppData();
  const { sumQtn, totalPrice } = totalCalculate();
  return (
    <>
      <h1 className="checkout__title">Order Summary</h1>
      <div className="checkout__items">
        {onCart.map((cart) => (
          <OnCart key={cart.id} cart={cart} />
        ))}
        <div className="checkout__divider"></div>
        <div className="checkout__totals">
          <div className="checkout__total-row">
            <span>Total Items</span>
            <strong>{sumQtn}</strong>
          </div>
          <div className="checkout__total-row checkout__total-row--price">
            <span>Total Price</span>
            <strong>${totalPrice.toFixed(2)}</strong>
          </div>
        </div>
        <div className="checkout__actions">
          <Button
            className="checkout__btn checkout__btn--primary"
            label="Proceed to Payment"
          />
          <Button
            className="checkout__btn checkout__btn--danger"
            label="Clear"
            onClick={onClearCart}
          />
        </div>
      </div>
    </>
  );
}

function OnCart({ cart }) {
  const total = cart.price * cart.qtn;
  return (
    <div className="on-cart">
      <img className="on-cart-item__image" src={cart.image} alt={cart.title} />
      <div className="on-cart-item__details">
        <h1 className="on-cart-item__title">{cart.title}</h1>
        <p className="0n-cart-item__price">
          ${cart.price} x {cart.qtn}
        </p>

        <p style={{ float: "right" }}>${total.toFixed(2)}</p>
      </div>
    </div>
  );
}

export default OrderSummary;
