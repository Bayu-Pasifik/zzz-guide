import { Outlet, ScrollRestoration } from 'react-router-dom'
import Header from '@/components/Header'
import BottomTabs from '@/components/BottomTabs'
import Footer from '@/components/Footer'

export default function AppShell() {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#konten"
        className="bg-accent text-accent-ink sr-only z-50 rounded-sm px-4 py-2 font-semibold focus:not-sr-only focus:fixed focus:top-2 focus:left-2"
      >
        Lewati ke konten
      </a>
      <Header />
      <main
        id="konten"
        tabIndex={-1}
        className="mx-auto w-full max-w-5xl flex-1 px-4 pt-6 pb-24 md:pb-10"
      >
        <Outlet />
      </main>
      <Footer />
      <BottomTabs />
      <ScrollRestoration />
    </div>
  )
}
