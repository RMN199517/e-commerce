import React from "react";
import { Link } from "react-router-dom";
import { CheckCircle } from "lucide-react";

function OrderSuccess() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4">
      <div className="bg-white shadow-md rounded-lg p-8 max-w-md w-full text-center">
        
        <CheckCircle size={64} className="mx-auto text-green-500 mb-4" />

        <h1 className="text-2xl font-bold mb-2">
          Order Successful!
        </h1>

        <p className="text-gray-600 mb-6">
          Thank you for your purchase. Your order has been placed successfully.
        </p>

        <div className="flex flex-col gap-3">
          <Link
            to="/"
            className="bg-black text-white py-2 rounded hover:bg-gray-800 transition"
          >
            Continue Shopping
          </Link>

          <Link
            to="/cart"
            className="border border-gray-300 py-2 rounded hover:bg-gray-100 transition"
          >
            View Cart
          </Link>
        </div>
      </div>
    </div>
  );
}

export default OrderSuccess;
