import '../styles/globals.css'
import Link from 'next/link'

export default function App({ Component, pageProps }) {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-black text-white py-4">
        <div className="container mx-auto px-4 flex justify-between items-center">
          <Link href="/"><a className="font-bold">UFC CHAMP</a></Link>
          <nav className="space-x-4">
            <Link href="/shop"><a>Shop</a></Link>
            <Link href="/support"><a>Support</a></Link>
          </nav>
        </div>
      </header>
      <main className="flex-1 container mx-auto px-4 py-8">
        <Component {...pageProps} />
      </main>
      <footer className="bg-gray-900 text-gray-300 py-4">
        <div className="container mx-auto px-4 text-center text-sm">© {new Date().getFullYear()} UFC CHAMP — Built with Next.js</div>
      </footer>
    </div>
  )
}
