import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <section>
      <h1 className="font-display text-accent-2 text-5xl uppercase">404</h1>
      <p className="text-muted mt-2">Halaman tidak ditemukan.</p>
      <Link to="/" className="text-accent mt-4 inline-block underline">
        Kembali ke beranda
      </Link>
    </section>
  )
}
