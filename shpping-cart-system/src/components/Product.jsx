import { useAppData } from "../context/useContext";
import Button from "./Button";

function Product({ product }) {
  const { onUpdateProduct } = useAppData();

  function onAddCart() {
    onUpdateProduct(product);
  }

  return (
    <section className="product-card">
      <div className="product-card__image-wrapper">
        <img
          className="product-card__image"
          src={product.image}
          alt={product.title}
        />
        <span className="product-card__category">{product.category}</span>
      </div>
      <div className="product-card__body">
        <h3 className="product-card__title">{product.title}</h3>
        <p className="product-card__price">${product.price}</p>
        <Button
          className={`product-card__btn ${product.qtn && "product-card__btn--added"}`}
          label={product.qtn ? `In Cart (${product.qtn})` : "Add to Cart"}
          onClick={onAddCart}
        />
      </div>
    </section>
  );
}

export default Product;
