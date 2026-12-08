
import Link from "next/link";
import { notFound } from "next/navigation";
import AddToCartButton from "@/app/components/AddToCartButton";

type Product = {
  id: number;
  name: string;
  description: string;
  price: string;
  stock: number;
  is_active: boolean;
};

async function getProduct(id: string): Promise<Product | null> {
  try {
    const response = await fetch(
      `${process.env.API_BASE_URL}/products/${id}`,
      { cache: "no-store" }
    );

    if (!response.ok) {
      return null;
    }

    const data = await response.json();
    const product = data.product ?? data;

    if (!product.id || !product.is_active) {
      return null;
    }

    return product;
  } catch {
    return null;
  }
}

export default async function ProductDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  if (!/^\d+$/.test(id)) {
    notFound();
  }

  const product = await getProduct(id);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-gray-100 px-6 py-12">
      <div className="mx-auto max-w-4xl rounded-xl bg-white p-8 shadow-md">
        <Link
          href="/"
          className="font-semibold text-blue-700 hover:underline"
        >
          ← Volver a la tienda
        </Link>

        <div className="mt-8 grid gap-8 md:grid-cols-2">
          <div className="flex min-h-64 items-center justify-center rounded-xl bg-gray-100 text-8xl">
            💻
          </div>

          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              {product.name}
            </h1>

            <p className="mt-4 text-gray-600">
              {product.description}
            </p>

            <p className="mt-6 text-3xl font-bold text-blue-700">
              ${Number(product.price).toFixed(2)}
            </p>

            <p className="mt-3 text-gray-600">
              Existencias disponibles: {product.stock}
            </p>

            <AddToCartButton
              product={{
                id: product.id,
                name: product.name,
                price: product.price,
              }}
            />
          </div>
        </div>
      </div>
    </main>
  );
}
