"use client";
import Link from "next/link";
import AuthGuard from "../components/AuthGuard";

export default function Home() {
  const features = [
    { href: "/ssg", label: "SSG", desc: "Static Site Generation sekali build." },
    { href: "/isr", label: "ISR", desc: "Incremental regeneration otomatis." },
    { href: "/ssr", label: "SSR", desc: "Server-side rendering tiap request." },
    { href: "/csr", label: "CSR", desc: "Client-side fetch di browser." },
    { href: "/blog", label: "Blog Mini", desc: "Contoh CRUD sederhana dengan Axios." },
    { href: "/about", label: "About", desc: "Info singkat proyek belajar ini." },
  ];

  return (
  <AuthGuard>
    <main className="container-page py-20 md:py-28">
      {/* Hero Section + Logout */}
      <section className="text-center max-w-3xl mx-auto mb-20 relative">
        <div className="badge-base mb-8">
          <span className="inline-block h-2 w-2 rounded-full bg-indigo-500" />
          <span className="opacity-80">Belajar Rendering Next.js 15</span>
        </div>
  <h1 className="heading-xl text-indigo-400 mb-6 flex items-center justify-center gap-3">
          <span className="text-5xl md:text-6xl">🚀</span> Belajar Next.js
        </h1>
        <p className="text-sm md:text-base text-foreground/70 leading-relaxed">
          Kumpulan contoh praktis berbagai strategi rendering: <strong>SSG</strong>, <strong>ISR</strong>, <strong>SSR</strong>, <strong>CSR</strong>. Ditambah proyek mini blog untuk latihan data fetching & interaksi client.
        </p>
        <div className="mt-10 flex flex-wrap justify-center gap-5">
          <Link href="/ssg" className="btn-gradient">
            Mulai Lihat Contoh
          </Link>
          <Link href="/blog" className="btn-soft">Lihat Blog Mini</Link>
        </div>
        <p className="mt-6 text-[11px] text-foreground/40">Halaman diawasi oleh AuthGuard</p>
      </section>

      {/* Feature Grid */}
      <section className="relative">
        <h2 className="sr-only">Fitur / Halaman</h2>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <Link
              key={f.href}
              href={f.href}
              className="group card-base transition"
            >
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition" />
              <h3 className="relative z-10 mb-2 heading-md font-semibold tracking-wide group-hover:text-indigo-400 transition">
                {f.label}
              </h3>
              <p className="relative z-10 text-xs md:text-sm text-foreground/70 leading-relaxed line-clamp-4">
                {f.desc}
              </p>
              <div className="relative z-10 mt-5 flex items-center justify-between text-[11px] text-foreground/40">
                <span>{f.href}</span>
                <span className="badge-soft">Go →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Explanation Section */}
      <section className="mt-24 text-center max-w-xl mx-auto">
        <hr className="divider mb-10" />
  <h2 className="heading-md font-semibold mb-4">Kenapa dibagi?</h2>
        <p className="text-sm text-foreground/60 leading-relaxed">
          Setiap strategi rendering punya karakteristik sendiri: performa, konsistensi data, beban server, dan caching. Dengan memisah halaman, kamu bisa eksperimen dan memahami kapan harus memilih satu pendekatan.
        </p>
      </section>
    </main>
  </AuthGuard>
  );
}
