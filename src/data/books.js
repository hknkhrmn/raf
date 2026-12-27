// cover: public/covers/ içindeki dosyanın yolu ya da tam bir görsel adresi.
const rows = [
  ['Sınırlar', 'Dr. Henry Cloud, Dr. John Townsend', 'Diyojen Yayıncılık', 'Ne zaman evet, ne zaman hayır demek gerektiğini ve sağlıklı kişisel sınırlar kurmayı anlatır.'],
  ['Tatar Çölü', 'Dino Buzzati', 'İletişim Yayınları', 'Genç teğmen Drogo, ıssız bir kalede bir türlü gelmeyen düşmanı beklerken ömrünü tüketir.'],
  ['Hayat En Çok İyileri Kırar', 'Acar Baltaş', 'Kronik Kitap', 'Mert İnan’ın sorularıyla, kırıldığımız yerden nasıl güçlenebileceğimiz üzerine bir söyleşi.'],
  ['Sabah 5 Kulübü', 'Robin Sharma', 'Pegasus Yayınları', 'Güne erken başlamayı merkeze alan bir alışkanlık ve verimlilik anlatısı.'],
  ['Yeni Dünya Yeni Kurallar', 'Vedat Milor', 'Kronik Kitap', 'Yenal Bilgici’nin sorularıyla, değişen dünyada yaşam zevkine ulaşmanın yolları.'],
  ['Hayalini Yorganına Göre Uzat', 'Acar Baltaş', 'Kronik Kitap', 'Başarıya dair yaygın inanışları sorgular, enerjiyi doğru alana vermeyi savunur.'],
  ['Stres ve Başaçıkma Yolları', 'Acar Baltaş, Zuhal Baltaş', 'Remzi Kitabevi', 'Stresin beden ve zihin üzerindeki etkilerini ve başa çıkma yöntemlerini ele alır.'],
  ['Algernon’a Çiçekler', 'Daniel Keyes', 'Koridor Yayıncılık', 'Bir deneyle zekâsı hızla artan Charlie’nin değişimi, kendi tuttuğu raporlardan izlenir.'],
  ['Kafanı Topla', 'Daniel McGinn', 'The Kitap', 'Sınav, görüşme ya da sahne öncesi zihinsel hazırlığı araştırmalarla inceler.'],
  ['Mükemmellik Tuzağı', 'Thomas Curran', 'Kronik Kitap', 'Mükemmeliyetçiliğin neden yükseldiğini ve “yeterince iyi”nin değerini anlatır.'],
  ['Mindfulness', 'Zümra Atalay', 'İnkılâp Kitabevi', 'Bilinçli farkındalığı ve gündelik hayatta nasıl uygulanabileceğini tanıtır.'],
  ['Tereyağı', 'Asako Yuzuki', 'İthaki Yayınları', 'Gazeteci Rika, bir cinayet şüphelisiyle yemek üzerinden kurduğu ilişkide kendini sorgular.'],
];

export const MONTHS = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran', 'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
const COLORS = [['#FFFFFF','#141414','#C8161D'],['#E9E4DA','#141414','#6B5636'],['#0E3A4A','#FFFFFF','#8E1F2F'],['#FFFFFF','#E4572E','#E4572E'],['#F3EEE4','#141414','#E4492F'],['#5C8AA8','#FFFFFF','#E8A33D'],['#E8362A','#FFFFFF','#2B3A8C'],['#C8262C','#FFFFFF','#6FA3A8'],['#1BA89B','#FFFFFF','#2B5A6E'],['#F4EFE9','#141414','#E8711C'],['#172E45','#FFFFFF','#35B4E8'],['#F7C414','#141414','#D7261E']];

export const BOOKS = rows.map(([title, author, publisher, summary], i) => {
  const [bg, fg, accent] = COLORS[i];
  return { title, author, publisher, summary, month: i, cover: `/covers/${String(i + 1).padStart(2, '0')}.jpg`, bg, fg, accent };
});
