import React, { useContext } from "react";
import { shopeContext } from "../Components/Context/shopContext";
import CartDisign from "../Components/CartDisign";

const Cart = () => {
  const { CartItems } = useContext(shopeContext);
  return (
    <div className="h-[95%] grid grid-col-3">
      {CartItems.map((val, idx) => {
        return <CartDisign cartItems={val} key={idx} />;
      })}
    </div>
  );
};
export default Cart;
