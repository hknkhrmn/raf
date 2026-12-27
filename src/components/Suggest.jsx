import { useEffect, useState } from 'react';

const EMPTY = { book: '', author: '', name: '', note: '' };
const FIELDS = [['book', 'Kitap adı *', 120], ['author', 'Yazar *', 120], ['name', 'Adın (isteğe bağlı)', 60]];

export default function Suggest({ onClose }) {
  const [form, setForm] = useState(EMPTY);
  const [status, setStatus] = useState('');
  const [sending, setSending] = useState(false);
  const change = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [onClose]);

  const submit = async (e) => {
    e.preventDefault();
    // Gizli alan doluysa gönderen büyük olasılıkla bir bot.
    if (e.target.website.value) return;
    setSending(true);
    try {
      const res = await fetch('/api/suggestions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error(res.status);
      setForm(EMPTY);
      setStatus('Teşekkürler, önerin kaydedildi.');
    } catch {
      setStatus('Gönderilemedi. Biraz sonra tekrar dene.');
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="f modal" role="dialog" aria-modal="true" aria-label="2027 için kitap öner">
      <form onSubmit={submit}>
        <h2>2027’de ne okuyayım?</h2>
        {FIELDS.map(([name, label, max], i) => (
          <label key={name}>{label}
            <input name={name} value={form[name]} onChange={change} maxLength={max} required={i < 2} autoFocus={i === 0} />
          </label>
        ))}
        <label>Neden öneriyorsun?
          <textarea name="note" rows="3" maxLength="500" value={form.note} onChange={change} />
        </label>
        <input name="website" className="trap" tabIndex="-1" autoComplete="off" aria-hidden="true" />
        <p role="status">{status}</p>
        <div>
          <button type="button" onClick={onClose}>Kapat</button>
          <button type="submit" className="send" disabled={sending}>{sending ? 'Gönderiliyor…' : 'Öneriyi gönder'}</button>
        </div>
      </form>
    </div>
  );
}
