"use client";
import React, { useState } from "react";

const Quantity = () => {
  const [quantity, setQuantity] = useState(1);
  const increment = () => setQuantity((prev) => prev + 1);
  const decrement = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));
  return (
    <>
      {/* Quantity Selector */}
      <div className="mt-8 flex items-center gap-4">
        <span className="text-gray-700 font-medium">Quantity:</span>
        <div className="flex items-center border rounded-lg overflow-hidden">
          <button
            onClick={decrement}
            className="px-3 py-1 bg-gray-200 hover:bg-gray-300 transition"
          >
            -
          </button>
          <span className="px-4 py-1">{quantity}</span>
          <button
            onClick={increment}
            className="px-3 py-1 bg-gray-200 hover:bg-gray-300 transition"
          >
            +
          </button>
        </div>
      </div>
    </>
  );
};

export default Quantity;
