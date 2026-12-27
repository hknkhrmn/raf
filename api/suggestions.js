// Vercel sunucu fonksiyonu. Bağlantı adresi yalnızca sunucuda kalır.
import { MongoClient } from 'mongodb';

let clientPromise; // sıcak fonksiyonlarda bağlantı yeniden kullanılır

const getCollection = async () => {
  if (!clientPromise) {
    clientPromise = new MongoClient(process.env.MONGODB_URI).connect()
      .catch((err) => { clientPromise = undefined; throw err; });
  }
  return (await clientPromise).db('raf').collection('suggestions');
};

// Yalnızca metin kabul edilir; nesne gönderilirse (ör. { $gt: '' }) boş sayılır.
const clean = (value, max) => (typeof value === 'string' ? value.trim().slice(0, max) : '');

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Yalnızca POST' });
  }
  try {
    const body = req.body ?? {};
    const doc = {
      book: clean(body.book, 120),
      author: clean(body.author, 120),
      name: clean(body.name, 60),
      note: clean(body.note, 500),
      createdAt: new Date(),
    };
    if (!doc.book || !doc.author) return res.status(400).json({ error: 'Kitap ve yazar gerekli' });
    await (await getCollection()).insertOne(doc);
    return res.status(201).json({ ok: true });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ error: 'Kaydedilemedi' });
  }
}
