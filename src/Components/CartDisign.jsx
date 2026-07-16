import React from "react";

const CartDisign = ({ cartItems = [] }) => {
  const items = Array.isArray(cartItems) ? cartItems : [cartItems].filter(Boolean);
  const total = items.reduce((sum, item) => sum + Number(item?.price || 0), 0);

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>

      <div className="grid lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2 space-y-5">
          {items.length === 0 ? (
            <div className="bg-white rounded-xl shadow p-10 text-center text-gray-500">
              Your cart is empty 🛒
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-xl shadow-md p-5 flex flex-col sm:flex-row gap-5 items-center"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-28 h-28 object-contain"
                />

                <div className="flex-1">
                  <h2 className="font-semibold text-lg line-clamp-2">
                    {item.title}
                  </h2>

                  <p className="text-sm text-gray-500 mt-1 capitalize">
                    {item.category}
                  </p>

                  <div className="flex items-center gap-1 mt-2">
                    ⭐<span>{item.rating.rate}</span>
                    <span className="text-gray-500">({item.rating.count})</span>
                  </div>

                  <p className="text-2xl font-bold text-indigo-600 mt-3">
                    ${item.price}
                  </p>
                </div>

                {/* Quantity */}
                <div className="flex items-center gap-3">
                  <button className="w-9 h-9 rounded-full bg-gray-200 hover:bg-gray-300">
                    −
                  </button>

                  <span className="font-semibold text-lg">1</span>

                  <button className="w-9 h-9 rounded-full bg-indigo-600 text-white hover:bg-indigo-700">
                    +
                  </button>
                </div>

                <button className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg">
                  Remove
                </button>
              </div>
            ))
          )}
        </div>

        {/* Order Summary */}
        <div className="bg-white rounded-xl shadow-md p-6 h-fit sticky top-6">
          <h2 className="text-2xl font-bold mb-6">Order Summary</h2>

          <div className="flex justify-between mb-3">
            <span>Items</span>
            <span>{items.length}</span>
          </div>

          <div className="flex justify-between mb-3">
            <span>Shipping</span>
            <span className="text-green-600">Free</span>
          </div>

          <div className="border-t pt-4 flex justify-between text-xl font-bold">
            <span>Total</span>
            <span>${total.toFixed(2)}</span>
          </div>

          <button className="w-full mt-6 bg-indigo-600 hover:bg-indigo-700 text-white py-3 rounded-xl font-semibold transition">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartDisign;
