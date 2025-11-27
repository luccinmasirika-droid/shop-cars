// "use client";

import Image from "next/image";
import axios from "axios";

const getProductDetails = async (id) => {
  const response = await axios.get(`https://dummyjson.com/products/${id}`);
  const product = await response.data;
  return product;
}

const ProductPage = async ({ params }) => {
  const { id } = await params;

   const product = await getProductDetails(id);

  return (
    <div className="max-w-6xl mx-auto px-6 pb-16">
      <section className="relative bg-gradient-to-r from-violet-700 to-indigo-600 text-white rounded-3xl p-10 md:p-16 flex flex-col md:flex-row items-center overflow-hidden">
        <h1>Product {id}</h1>
      </section>
      {product && (
        <>
          <Image
            src={product.images[1]}
            alt="product"
            width={500}
            height={500}
            className="w-full h-72 object-cover rounded-t-xl"
          />
          <h3 className="text-xl font-semibold mb-4">{product.title}</h3>
          <p className="text-sm text-slate-500 mb-4">{product.description}</p>
          <button className="w-full bg-orange-500 cursor-pointer text-white rounded-md py-2 font-semibold">
            Add to cart
          </button>
        </>
      )}
    </div>
  );
};

export default ProductPage;
