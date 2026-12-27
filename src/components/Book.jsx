import BookArt from './BookArt';

export default function Book({ book }) {
  return (
    <div className="t">
      <div className="face sp" style={{ background: book.bg, color: book.fg }}>
        <em style={{ color: book.accent }} />
        <b style={book.title.length > 18 ? { fontSize: 'calc(var(--H)*.038)' } : undefined}>{book.title}</b>
        <small>{book.author.split(' ').pop()}</small>
      </div>
      <div className="face cv"><svg viewBox="0 0 474 730"><BookArt book={book} /></svg></div>
    </div>
  );
}
