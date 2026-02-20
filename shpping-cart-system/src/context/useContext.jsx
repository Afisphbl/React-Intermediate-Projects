import { createContext, useContext } from "react";

export const AppProvider = createContext({
  theme: true,
  products: [],
  onCart: [],
  cartOpen: false,
  totalCalculate: () => {},
  onUpdateProduct: () => {},
  onDecreaseProduct: () => {},
  onClearCart: () => {},
  onToggleCart: () => {},
  onDeleteProduct: () => {},
  onToggleTheme: () => {},
});

export function useAppData() {
  const context = useContext(AppProvider);

  if (!context) {
    console.log("Theme should be used inside themeProvider");
  }

  return context;
}
