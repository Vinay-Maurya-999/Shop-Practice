import React, { useContext } from "react";
import { shopeContext } from "../Components/Context/shopContext";
import CartDisign from "../Components/CartDisign";

const Cart = () => {
  const { CartItems } = useContext(shopeContext);

  return (
    <div className="h-[95%] grid grid-col-3">
      <CartDisign cartItems={CartItems} />
    </div>
  );
};
export default Cart;
