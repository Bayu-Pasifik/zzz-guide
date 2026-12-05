import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <section>
      <h1 className="font-display text-accent text-5xl uppercase">Panduan Pemula ZZZ</h1>
      <p className="text-muted mt-3 max-w-prose">
        Belajar Zenless Zone Zero dari nol, dalam bahasa Indonesia.
      </p>
      <Link
        to="/mulai"
        className="bg-accent text-accent-ink mt-6 inline-block rounded-sm px-5 py-3 font-semibold"
      >
        Mulai dari nol
      </Link>
    </section>
  )
}
