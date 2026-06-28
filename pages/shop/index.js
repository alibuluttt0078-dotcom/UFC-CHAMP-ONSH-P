import products from '../../data/products'
import ProductCard from '../../components/ProductCard'

export default function Shop() {
  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">Shop</h1>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map(p => (
          <ProductCard key={p.slug} product={p} />
        ))}
      </div>
    </div>
  )
}
