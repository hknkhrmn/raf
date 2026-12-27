# Raf: 2026 Okuma Günlüğüm

2026 boyunca okuduğum 12 kitabı bir listede tutmak yerine küçük bir web projesine dönüştürdüm. Her ayın kitabı üç boyutlu, kavisli bir rafta duruyor. Kitapları sürükleyip kapaklarını açabilir, bana 2027 için kitap önerebilirsiniz.

**Canlı site:** https://raf-xi.vercel.app

## Teknolojiler

- **Arayüz:** React, Vite, CSS, SVG
- **Animasyon:** requestAnimationFrame ve Web Animations API (ayrı bir animasyon kütüphanesi yok)
- **Sunucu:** Vercel Functions
- **Veritabanı:** MongoDB Atlas
- **Yayın:** Vercel

## Yapay Zekâ Kullanımı

Geliştirme sürecinde yapay zekâdan (Claude) yoğun biçimde destek aldım; kodun önemli bir kısmı onunla ortaya çıktı.

## Kazanımlar

- Arayüzden veritabanına kadar parçaların nasıl bağlandığını uçtan uca gördüm.
- Her karede değişen değerleri neden React state yerine ref ile yönetmek gerektiğini pratik ettim.
- Veritabanı bağlantı bilgisinin neden tarayıcıda değil sunucuda tutulduğunu öğrendim.
- Ortam değişkenleriyle bir projeyi canlıya alma sürecini deneyimledim.

## Kurulum

```bash
npm install
npm run dev      # yalnızca arayüz
npx vercel dev   # öneri formuyla birlikte
```

Öneri formu için `.env.example` dosyasını `.env.local` olarak kopyalayıp `MONGODB_URI` değerini yazın.

## Proje Yapısı

- `src/data/books.js`: kitap verileri
- `src/hooks/useShelf.js`: 3B raf ve animasyon döngüsü
- `src/components`: arayüz parçaları
- `api/suggestions.js`: önerileri kaydeden sunucu fonksiyonu