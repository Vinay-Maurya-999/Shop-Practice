import React, { useContext } from "react";
import { shopeContext } from "./Context/shopContext";

const Navbar = () => {
  let { setToggel } = useContext(shopeContext);
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        <h1 className="text-3xl font-extrabold text-indigo-600 cursor-pointer">
          Shop<span className="text-gray-900">Ease</span>
        </h1>

        <div className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          <a
            href="#"
            onClick={() => {
              setToggel(false);
            }}
            className="hover:text-indigo-600 transition duration-300"
          >
            Home
          </a>

          <a
            href="#"
            onClick={() => {
              setToggel(true);
            }}
            className="hover:text-indigo-600 transition duration-300"
          >
            Cart
          </a>
        </div>

        <button className="bg-indigo-600 text-white px-6 py-2 rounded-full font-semibold hover:bg-indigo-700 hover:scale-105 transition duration-300 shadow-lg">
          Login
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
