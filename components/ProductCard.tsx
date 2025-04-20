import Image from "next/image"
import type { Product } from "@/types/product"

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow duration-300">
      <div className="relative h-64">
        <Image src={product.image || "/placeholder.svg"} alt={product.name} fill className="object-cover" />
      </div>
      <div className="p-4">
        <h2 className="text-xl font-semibold mb-2">{product.name}</h2>
        <p className="text-gray-600 mb-4 h-20 overflow-hidden">{product.description}</p>
        <div className="flex justify-between items-center">
          <span className="text-2xl font-bold text-emerald-600">R$ {product.price.toFixed(2)}</span>
          <button className="bg-emerald-500 hover:bg-emerald-600 text-white px-4 py-2 rounded-md transition-colors duration-300">
            Ver detalhes
          </button>
        </div>
      </div>
    </div>
  )
}
