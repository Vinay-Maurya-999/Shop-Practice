import React, { useContext } from "react";
import { shopeContext } from "./Context/shopContext";

const ProductCard = ({ product }) => {
  let { setCartItems } = useContext(shopeContext);

  function addCart() {
    setCartItems((prev) => [...prev, product]);
    alert("Product is adding in Cart");
  }

  return (
    <div className="w-72 bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden group">
      {/* Image */}
      <div className="h-64 bg-gray-100 flex items-center justify-center overflow-hidden">
        <img
          src={product.image}
          alt={product.title}
          className="h-52 object-contain group-hover:scale-110 transition-transform duration-300"
        />
      </div>

      <div className="p-5">
        <span className="inline-block bg-indigo-100 text-indigo-600 text-xs font-semibold px-3 py-1 rounded-full mb-3 capitalize">
          {product.category}
        </span>

        <h2 className="text-lg font-bold text-gray-800 line-clamp-2">
          {product.title}
        </h2>

        <p className="text-sm text-gray-500 mt-2 line-clamp-3">
          {product.description}
        </p>

        <div className="flex items-center justify-between mt-4">
          <span className="text-2xl font-bold text-indigo-600">
            ${product.price}
          </span>

          <div className="flex items-center gap-1">
            <span className="text-yellow-500">⭐</span>
            <span className="font-semibold">{product.rating.rate}</span>
            <span className="text-gray-500 text-sm">
              ({product.rating.count})
            </span>
          </div>
        </div>

        <button
          onClick={addCart}
          className="w-full mt-5 bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition-all duration-300"
        >
          Add to Cart
        </button>
      </div>
    </div>
  );
};

export default ProductCard;
