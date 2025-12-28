import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { setSearchTerm } from "../../features/products/ProductSlice";
import { ShoppingCart } from "lucide-react";

function Navbar() {
  const [open, setOpen] = useState(false);
  const dispatch = useDispatch();

  const searchTerm = useSelector((state) => state.product.searchTerm);
  const cartItems = useSelector((state) => state.cart.items);

  const itemCount = cartItems.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const handleMobileSearch = (e) => {
    dispatch(setSearchTerm(e.target.value));
  };

  return (
    <header className="sticky top-0 z-50 bg-white shadow-md">
      <nav className="container mx-auto px-4">
        <div className="flex h-16 items-center justify-between gap-4">

          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-blue-600">
            ShopNow
          </Link>

          {/* Search - Desktop */}
          <div className="hidden md:flex flex-1 max-w-md mx-4">
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => dispatch(setSearchTerm(e.target.value))}
              className="w-full rounded-md border px-4 py-2 focus:ring-2 focus:ring-blue-500"
            />
          </div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex items-center gap-6 font-medium">
            <li><Link to="/" className="hover:text-blue-600">Home</Link></li>
            <li><Link to="/about" className="hover:text-blue-600">About</Link></li>
            <li><Link to="/faq" className="hover:text-blue-600">FAQs</Link></li>
            <li><Link to="/contact" className="hover:text-blue-600">Contact</Link></li>
          </ul>

          {/* Right Actions */}
          <div className="hidden md:flex items-center gap-4">
            <Link to="/cart" className="relative">
              <ShoppingCart
                size={28}
                className="border border-blue-600 text-blue-600 p-2 rounded-md hover:bg-blue-600 hover:text-white transition"
              />
              {itemCount > 0 && (
                <span className="absolute -top-2 -right-2 flex items-center justify-center bg-blue-600 text-white text-xs rounded-full w-5 h-5">
                  {itemCount}
                </span>
              )}
            </Link>

            <Link
              to="/login"
              className="border border-blue-600 text-blue-600 px-4 py-1.5 rounded-md hover:bg-blue-600 hover:text-white transition"
            >
              Sign In
            </Link>
          </div>

          {/* Mobile Button */}
          <button
            className="md:hidden text-2xl"
            onClick={() => setOpen(!open)}
          >
            ☰
          </button>
        </div>

        {/* Mobile Menu */}
        {open && (
          <div className="md:hidden pb-4 space-y-4">

            {/* Search - Mobile */}
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={handleMobileSearch}
              className="w-full rounded-md border px-4 py-2 focus:outline-none"
            />

            <ul className="flex flex-col gap-4 font-medium">
              <li><Link to="/" onClick={() => setOpen(false)}>Home</Link></li>
              <li><Link to="/about" onClick={() => setOpen(false)}>About</Link></li>
              <li><Link to="/faq" onClick={() => setOpen(false)}>FAQs</Link></li>
              <li><Link to="/contact" onClick={() => setOpen(false)}>Contact</Link></li>
              <li className="flex gap-4 mt-2">
                <Link to="/login" className="text-blue-600">Sign In</Link>
                <Link to="/cart">🛒 Cart ({itemCount})</Link>
              </li>
            </ul>
          </div>
        )}
      </nav>
    </header>
  );
}

export default Navbar;
