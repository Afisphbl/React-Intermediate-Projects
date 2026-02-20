import Product from "./Product";
import "../styles/ProductList.css";
import { useAppData } from "../context/useContext";

function ProductList() {
  const { products } = useAppData();
  return (
    <article className="product-list ">
      <h1 className="product-list__title">Our Products</h1>
      <section className="product-list__grid">
        {products.map((product) => (
          <Product key={product.id} product={product} />
        ))}
      </section>
    </article>
  );
}

export default ProductList;
