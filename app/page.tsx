import ProductList from "@/components/ProductList"
import { products } from "@/data/products"

export default function Home() {
  return (
    <main className="container mx-auto px-4 py-8">
      <header className="mb-8 text-center">
        <h1 className="text-4xl font-bold mb-2">Catálogo de Produtos</h1>
        <p className="text-gray-600">Encontre os melhores produtos para você</p>
      </header>

      <ProductList products={products} />
    </main>
  )
}
