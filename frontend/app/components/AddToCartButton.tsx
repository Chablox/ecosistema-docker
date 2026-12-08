
"use client";

import { useState } from "react";

type Product = {
  id: number;
  name: string;
  price: string;
};

export default function AddToCartButton({
  product,
}: {
  product: Product;
}) {
  const [message, setMessage] = useState("");

  function addToCart() {
    const cart = JSON.parse(
      localStorage.getItem("cart") || "[]"
    );

    const existingProduct = cart.find(
      (item: Product & { quantity: number }) =>
        item.id === product.id
    );

    if (existingProduct) {
      existingProduct.quantity += 1;
    } else {
      cart.push({
        ...product,
        quantity: 1,
      });
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    setMessage("¡Producto agregado al carrito!");
  }

  return (
    <div>
      <button
        onClick={addToCart}
        className="mt-8 w-full rounded-lg bg-blue-700 px-6 py-3 font-semibold text-white hover:bg-blue-800"
      >
        Agregar al carrito
      </button>

      {message && (
        <p className="mt-3 text-center font-semibold text-green-700">
          {message}
        </p>
      )}
    </div>
  );
}
