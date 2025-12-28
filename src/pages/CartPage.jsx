import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";
import { addToCart, decreaseQty } from "../features/cart/cartSlice";

function CartPage() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);

  const total = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  /* =========================
     EMPTY CART
  ========================== */
  if (cartItems.length === 0) {
    return (
      <div className="container mx-auto px-4 py-8 text-center">
        <h2 className="text-2xl font-bold mb-2">Your Cart is Empty</h2>
        <p className="text-gray-600 mb-6">
          Add some products to your cart to see them here
        </p>

        <Link
          to="/"
          className="inline-block bg-black text-white px-6 py-2 rounded hover:bg-gray-800"
        >
          Continue Shopping
        </Link>
      </div>
    );
  }

  /* =========================
     CART WITH ITEMS
  ========================== */
  return (
    <div className="container mx-auto px-4 py-8">
      <h2 className="text-2xl font-bold mb-8">Shopping Cart</h2>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* ================= CART ITEMS ================= */}
        <div className="lg:col-span-2 shadow-md p-4 rounded-md bg-white">
          {cartItems.map((item) => (
            <div
              key={item.id}
              className="flex items-center justify-between border-b py-4 gap-4"
            >
              {/* IMAGE */}
              <img
                src={item.image}
                alt={item.title}
                className="w-20 h-20 object-contain"
              />

              {/* INFO */}
              <div className="flex-1">
                <h4 className="font-semibold">{item.title}</h4>
                <p className="text-gray-500 text-sm">Rp{item.price}</p>
              </div>

              {/* QUANTITY CONTROLS */}
              <div className="flex items-center gap-2">
                <button
                  onClick={() => dispatch(decreaseQty(item.id))}
                  className="px-3 py-1 border rounded hover:bg-gray-100"
                >
                  −
                </button>

                <span className="w-6 text-center font-medium">
                  {item.quantity}
                </span>

                <button
                  onClick={() => dispatch(addToCart(item))}
                  className="px-3 py-1 border rounded hover:bg-gray-100"
                >
                  +
                </button>
              </div>

              {/* ITEM TOTAL */}
              <span className="font-semibold w-20 text-right">
                Rp{item.price * item.quantity}
              </span>
            </div>
          ))}
        </div>

        {/* ================= ORDER SUMMARY ================= */}
        <div className="lg:col-span-1">
          <div className="bg-white shadow-md p-6 rounded-md">
            <h3 className="text-xl font-bold mb-4">Order Summary</h3>

            <div className="space-y-2 mb-6">
              <div className="flex justify-between">
                <span>Subtotal</span>
                <span>Rp{total}</span>
              </div>

              <div className="flex justify-between">
                <span>Shipping</span>
                <span>Free</span>
              </div>

              <div className="flex justify-between border-t pt-2 font-bold">
                <span>Total</span>
                <span>Rp{total}</span>
              </div>
            </div>

            {/* ✅ NAVIGASI CHECKOUT BENAR */}
            <Link
              to="/checkout"
              className="block w-full text-center bg-black text-white py-2 rounded hover:bg-gray-800"
            >
              Proceed to Checkout
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}

export default CartPage;
