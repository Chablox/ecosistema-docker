
import Link from "next/link";

type Product = {
  id: number;
  name: string;
  description: string;
  price: string;
  stock: number;
  is_active: boolean;
};

async function getProducts(): Promise<Product[]> {
  try {
    const response = await fetch(
      `${process.env.API_BASE_URL}/products`,
      { cache: "no-store" }
    );

    if (!response.ok) {
      throw new Error("No se pudieron cargar los productos");
    }

    const data = await response.json();

    return data.products.filter(
      (product: Product) => product.is_active
    );
  } catch {
    return [];
  }
}

export default async function Home() {
  const products = await getProducts();

  return (
    <main className="min-h-screen bg-gray-100">
      <header className="bg-slate-900 px-8 py-6 text-white">
        <h1 className="text-3xl font-bold">TechStore</h1>
        <p className="mt-2 text-gray-300">
          Tu tienda de tecnología en línea
        </p>
      </header>

      <section className="mx-auto max-w-6xl px-6 py-12">
        <h2 className="mb-8 text-3xl font-bold text-gray-900">
          Nuestros productos
        </h2>

        {products.length === 0 ? (
          <p className="rounded-lg bg-white p-6 text-gray-700">
            No se pudieron cargar los productos. Verifica que Laravel
            esté funcionando.
          </p>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {products.map((product) => (
              <article
                key={product.id}
                className="rounded-xl bg-white p-6 shadow-md"
              >
                <div className="mb-4 flex h-32 items-center justify-center rounded-lg bg-gray-100 text-5xl">
                  💻
                </div>

                <h3 className="text-xl font-bold text-gray-900">
                  {product.name}
                </h3>

                <p className="mt-2 min-h-12 text-sm text-gray-600">
                  {product.description}
                </p>

                <p className="mt-4 text-2xl font-bold text-blue-700">
                  ${Number(product.price).toFixed(2)}
                </p>

                <p className="mt-2 text-sm text-gray-500">
                  Existencias: {product.stock}
                </p>

                <Link
                  href={`/products/${product.id}`}
                  className="mt-5 block w-full rounded-lg bg-blue-700 px-4 py-3 text-center font-semibold text-white hover:bg-blue-800"
                >
                  Ver producto
                </Link>
              </article>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
