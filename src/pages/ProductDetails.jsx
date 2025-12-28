import React from "react";
import { Link, useParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import products from "../productsContent";
import { ShoppingCart } from "lucide-react";
import { addToCart } from "../features/cart/cartSlice";

function ProductDetails() {
  const { id } = useParams();
  const dispatch = useDispatch();

  const product = products.find(
    (item) => item.id === Number(id)
  );

  if (!product) {
    return <p className="text-center">Product not found</p>;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <Link to="/" className="mb-8 inline-block text-blue-600">
        ← Back to Products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <div className="shadow-md p-4 rounded">
          <img src={product.image} alt={product.title} className="w-full" />
        </div>

        <div>
          <h1 className="text-3xl font-bold mb-4">
            {product.title}
          </h1>

          <p className="text-gray-600 mb-6">
            {product.description}
          </p>

          <div className="mb-6">
            <span className="text-3xl font-bold">
              Rp{product.price}
            </span>
          </div>

          <div className="mb-6">
            <h3 className="font-semibold mb-2">Category</h3>
            <p className="text-gray-500">{product.category}</p>
          </div>

          {/* ✅ ADD TO CART BENAR */}
          <button
            onClick={() => dispatch(addToCart(product))}
            className="flex items-center gap-2 bg-black text-white px-6 py-2 rounded hover:bg-gray-800"
          >
            <ShoppingCart size={18} />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
