const SOURCES: [string, string][] = [
  ['Prydwen.gg', 'https://www.prydwen.gg/zenless'],
  ['Game8', 'https://game8.co/games/Zenless-Zone-Zero'],
  ['HoYoLAB', 'https://www.hoyolab.com/'],
  ['GosuGamers', 'https://gosugamers.net/'],
  ['HostedGG', 'https://hostedgg.com/'],
]

export default function About() {
  return (
    <article className="prose-zzz mx-auto max-w-prose space-y-6">
      <h1 className="font-display text-4xl uppercase">Tentang situs ini</h1>
      <p>
        Panduan Pemula ZZZ adalah proyek penggemar untuk pemain Zenless Zone Zero yang baru mulai,
        dalam bahasa Indonesia. Isinya ditulis ulang dengan kata-kata sendiri dari beberapa sumber
        umum, lalu disusun berurutan.
      </p>

      <section>
        <h2 className="font-display text-2xl uppercase">Disclaimer</h2>
        <p>
          Situs ini tidak resmi dan tidak berafiliasi dengan, didukung, atau disponsori oleh
          HoYoverse (Cognosphere). Zenless Zone Zero, nama karakter, dan merek terkait adalah milik
          pemiliknya. Situs ini tidak memuat gambar, model, atau musik resmi dari game. Tampilan
          tiap Agent memakai inisial berwarna atribut sebagai pengganti.
        </p>
      </section>

      <section>
        <h2 className="font-display text-2xl uppercase">Sumber data</h2>
        <p>
          Data dan penjelasan dirangkum dari sumber berikut, lalu ditulis ulang. Tiap entri database
          mencantumkan sumbernya.
        </p>
        <ul className="list-disc pl-5">
          {SOURCES.map(([name, url]) => (
            <li key={url}>
              <a href={url} target="_blank" rel="noreferrer" className="text-accent underline">
                {name}
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section>
        <h2 className="font-display text-2xl uppercase">Akurasi dan patch</h2>
        <p>
          Konten mengacu patch 3.4. Sebagian sumber lebih lama dari patch itu, dan verifikasi
          langsung di dalam game belum dilakukan untuk semua entri. Karena itu halaman yang belum
          diperiksa memakai lencana kuning bertanda cek in-game. Bila angka di game berbeda, anggap
          game yang benar.
        </p>
      </section>

      <section>
        <h2 className="font-display text-2xl uppercase">Privasi</h2>
        <p>
          Progres belajar, skor kuis, checklist, dan pengaturan disimpan hanya di browsermu
          (localStorage). Tidak ada akun, pelacak, atau data yang dikirim ke server.
        </p>
      </section>

      <section>
        <h2 className="font-display text-2xl uppercase">Koreksi</h2>
        <p>
          Menemukan kesalahan? Buka isu di{' '}
          <a
            href="https://github.com/Bayu-Pasifik/zzz-guide/issues"
            target="_blank"
            rel="noreferrer"
            className="text-accent underline"
          >
            repositori GitHub
          </a>
          .
        </p>
      </section>
    </article>
  )
}
