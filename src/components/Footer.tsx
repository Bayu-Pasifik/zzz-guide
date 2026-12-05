import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-border text-muted border-t px-4 py-6 pb-24 text-sm md:pb-6">
      <div className="mx-auto max-w-[100rem] space-y-1 md:px-4">
        <p>
          Situs fan tidak resmi. Tidak berafiliasi dengan HoYoverse. Zenless Zone Zero dan semua
          merek terkait milik pemiliknya.
        </p>
        <p>
          Data acuan patch 3.4.{' '}
          <Link to="/tentang" className="text-accent underline">
            Sumber dan atribusi
          </Link>
        </p>
      </div>
    </footer>
  )
}
