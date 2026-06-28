import { useRouter } from 'next/router'
import products from '../../data/products'

export default function ProductPage() {
  const router = useRouter()
  const { slug } = router.query
  const product = products.find(p => p.slug === slug)

  if (!product) return <div>Ürün bulunamadı.</div>

  async function handleBuy() {
    const res = await fetch('/api/create-checkout-session', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ priceId: product.priceId || null, product })
    })
    const data = await res.json()
    if (data.url) {
      window.location = data.url
    } else {
      alert(data.message || 'Checkout başlatılamadı (ayarlara bakın).')
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row gap-6">
        <img src={product.image} alt={product.name} className="w-full md:w-1/2 rounded" />
        <div>
          <h1 className="text-2xl font-bold">{product.name}</h1>
          <p className="mt-2 text-gray-700">{product.description}</p>
          <div className="mt-4 text-xl font-semibold">₺{(product.price / 100).toFixed(2)}</div>
          <button onClick={handleBuy} className="mt-6 bg-red-600 text-white px-4 py-2 rounded">Satın Al</button>
        </div>
      </div>
    </div>
  )
}
