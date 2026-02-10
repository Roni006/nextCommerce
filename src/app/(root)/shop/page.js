import Image from "next/image";
import Link from "next/link";
import React from "react";

async function getProducts() {
  const result = await fetch("https://dummyjson.com/products", {
    cache: "no-store",
  });
  if (!result.ok) {
    throw new Error("Failed to fatching data");
  }
  return result.json();
}
const shop = async () => {
  const data = await getProducts();
  const products = data.products;
  console.log(products);
  return (
    <>
      <section className="bg-white">
        <div className="max-w-7xl mx-auto px-4 py-24">
          {/* Section Heading */}
          <div className="mb-12">
            <h2 className="text-3xl font-bold text-gray-900">
              Popular Products
            </h2>
            <p className="mt-2 text-gray-600">Discover our most loved items.</p>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {products.map((product) => (
              <div
                key={product.id}
                className="border rounded-xl overflow-hidden hover:shadow-lg transition"
              >
                <Image
                  className="mx-auto"
                  src={product.thumbnail}
                  width={200}
                  height={250}
                />

                <div className="p-5">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {product.title}
                  </h3>

                  <p className="text-sm text-gray-600 mt-1">
                    {product.description}
                  </p>

                  <div className="mt-4 flex items-center justify-between">
                    <span className="text-xl font-bold text-gray-900">
                      ${product.price}
                    </span>
                    <Link href={`/shop/${product.id}`}>
                      <button className="px-4 py-2 text-sm bg-black text-white rounded hover:bg-gray-800 cursor-pointer">
                        See Details
                      </button>
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default shop;
