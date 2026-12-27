# Raf: Türk Edebiyatı Arşivi

```bash
npm install
npm run dev
```

- `src/data/books.js`: kitap verileri
- `src/hooks/useShelf.js`: 3B raf, sürükleme ve animasyon döngüsü
- `src/components`: arayüz parçaları

## Kitap önerileri (MongoDB Atlas)

1. Atlas'ta ücretsiz bir cluster aç.
2. Database Access: güçlü parolalı, yalnızca `raf` veritabanında readWrite yetkili bir kullanıcı oluştur.
3. Network Access: Vercel'in IP adresi sabit olmadığı için `0.0.0.0/0` ekle.
4. `.env.example` dosyasını `.env.local` olarak kopyala, bağlantı adresini yaz.
5. Yerelde `npx vercel dev` ile çalıştır (`npm run dev` /api klasörünü çalıştırmaz).
6. Vercel'de Environment Variables bölümüne `MONGODB_URI` ekleyip dağıt.
7. Öneriler: Atlas > Data Explorer > raf > suggestions.
