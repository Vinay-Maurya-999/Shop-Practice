import React, { useContext, useEffect, useState } from "react";
import Navbar from "./Components/Navbar";
import axios from "axios";
import ProductCard from "./Components/ProductCard";
import Cart from "./Pages/Cart";
import { shopeContext } from "./Components/Context/shopContext";

const App = () => {
  let { Toggel, CartItems } = useContext(shopeContext);
  const [Product, setProduct] = useState([]);

  const api = async () => {
    try {
      const res = await axios.get("https://fakestoreapi.com/products");
      setProduct(res.data || []);
    } catch (error) {
      console.log("API ----->>>", error);
    }
  };

  useEffect(() => {
    api();
  }, []);

  return (
    <div className="h-screen flex flex-col p-3 gap-4">
      <div>
        <Navbar />
      </div>

      <div className="grid grid-cols-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
        {Toggel ? (
          <Cart />
        ) : (
          Product.map((val) => {
            return <ProductCard product={val} key={val.id} />;
          })
        )}
      </div>
    </div>
  );
};

export default App;
