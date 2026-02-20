import { useEffect, useState } from "react";
import Header from "./components/Header";
import Main from "./components/Main";
import productsData from "./Data/ProductData";
import CartSideBar from "./components/CartSideBar";
import { AppProvider } from "./context/useContext";
import "./styles/App.css";

function App() {
  const [products, setProduct] = useState(() => {
    const saved = localStorage.getItem("products");
    return saved ? JSON.parse(saved) : productsData;
  });
  const [theme, setTheme] = useState(() => {
    const saved = localStorage.getItem("theme");
    return saved ? JSON.parse(saved) : true;
  });
  const onCart = products.filter((p) => p.qtn > 0);
  const [cartOpen, setCartOpen] = useState(false);

  function onToggleTheme() {
    setTheme((t) => !t);
  }

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem("theme", JSON.stringify(theme));
    document.documentElement.dataset.theme = theme ? "light" : "dark";
  }, [theme]);

  function onToggleCart() {
    setCartOpen((c) => !c);
  }

  function totalCalculate() {
    const sumQtn = onCart.reduce((acc, p) => acc + p.qtn, 0);
    const totalPrice = onCart.reduce((acc, p) => acc + p.price * p.qtn, 0);
    return { sumQtn, totalPrice };
  }

  function onUpdateProduct(product) {
    setProduct((prev) =>
      prev.map((p) => (p.id === product.id ? { ...p, qtn: p.qtn + 1 } : p)),
    );
  }

  function onDecreaseProduct(product) {
    setProduct((prev) =>
      prev.map((p) => (p.id === product.id ? { ...p, qtn: p.qtn - 1 } : p)),
    );
  }

  function onDeleteProduct(product) {
    setProduct((prev) =>
      prev.map((p) => (p.id === product.id ? { ...p, qtn: 0 } : p)),
    );
  }

  function onClearCart() {
    setProduct((prev) => prev.map((p) => ({ ...p, qtn: 0 })));
  }

  return (
    <article className="app">
      <AppProvider.Provider
        value={{
          products,
          onCart,
          cartOpen,
          totalCalculate,
          onUpdateProduct,
          onDecreaseProduct,
          onClearCart,
          onToggleCart,
          onDeleteProduct,
          onToggleTheme,
        }}
      >
        <Header theme={theme} />
        <Main />
        <CartSideBar />
      </AppProvider.Provider>
    </article>
  );
}

export default App;
