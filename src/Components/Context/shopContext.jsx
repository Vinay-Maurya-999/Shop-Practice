import { createContext, useState } from "react";

export const shopeContext = createContext();

export const ShopeContextProvider = ({ children }) => {
  const [Toggel, setToggel] = useState(false);
  const [CartItems, setCartItems] = useState([]);
  return (
    <shopeContext.Provider
      value={{ Toggel, setToggel, CartItems, setCartItems }}
    >
      {children}
    </shopeContext.Provider>
  );
};
