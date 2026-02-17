import { createContext, useContext } from "react";

export const IsLoggedIn = createContext(null);

export function useIsLoggedIn() {
  const loggedIn = useContext(IsLoggedIn);

  if (!loggedIn) {
    throw new Error("useIsLoggedIn must be used within an IsLoggedInProvider");
  }
  return loggedIn;
}
