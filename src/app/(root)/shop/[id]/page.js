import Quantity from "@/Conponents/Quantity";
import Image from "next/image";
import Link from "next/link";
async function productdetails(id) {
  const result = await fetch(`https://dummyjson.com/products/${id}`, {
    cache: "no-store",
  });
  if (!result.ok) {
    throw new Error("Data not found");
  }
  return result.json();
}

const ProductDetails = async ({ params }) => {
  let { id } = await params;
  const product = await productdetails(id);

  return (
    <section className="bg-white">
      <div className="max-w-7xl mx-auto px-4 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
          {/* Product Image */}
          <div className="border border-black mx-auto rounded-md">
            <Image src={product.thumbnail} width={400} height={250} />
          </div>

          {/* Product Info */}
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
              {product.title}
            </h1>

            <p className="mt-4 text-2xl font-semibold text-gray-900">
              ${product.price}
            </p>

            <p className="mt-6 text-gray-600 leading-relaxed">
              {product.description}
            </p>

            {/* Extra Info */}
            <ul className="mt-6 space-y-2 text-gray-600 text-sm">
              <li>✔ Premium quality material</li>
              <li>✔ Lightweight & durable</li>
              <li>✔ 7-day return guarantee</li>
            </ul>
            {/* Quantity  */}
            <Quantity />

            {/* Actions */}
            <div className="mt-6 flex gap-4">
              <button className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-800 transition cursor-pointer">
                Add to Cart
              </button>
              <Link href="/shop">
                <button className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-100 transition cursor-pointer">
                  Back to Products
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProductDetails;
