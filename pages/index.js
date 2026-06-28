import Link from 'next/link'
import { motion } from 'framer-motion'

export default function Home() {
  return (
    <div className="space-y-8">
      <section className="bg-gradient-to-r from-red-600 to-black text-white rounded-lg p-10">
        <motion.h1 initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="text-4xl font-extrabold">UFC Championship Shop</motion.h1>
        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }} className="mt-4 max-w-xl">Resmi ürünler, koleksiyonlar ve daha fazlası — animasyonlu deneyimle alışveriş yapın.</motion.p>
        <div className="mt-6">
          <Link href="/shop"><a className="inline-block bg-white text-black px-4 py-2 rounded">Dükkanı Gör</a></Link>
        </div>
      </section>

      <section>
        <h2 className="text-2xl font-bold">Öne çıkanlar</h2>
        <p className="text-gray-600 mt-2">Sınırlı sayıda ürünlerimizi keşfedin.</p>
      </section>
    </div>
  )
}
