import { createContext, useContext } from "react";

export const ThemeSwitcher = createContext(null);
export const CardData = createContext(null);
export const NavItemData = createContext(null);

export function UseTheme() {
  const theme = useContext(ThemeSwitcher);

  if (!theme) {
    throw new Error("The theme should be used in ThemeSwitcher");
  }

  return theme;
}

export function useCardDate() {
  const card = useContext(CardData);

  if (!card) {
    throw new Error("The card should be used in CardData");
  }

  return card;
}

export function useNavItem() {
  const navItem = useContext(NavItemData);

  if (!navItem) {
    throw new Error("The navItem should be used in NavItemData");
  }

  return navItem;
}
