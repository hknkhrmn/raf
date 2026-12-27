// Görsel yüklenemezse altındaki yazılı yer tutucu görünür.
export default function BookArt({ book }) {
  const words = book.title.toLocaleUpperCase('tr').split(' ');
  const size = Math.min(72, 640 / Math.max(...words.map((w) => w.length)));
  return (
    <>
      <rect width="474" height="730" fill={book.bg} />
      <g fill={book.fg} textAnchor="middle" fontFamily="Newsreader, serif">
        {words.map((w, i) => <text key={i} x="237" y={220 + i * size} fontSize={size}>{w}</text>)}
        <text x="237" y="620" fontSize="24">{book.author}</text>
        <text x="237" y="690" fontSize="22">{book.publisher}</text>
      </g>
      <image href={book.cover} width="474" height="730" preserveAspectRatio="xMidYMid slice" />
    </>
  );
}
