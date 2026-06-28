# UFC Championship Shop - Next.js Skeleton

Bu repo, senin için hazırladığım Next.js + TailwindCSS + Framer Motion tabanlı bir "UFC Championship" mağaza iskeletidir.

Özellikler
- Ana sayfa (animasyonlu hero)
- Dükkan: ürün listeleme ve detay
- Checkout stub: Stripe ile çalışacak şekilde hazırlanmış sunucu endpoint'i (STRIPE_SECRET_KEY gerektirir)
- Destek sayfası: basit chat stub (pages/api/support.js)

Hızlı başlangıç
1. Kopyala ve yükle
   git clone https://github.com/alibuluttt0078-dotcom/UFC-CHAMP-ONSH-P
   cd UFC-CHAMP-ONSH-P
2. Ortam değişkenleri (.env.local)

NEXT_PUBLIC_BASE_URL=http://localhost:3000
STRIPE_SECRET_KEY=sk_test_...
NEXT_PUBLIC_STRIPE_PUBKEY=pk_test_...

3. Kur ve çalıştır
   npm install
   npm run dev

Notlar
- Gerçek Stripe entegrasyonu için STRIPE_SECRET_KEY gereklidir.
- Vertex/Gemini gibi LLM servislerini bağlamak istersen pages/api/support.js dosyasını düzenleyin. API anahtarlarını asla client tarafında paylaşmayın.

Deployment
- Vercel önerilir: repo'yu bağlayıp environment variables kısmına yukarıdaki anahtarları ekleyin.
