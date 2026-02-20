import Button from "./Button";
import { useAppData } from "../context/useContext";
import "../styles/CartItem.css";

function CartItem({ product }) {
  const { onUpdateProduct, onDecreaseProduct, onDeleteProduct } = useAppData();
  return (
    <li className="cart-item">
      <img
        className="cart-item__image"
        src={product.image}
        alt={product.title}
      />
      <div className="cart-item__details">
        <h1 className="cart-item__title">{product.title}</h1>
        <p className="cart-item__price">${product.price}</p>

        <div className="cart-item__controls">
          <Button
            className="cart-item__qty-btn"
            label="-"
            onClick={() => onDecreaseProduct(product)}
          />
          <span className="cart-item__qty">{product.qtn}</span>
          <Button
            className="cart-item__qty-btn"
            label="+"
            onClick={() => onUpdateProduct(product)}
          />
        </div>
      </div>

      <Button
        className="cart-item__remove"
        icon="🗑"
        onClick={() => onDeleteProduct(product)}
      />
    </li>
  );
}

export default CartItem;
