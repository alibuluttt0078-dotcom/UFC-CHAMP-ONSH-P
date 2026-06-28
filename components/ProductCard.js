export default function ProductCard({ product }) {
  return (
    <div className="border rounded-lg overflow-hidden bg-white shadow-sm">
      <img src={product.image} alt={product.name} className="w-full h-48 object-cover" />
      <div className="p-4">
        <h3 className="font-bold">{product.name}</h3>
        <p className="text-sm text-gray-600 mt-2">{product.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <div className="font-semibold">₺{(product.price / 100).toFixed(2)}</div>
          <a href={`/shop/${product.slug}`} className="text-sm text-red-600">Detay</a>
        </div>
      </div>
    </div>
  )
}
