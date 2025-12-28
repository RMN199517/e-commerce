import React, { useState } from "react";
import { useSelector } from "react-redux";
import ProductGrid from "../assets/components/ProductGrid";
import products from "../productsContent";

const categories = ["All", "Graphic Card", "Laptop", "Monitor", "Wifi"];

function Home() {
  const [activeCategory, setActiveCategory] = useState("All");
  const searchTerm = useSelector((state) => state.product.searchTerm);

  const filteredProducts = products.filter((product) => {
    const matchCategory =
      activeCategory === "All" ||
      product.category === activeCategory;

    const matchSearch =
      product.title.toLowerCase().includes(searchTerm.toLowerCase());

    return matchCategory && matchSearch;
  });

  return (
    <div>
      <div className="bg"></div>
      <div className="container mx-auto my-10 px-4">
        <div className="flex gap-4 flex-wrap">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-md
                ${activeCategory === cat
                  ? "bg-blue-600 text-white"
                  : "bg-gray-300 hover:bg-gray-400"
                }`}
            >
              {cat}
            </button>
          ))}
        </div>
      <div className="mt-8">
        <ProductGrid products={filteredProducts} />
      </div>
    </div>
    </div>
  );
}

export default Home;
