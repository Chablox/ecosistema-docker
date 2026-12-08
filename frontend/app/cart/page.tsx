
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type CartProduct = {
  id: number;
  name: string;
  price: string;
  quantity: number;
};

export default function CartPage() {
  const [cart, setCart] = useState<CartProduct[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const savedCart = localStorage.getItem("cart");

    if (savedCart) {
      setCart(JSON.parse(savedCart));
    }

    setLoaded(true);
  }, []);

  function updateCart(newCart: CartProduct[]) {
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  }

  function removeProduct(id: number) {
    updateCart(cart.filter((product) => product.id !== id));
  }

  function changeQuantity(id: number, quantity: number) {
    if (quantity < 1) return;

    updateCart(
      cart.map((product) =>
        product.id === id ? { ...product, quantity } : product
      )
    );
  }

  const total = cart.reduce(
    (sum, product) =>
      sum + Number(product.price) * product.quantity,
    0
  );

  if (!loaded) {
    return <main className="p-10">Cargando carrito...</main>;
  }

  return (
    <main className="min-h-screen bg-gray-100 px-6 py-12">
      <div className="mx-auto max-w-4xl rounded-xl bg-white p-8 shadow-md">
        <Link href="/" className="font-semibold text-blue-700">
          ← Volver a la tienda
        </Link>

        <h1 className="mb-8 mt-6 text-3xl font-bold text-gray-900">
          Mi carrito de compras
        </h1>

        {cart.length === 0 ? (
          <p className="text-gray-600">
            Tu carrito está vacío.
          </p>
        ) : (
          <>
            <div className="space-y-5">
              {cart.map((product) => (
                <div
                  key={product.id}
                  className="flex flex-wrap items-center justify-between gap-4 border-b pb-5"
                >
                  <div>
                    <h2 className="font-bold text-gray-900">
                      {product.name}
                    </h2>

                    <p className="text-gray-600">
                      ${Number(product.price).toFixed(2)}
                    </p>
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      onClick={() =>
                        changeQuantity(product.id, product.quantity - 1)
                      }
                      className="rounded bg-gray-200 px-3 py-1"
                    >
                      -
                    </button>

                    <span>{product.quantity}</span>

                    <button
                      onClick={() =>
                        changeQuantity(product.id, product.quantity + 1)
                      }
                      className="rounded bg-gray-200 px-3 py-1"
                    >
                      +
                    </button>

                    <button
                      onClick={() => removeProduct(product.id)}
                      className="rounded bg-red-600 px-3 py-2 text-white"
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 text-right">
              <p className="text-2xl font-bold text-gray-900">
                Total: ${total.toFixed(2)}
              </p>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
