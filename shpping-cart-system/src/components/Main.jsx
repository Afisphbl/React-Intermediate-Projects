import OrderSummary from "./OrderSummary";
import ProductList from "./ProductList";

function Main() {
  return (
    <main className="main">
      <article className="main__layout">
        <ProductList />
        <OrderSummary />
      </article>
    </main>
  );
}

export default Main;
