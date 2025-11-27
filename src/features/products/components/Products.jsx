'use client'

import React, { useEffect, useState } from "react";
import CardCard from "@/components/cars/CardCard";

const Products = ({ products }) => {
  return (
    <main className="max-w-6xl mx-auto px-6 pb-16">
      <section className="relative bg-gradient-to-r from-violet-700 to-indigo-600 text-white rounded-3xl p-10 md:p-16 flex flex-col md:flex-row items-center overflow-hidden">
        <h1>Cars</h1>
      </section>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
        {products.map((car) => (
          <CardCard
            key={car.id}
            car={{
              name: car.title,
              description: car.description,
              image: car.images[1],
            }}
          />
        ))}
      </div>
    </main>
  );
};

export default Products;
