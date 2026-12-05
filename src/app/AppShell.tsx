import { useEffect, useRef } from 'react'
import { Outlet, ScrollRestoration, useLocation } from 'react-router-dom'
import Header from '@/components/Header'
import BottomTabs from '@/components/BottomTabs'
import Footer from '@/components/Footer'

export default function AppShell() {
  const { pathname } = useLocation()
  const main = useRef<HTMLElement>(null)

  // Modul judul memuat seluruh data; impor dinamis menjaga JS awal tetap kecil.
  useEffect(() => {
    let cancelled = false
    void import('@/lib/title').then(({ resolveMeta }) => {
      if (cancelled) return
      const { title, description } = resolveMeta(pathname)
      document.title = title
      document.querySelector('meta[name="description"]')?.setAttribute('content', description)
    })
    return () => {
      cancelled = true
    }
  }, [pathname])

  return (
    <div className="flex min-h-dvh flex-col">
      {/* Router memakai hash, jadi tautan #konten biasa akan dianggap rute. Fokuskan lewat JS. */}
      <a
        href="#konten"
        onClick={(e) => {
          e.preventDefault()
          main.current?.focus()
        }}
        className="bg-accent text-accent-ink sr-only z-50 rounded-sm px-4 py-2 font-semibold focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Lewati ke konten
      </a>
      <Header />
      <main
        ref={main}
        id="konten"
        tabIndex={-1}
        className="mx-auto w-full max-w-[100rem] flex-1 px-4 md:px-8 pt-6 pb-24 md:pb-10"
      >
        <Outlet />
      </main>
      <Footer />
      <BottomTabs />
      <ScrollRestoration />
    </div>
  )
}
