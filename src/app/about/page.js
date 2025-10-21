"use client";
import Link from 'next/link';
import AuthGuard from '../../components/AuthGuard';

export const dynamic = 'force-static';

const strategies = [
  {
    key: 'SSG',
    href: '/ssg',
    title: 'Static Site Generation',
    desc: 'Pre-render di build time sekali lalu didistribusikan via CDN. Cepat & stabil untuk konten jarang berubah.'
  },
  {
    key: 'ISR',
    href: '/isr',
    title: 'Incremental Static Regeneration',
    desc: 'Mirip SSG namun bisa direfresh periodik (revalidate) tanpa full rebuild. Cocok konten update berkala.'
  },
  {
    key: 'SSR',
    href: '/ssr',
    title: 'Server-Side Rendering',
    desc: 'HTML dirender tiap request di server. Cocok untuk data sangat dinamis atau personalization user.'
  },
  {
    key: 'CSR',
    href: '/csr',
    title: 'Client-Side Rendering',
    desc: 'Halaman dikirim minimal shell, data diambil di browser. Bagus untuk interaksi intensif / SPA feel.'
  },
  {
    key: 'Blog',
    href: '/blog',
    title: 'Blog Mini',
    desc: 'Contoh CRUD sederhana pakai CSR & Axios + pencarian dan skeleton.'
  }
];

export default function AboutPage() {
  return (
  <AuthGuard>
    <main className="container-page py-6 md:py-10">
      <header className="mb-10">
        <div className="flex flex-wrap items-center gap-2 mb-4 text-xs text-foreground/50">
          <Link href="/" className="badge-soft hover:text-foreground transition">Home</Link>
          <span className="badge-soft">About</span>
        </div>
  <h1 className="heading-lg text-indigo-400">Strategi Rendering Next.js</h1>
        <p className="mt-3 text-sm md:text-base text-foreground/70 leading-relaxed max-w-prose">
          Next.js menyediakan beberapa strategi rendering yang bisa dipilih sesuai kebutuhan performa, frekuensi perubahan data, dan tingkat personalisasi. Berikut ringkasannya beserta kasus penggunaan.
        </p>
      </header>

      <section className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mb-14">
        {strategies.map(s => (
          <Link key={s.key} href={s.href} className="group card-base transition hover:shadow-md">
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition bg-[radial-gradient(circle_at_30%_30%,rgba(255,255,255,0.15),transparent_60%)]" />
            <h2 className="relative z-10 mb-1 heading-md font-semibold group-hover:text-indigo-400 transition">
              {s.title}
            </h2>
            <p className="relative z-10 text-xs md:text-sm text-foreground/70 leading-relaxed line-clamp-4">
              {s.desc}
            </p>
            <div className="relative z-10 mt-4 flex items-center justify-between text-[11px] text-foreground/40">
              <span>{s.href}</span>
              <span className="rounded bg-foreground/10 px-2 py-0.5 font-medium tracking-wide">Lihat →</span>
            </div>
          </Link>
        ))}
      </section>

      <section className="max-w-3xl space-y-6 text-sm md:text-base text-foreground/70 leading-relaxed">
        <div className="space-y-2">
          <h2 className="heading-md font-semibold">Memilih Strategi</h2>
          <ul className="list-disc pl-5 space-y-1 text-xs md:text-sm">
            <li><strong>SSG</strong>: Konten jarang berubah (landing page, dokumentasi versi).</li>
            <li><strong>ISR</strong>: Konten update periodik (blog, listing produk).</li>
            <li><strong>SSR</strong>: Data personalized atau sangat real-time (dashboard user).</li>
            <li><strong>CSR</strong>: Interaksi berat di client (form kompleks, editor, feed live).</li>
          </ul>
        </div>
        <div className="space-y-2">
          <h2 className="heading-md font-semibold">Tips Performance</h2>
          <ul className="list-disc pl-5 space-y-1 text-xs md:text-sm">
            <li>Gunakan <code className="px-1 py-0.5 rounded bg-foreground/10">revalidate</code> untuk menyeimbangkan freshness & biaya build.</li>
            <li>Cache layer tambahan (CDN / edge) untuk SSR halaman populer.</li>
            <li>Lakukan lazy fetch di client hanya untuk data non-kritis.</li>
            <li>Gabungkan partial hydration atau React Server Components untuk efisiensi.</li>
          </ul>
        </div>
      </section>

      <footer className="mt-16 text-xs text-foreground/50 leading-relaxed">
        <p>Halaman ini statis (SSG). Buka masing-masing contoh untuk melihat implementasi spesifik.</p>
      </footer>
    </main>
  </AuthGuard>
  );
}
